import fs from 'node:fs/promises';
import path from 'node:path';
const root = '/Users/kt/Desktop/UIWEB/web/src/staging';
const systems = path.join(root, 'systems');
const ids = ['antd','material3','tdesign','beautifului','carbon','polaris','apple-hig','vercel-geist','linear','stripe','notion','neo-brutalism'];
for (const id of ids) await fs.mkdir(path.join(systems, id, 'components'), { recursive: true });
async function moveFile(from, to) {
  try { await fs.access(to); throw new Error(`Destination already exists: ${to}`); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  await fs.rename(from, to);
}
async function migrate(source, target, names) {
  const dir = path.join(root, source), dest = path.join(systems, target, 'components');
  for (const name of names) for (const ext of ['tsx','css']) await moveFile(path.join(dir, `${name}.${ext}`), path.join(dest, `${name}.${ext}`));
  if (source === 'ant-design-x' || source === 'tdesign-arco') await moveFile(path.join(dir, 'foundation.css'), path.join(dest, 'foundation.css'));
  const exports = names.map(name => `export { default as ${name} } from '../systems/${target}/components/${name}';`).join('\n');
  await fs.writeFile(path.join(dir, 'index.ts'), exports + '\n');
}
const bu = path.join(root, 'beautifului');
for (const file of await fs.readdir(bu)) await moveFile(path.join(bu, file), path.join(systems, 'beautifului', 'components', file));
await fs.writeFile(path.join(bu, 'index.ts'), "export * from '../systems/beautifului/components';\n");
await migrate('ant-design-x', 'antd', ['EditableProTable','AttachmentsBar','SenderAdvanced','TourGuide','MentionAutoComplete','AnchorWatermarkFloat']);
await migrate('tdesign-arco', 'tdesign', ['ConditionBuilder','TreeTransfer','ColorPickerPanel','ScheduleCalendar','NotificationCenter']);
const enterprise = ['CarbonDataTableBatch','PolarisResourceTable','Material3NavigationAndSheet','AppleHigSourceListInspector'];
const destinations = ['carbon','polaris','material3','apple-hig'];
for (let i = 0; i < enterprise.length; i++) for (const ext of ['tsx','css']) await moveFile(path.join(root, 'enterprise-majors', `${enterprise[i]}.${ext}`), path.join(systems, destinations[i], 'components', `${enterprise[i]}.${ext}`));
await fs.writeFile(path.join(root, 'enterprise-majors/index.ts'), enterprise.map((name,i) => `export { default as ${name} } from '../systems/${destinations[i]}/components/${name}';`).join('\n') + '\n');
for (const [source, target] of [['vercel-geist','vercel-geist'],['linear-dark','linear']]) {
  const old = `/Users/kt/Desktop/UIWEB/UI设计规范/styles/_staging/${source}`;
  for (const ext of ['tsx','css']) {
    try { await moveFile(path.join(old, `NativeShowcase.${ext}`), path.join(systems, target, 'components', `NativeShowcase.${ext}`)); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  await fs.writeFile(path.join(old, 'NativeShowcase.tsx'), `export { default } from '../../../../../web/src/staging/systems/${target}/components/NativeShowcase';\n`);
}
console.log('Migrated all completed component implementations; legacy index exports retained.');
