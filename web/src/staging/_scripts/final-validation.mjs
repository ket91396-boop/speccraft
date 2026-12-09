import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const archive=path.dirname(fileURLToPath(import.meta.url)),staging=path.dirname(archive),web=path.resolve(staging,'../..');
const require=createRequire(path.join(web,'package.json')),ts=require('typescript'),React=require('react');
const {createServer}=await import(path.join(web,'node_modules/vite/dist/node/index.js'));
const {renderToString}=require('react-dom/server');
const report={scope:'Static SSR mount plus deterministic local-state tests; not pixel diff or full browser E2E.',mounts:[],beautifului:[],failures:[]};
const server=await createServer({root:web,configFile:false,optimizeDeps:{noDiscovery:true,include:[],entries:[]},server:{middlewareMode:true},appType:'custom'});
try {
 const exports=await server.ssrLoadModule('/src/staging/systems/index.ts');
 for(const key of Object.keys(exports).filter(key=>key.endsWith('_REGISTRY'))){
  const id=exports[key.replace('_REGISTRY','_META')].systemId;
  for(const entry of exports[key]){
   try{const html=renderToString(React.createElement(entry.Component));if(html.length<20)throw Error('empty render');report.mounts.push({system:id,key:entry.componentKey,passed:true,bytes:html.length});}
   catch(error){report.failures.push({system:id,key:entry.componentKey,error:error.message});}
  }
 }
} finally {await server.close();}
// This minimal hook runner checks pure state transitions without installing a DOM/test library.
// Browser-only effects, pointer layout and Canvas pixels are checked separately, not simulated as passes.
let slots=[],cursor=0,tree;
const hooks={...React,useState(initial){const index=cursor++;if(!(index in slots))slots[index]=typeof initial==='function'?initial():initial;return[slots[index],value=>{slots[index]=typeof value==='function'?value(slots[index]):value;}];},useRef(initial){const index=cursor++;if(!(index in slots))slots[index]={current:initial};return slots[index];},useEffect(){},useLayoutEffect(){},useMemo(fn){return fn();},useCallback(fn){return fn;},useId(){return `final-check-${cursor++}`;}};
const cache=new Map();
function load(file){
 if(cache.has(file))return cache.get(file).exports;
 const mod={exports:{}};cache.set(file,mod);
 const source=fsSync.readFileSync(file,'utf8');
 const output=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText;
 const localRequire=name=>{
  if(name==='react')return hooks;
  if(name.endsWith('.css'))return{};
  if(name.endsWith('?raw'))return fsSync.readFileSync(path.resolve(path.dirname(file),name.slice(0,-4)),'utf8');
  if(/\.(mp4|woff2)$/.test(name))return name;
  if(name.startsWith('.')){const stem=path.resolve(path.dirname(file),name),resolved=[stem,stem+'.tsx',stem+'.ts',path.join(stem,'index.ts')].find(p=>fsSync.existsSync(p)&&fsSync.statSync(p).isFile());if(!resolved)throw Error(`Cannot resolve ${name}`);return load(resolved);}
  return require(name);
 };
 vm.runInNewContext(output,{module:mod,exports:mod.exports,require:localRequire,Date,console,setTimeout,clearTimeout,setInterval,clearInterval,window:{},navigator:{},Map,Set},{filename:file});
 return mod.exports;
}
function expand(node){if(node==null||typeof node!=='object')return node;if(Array.isArray(node))return node.map(expand);if(typeof node.type==='function')return expand(node.type(node.props));return{...node,props:{...node.props,children:expand(node.props?.children)}};}
function all(node,predicate){if(!node||typeof node!=='object')return[];if(Array.isArray(node))return node.flatMap(child=>all(child,predicate));return[...(predicate(node)?[node]:[]),...all(node.props?.children,predicate)];}
function text(node){if(node==null||typeof node==='boolean')return'';if(typeof node!=='object')return String(node);return Array.isArray(node)?node.map(text).join(''):text(node.props?.children);}
let render;
function start(Component,props={}){slots=[];render=()=>{cursor=0;tree=expand(Component(props));return tree;};render();}
const nodes=type=>all(tree,node=>node.type===type);
function click(label){const button=nodes('button').find(node=>text(node).trim()===label||node.props['aria-label']===label);if(!button)throw Error('Missing button '+label);button.props.onClick();render();}
function test(name,fn){try{const details=fn()??{};if(details.passed===false)throw Error(JSON.stringify(details));report.beautifului.push({name,passed:true,...details});}catch(error){report.beautifului.push({name,passed:false,error:error.message});report.failures.push({test:name,error:error.message});}}
const base=path.join(staging,'systems/beautifului/components');
test('Search filter, empty state, ArrowDown and Enter',()=>{const {SearchPrimitive}=load(path.join(base,'15_Search.tsx'));start(SearchPrimitive);nodes('input')[0].props.onChange({target:{value:'zzz'}});render();const empty=text(tree).includes('没有匹配结果');nodes('input')[0].props.onChange({target:{value:''}});render();nodes('input')[0].props.onKeyDown({key:'ArrowDown',preventDefault(){}});render();nodes('input')[0].props.onKeyDown({key:'Enter',preventDefault(){}});render();return{passed:empty&&text(tree).includes('已选择：查找华东重点客户'),empty};});
test('DiffTable apply removes selected rows and undo restores',()=>{const {DiffTablePrimitive}=load(path.join(base,'11_DiffTable.tsx'));start(DiffTablePrimitive);slots[0]=2;render();const rows=()=>nodes('tr').length;const before=rows();const apply=nodes('button').find(node=>text(node).includes('Apply'));if(!apply)throw Error('Apply action absent after settled stage');apply.props.onClick();render();const applied=rows();click('撤销');return{passed:before-applied===2&&rows()===before,before,applied,restored:rows(),note:'Stage set to settled; timer playback is not part of this state test.'};});
test('ContextCards expands and collapses full chunk',()=>{const {ContextCardsPrimitive}=load(path.join(base,'10_ContextCards.tsx'));start(ContextCardsPrimitive);const buttons=nodes('button');const candidate=buttons.find(node=>/展开|全文|Show|more|Read/i.test(text(node)));if(!candidate)throw Error('Expand action not found');candidate.props.onClick();render();const collapse=nodes('button').find(node=>/收起|less|Collapse/i.test(text(node)));return{passed:!!collapse};});
test('Flowchart Else If adds and removes independent branch',()=>{const {FlowchartPrimitive}=load(path.join(base,'16_Flowchart.tsx'));start(FlowchartPrimitive);const before=all(tree,node=>typeof node.props?.className==='string'&&node.props.className.split(' ').includes('stg-bu-else-branch')).length;const add=nodes('button').find(node=>text(node).includes('添加 Else If'));if(!add)throw Error('Else If add action absent');add.props.onClick();render();const added=all(tree,node=>typeof node.props?.className==='string'&&node.props.className.split(' ').includes('stg-bu-else-branch')).length;click('删除 Else If 分支');return{passed:added===before+1&&all(tree,node=>typeof node.props?.className==='string'&&node.props.className.split(' ').includes('stg-bu-else-branch')).length===before,added};});
test('FineTune keyboard scrub forwards updated width',()=>{const {FineTuneCardPrimitive}=load(path.join(base,'19_FineTuneCard.tsx'));let state;start(FineTuneCardPrimitive,{onChange:value=>state=value});const handle=all(tree,node=>node.props?.role==='slider'&&node.props['aria-label']==='W')[0];if(!handle)throw Error('Width slider absent');const before=handle.props['aria-valuenow'];handle.props.onKeyDown({key:'ArrowRight',shiftKey:false,preventDefault(){}});render();return{passed:state?.values.width===before+1,before,after:state?.values.width};});
test('RecordsTable localized rows are sixty distinct CRM records',()=>{const {localizedRecords}=load(path.join(base,'localized-records.ts'));return{passed:localizedRecords.length===60&&new Set(localizedRecords.map(row=>row.id)).size===60&&localizedRecords.every(row=>/[\u4e00-\u9fff]/.test(row.name)),records:localizedRecords.length,uniqueIds:new Set(localizedRecords.map(row=>row.id)).size};});
report.totalMounted=report.mounts.length;
report.systems=Object.fromEntries([...new Set(report.mounts.map(row=>row.system))].map(id=>[id,report.mounts.filter(row=>row.system===id).length]));
report.passed=report.failures.length===0&&Object.keys(report.systems).length===12&&report.systems.beautifului===21;
await fs.writeFile(path.join(archive,'final-validation-results.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify({...report,mounts:report.totalMounted},null,2));
if(!report.passed)process.exitCode=1;
