import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const base = '/Users/kt/Desktop/UIWEB/web/src/staging/systems';
function browser(code) { return JSON.parse(JSON.parse(execFileSync('agent-browser', ['eval', `JSON.stringify(${code})`], { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }).trim())); }
const targets = [
  ['vercel-geist','https://vercel.com/geist/avatar','/geist/'],
  ['antd','https://ant.design/components/overview-cn','/components/'],
  ['ant-design-x','https://x.ant.design/components/overview-cn','/components/'],
  ['tdesign','https://tdesign.tencent.com/react/overview','/react/components/'],
  ['carbon','https://carbondesignsystem.com/building-blocks/core/components/overview','/building-blocks/core/components/'],
  ['polaris','https://shopify.dev/docs/api/app-home/latest/web-components','/web-components/'],
  ['material3','https://m3.material.io/components','/components/'],
  ['apple-hig','https://developer.apple.com/design/human-interface-guidelines/components','/design/human-interface-guidelines/'],
];
for (const [id, url, filter] of targets) {
  try {
    execFileSync('agent-browser', ['open', url], { encoding: 'utf8', maxBuffer: 1024 * 1024 });
    const data = browser(`({url:location.href,title:document.title,links:Array.from(document.querySelectorAll('a[href]')).filter(a=>a.href.includes(${JSON.stringify(filter)})).map(a=>({title:a.textContent.trim(),url:a.href})),tokens:Array.from(getComputedStyle(document.documentElement)).filter(k=>k.startsWith('--')&&!k.startsWith('--tw')).reduce((o,k)=>(o[k]=getComputedStyle(document.documentElement).getPropertyValue(k),o),{})})`);
    const dir = id === 'ant-design-x' ? 'antd' : id;
    await fs.writeFile(path.join(base, dir, id === 'ant-design-x' ? 'x-catalog-evidence.json' : 'catalog-evidence.json'), JSON.stringify(data, null, 2));
    console.log(`${id}: ${data.links.length} links, ${Object.keys(data.tokens).length} variables`);
  } catch (error) { console.log(`${id}: ${error.message.slice(0, 240)}`); }
}
