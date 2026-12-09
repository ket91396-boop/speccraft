import { readJsonFile, CliUsageError } from './config.mjs';
import { INIT_HELP, runInit } from './commands/init.mjs';
import { LIST_HELP, runList } from './commands/list.mjs';
import { ADD_HELP, runAdd } from './commands/add.mjs';
import { THEME_HELP, runTheme } from './commands/theme.mjs';
import { EXPORT_HELP, runExport } from './commands/export.mjs';
import { BUILD_HELP, runBuild } from './commands/build.mjs';
import { AUDIT_HELP, runAudit } from './commands/audit.mjs';
import { UPGRADE_HELP, runUpgrade } from './commands/upgrade.mjs';
import { PROMPT_HELP, runPrompt } from './commands/prompt.mjs';

export const MAIN_HELP = `SpecCraft CLI (speccraft) — UI Design Spec & Prototype Toolchain

Usage:
  speccraft <command> [options]

Commands:
  init [dir]                          Initialize a prototype or React/Tailwind project
  list [styles|components|templates|rules]
                                      Query SpecCraft registry catalogs
  add <componentIds...>               Add component HTML demos or React snippets
  theme <styleId>                     Switch active skin & accent across project assets
  export tokens                       Export tokens (css-vars, tailwind-v4, w3c-json, all)
  build                               Compile standalone single-file HTML (--clean strips DevBar)
  audit [targetPathOrUrl]             Run static and/or runtime SpecCraft audit checks
  upgrade                             Upgrade managed tokens, components CSS, and sc-runtime.js
  prompt                              Print a copy-ready AI kickoff prompt with 15 iron rules

Global Options:
  -h, --help                          Show help
  -v, --version                       Show CLI version

Run "speccraft <command> --help" for detailed command options.
`;

const COMMAND_MAP = {
  init: runInit,
  list: runList,
  add: runAdd,
  theme: runTheme,
  export: runExport,
  build: runBuild,
  audit: runAudit,
  upgrade: runUpgrade,
  prompt: runPrompt
};

const HELP_MAP = {
  init: INIT_HELP,
  list: LIST_HELP,
  add: ADD_HELP,
  theme: THEME_HELP,
  export: EXPORT_HELP,
  build: BUILD_HELP,
  audit: AUDIT_HELP,
  upgrade: UPGRADE_HELP,
  prompt: PROMPT_HELP
};

async function getCliVersion() {
  const pkgPath = new URL('../package.json', import.meta.url);
  const pkg = await readJsonFile(pkgPath.pathname);
  return pkg.version || '0.1.0';
}

export async function runCli(argv = process.argv.slice(2)) {
  if (argv.length === 0 || argv[0] === '--help' || argv[0] === '-h') {
    console.log(MAIN_HELP);
    return 0;
  }

  if (argv[0] === '--version' || argv[0] === '-v') {
    console.log(await getCliVersion());
    return 0;
  }

  if (argv[0] === 'help') {
    const topic = argv[1];
    if (topic && HELP_MAP[topic]) {
      console.log(HELP_MAP[topic]);
      return 0;
    }
    console.log(MAIN_HELP);
    return 0;
  }

  const [command, ...rest] = argv;
  const handler = COMMAND_MAP[command];
  if (!handler) {
    console.error(`Error: Unknown command "${command}".\n`);
    console.error(MAIN_HELP);
    return 2;
  }

  try {
    const result = await handler(rest);
    return Number.isInteger(result?.exitCode) ? result.exitCode : 0;
  } catch (err) {
    if (err instanceof CliUsageError) {
      console.error(`Error: ${err.message}`);
      return err.exitCode || 2;
    }
    console.error(`Error: ${err?.message || String(err)}`);
    return 2;
  }
}

export {
  runInit,
  runList,
  runAdd,
  runTheme,
  runExport,
  runBuild,
  runAudit,
  runUpgrade,
  runPrompt
};
