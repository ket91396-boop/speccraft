import { parseArgs } from 'node:util';
import path from 'node:path';
import { loadRegistry } from '../adapters.mjs';
import {
  CliUsageError,
  applyTokensOverrideToCss,
  findConfigPath,
  readJsonFile,
  resolveProjectStyle,
  writeTextFile
} from '../config.mjs';

export const EXPORT_HELP = `Usage: speccraft export tokens [options]

Export design tokens for a style in CSS Variables, Tailwind v4, or W3C Design Tokens JSON format.

Options:
  --style <styleId>                            Style ID or alias (defaults to project config)
  --format <css-vars|tailwind-v4|w3c-json|all> Export format (default: css-vars)
  --out <path>                                 Output file or directory
  --json                                       Output JSON summary when writing files
  -h, --help                                   Show this help message
`;

const FORMAT_FILE_MAP = {
  'css-vars': { registryFormat: 'css-vars', fileName: 'tokens.css' },
  'tailwind-v4': { registryFormat: 'tailwind-v4', fileName: 'tailwind.theme.css' },
  'w3c-json': { registryFormat: 'tokens-json', fileName: 'tokens.json' }
};

export async function runExport(args) {
  let parsed;
  try {
    parsed = parseArgs({
      args,
      allowPositionals: true,
      options: {
        style: { type: 'string' },
        format: { type: 'string', default: 'css-vars' },
        out: { type: 'string' },
        json: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false }
      }
    });
  } catch (err) {
    throw new CliUsageError(err.message);
  }

  if (parsed.values.help) {
    console.log(EXPORT_HELP);
    return { exitCode: 0 };
  }

  const subtarget = parsed.positionals[0] || 'tokens';
  if (subtarget !== 'tokens') {
    throw new CliUsageError(`Unknown export target "${subtarget}". Only "tokens" is supported.`);
  }

  const format = parsed.values.format;
  if (format !== 'all' && !FORMAT_FILE_MAP[format]) {
    throw new CliUsageError(
      `Invalid --format "${format}". Expected one of: css-vars, tailwind-v4, w3c-json, all.`
    );
  }

  const configPath = await findConfigPath(process.cwd());
  const projectConfig = configPath ? await readJsonFile(configPath) : null;
  const styleInput = parsed.values.style || projectConfig?.style || 'crafted-studio-blue';

  const isSameStyleAsProject = !parsed.values.style || parsed.values.style === projectConfig?.style;
  const registry = await loadRegistry();
  const { styleId } = await resolveProjectStyle(
    registry,
    styleInput,
    isSameStyleAsProject ? projectConfig?.accent : undefined
  );
  const tokensOverride = isSameStyleAsProject ? projectConfig?.tokensOverride : undefined;

  const requestedFormats = format === 'all' ? Object.keys(FORMAT_FILE_MAP) : [format];
  const outputs = [];

  for (const fmt of requestedFormats) {
    const spec = FORMAT_FILE_MAP[fmt];
    const raw = await registry.getTokenExport(styleId, spec.registryFormat);
    let content;
    if (typeof raw === 'string') {
      content = fmt === 'css-vars' && tokensOverride
        ? applyTokensOverrideToCss(raw, tokensOverride)
        : raw;
    } else {
      content = `${JSON.stringify(raw, null, 2)}\n`;
    }
    outputs.push({ format: fmt, fileName: spec.fileName, content });
  }

  const outArg = parsed.values.out;
  if (!outArg && requestedFormats.length === 1 && !parsed.values.json) {
    process.stdout.write(outputs[0].content);
    return { exitCode: 0 };
  }

  const resolvedOut = path.resolve(process.cwd(), outArg || 'dist/tokens');
  const writeAsSingleFile =
    requestedFormats.length === 1 &&
    outArg &&
    Boolean(path.extname(outArg));

  const writtenFiles = [];
  for (const item of outputs) {
    const targetFile = writeAsSingleFile ? resolvedOut : path.join(resolvedOut, item.fileName);
    await writeTextFile(targetFile, item.content);
    writtenFiles.push({ format: item.format, path: targetFile });
  }

  if (parsed.values.json) {
    console.log(JSON.stringify({ style: styleId, format, files: writtenFiles }, null, 2));
  } else {
    console.log(`Exported ${writtenFiles.length} token artifact(s) for style "${styleId}":`);
    for (const file of writtenFiles) {
      console.log(`  - [${file.format}] ${file.path}`);
    }
  }

  return { exitCode: 0 };
}
