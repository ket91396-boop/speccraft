import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const base = '/Users/kt/Desktop/UIWEB/web/src/staging/beautifului';
const entries = ['loading-state','thinking-state','streaming-text','approval-card','tool-chips','task-rows','chat-composer','prompt-bar','recommendation-card','context-cards','diff-table','records-table','filter-table','sidebar-nav','search','flowchart','insight-cards','code-block','fine-tune-card','selection-actions','agent-screen'];
const names = ['LoadingState','Thinking','StreamingText','ApprovalCard','ToolChips','TaskRows','Chat','PromptBar','RecommendationCard','ContextCards','DiffTable','RecordsTable','FilterTable','SidebarNav','Search','Flowchart','InsightCards','CodeBlock','FineTuneCard','SelectionActions','AgentScreen'];
const evaluate = code => JSON.parse(JSON.parse(execFileSync('agent-browser', ['eval', code], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }).trim()));
const styles = evaluate(`JSON.stringify(Array.from(document.styleSheets).flatMap(s=>Array.from(s.cssRules).map(r=>r.cssText)))`);
const tokens = evaluate(`JSON.stringify(Array.from(getComputedStyle(document.documentElement)).filter(k=>k.startsWith('--')&&!k.startsWith('--tw')).reduce((o,k)=>(o[k]=getComputedStyle(document.documentElement).getPropertyValue(k),o),{}))`);
const files = [];
for (let i = 0; i < entries.length; i++) {
  const url = `https://www.beautifului.dev/r/${entries[i]}.json`;
  const res = await fetch(url);
  let data;
  if (res.ok) data = await res.json();
  else if (i === 20) {
    const content = evaluate(`JSON.stringify(document.querySelector('pre').textContent)`);
    data = { name: 'agent-screen', files: [{ path: 'components/AgentScreen.tsx', content }] };
  } else throw new Error(`${res.status}: ${url}`);
  files.push({ name: names[i], number: String(i + 1).padStart(2, '0'), url, registry: data });
}
await fs.writeFile(path.join(base, 'official-source.json'), JSON.stringify({ source: 'https://www.beautifului.dev/', collected: new Date().toISOString(), files, styles, tokens }, null, 2));
console.log(JSON.stringify(files.map(f => ({ name: f.name, dependencies: f.registry.registryDependencies, files: f.registry.files?.map(v => ({ path: v.path, length: v.content?.length })) })), null, 2));
