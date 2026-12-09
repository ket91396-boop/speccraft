import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire}from'node:module';
const require=createRequire('/Users/kt/Desktop/UIWEB/web/package.json');const ts=require('typescript');
const root='/Users/kt/Desktop/UIWEB/web/src/staging/systems';const result=[];
for(const dir of await fs.readdir(root)){const file=path.join(root,dir,'registry.ts');let source;try{source=await fs.readFile(file,'utf8');}catch{continue;}
 const ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true);let entries=[];
 const find=node=>{if(ts.isVariableDeclaration(node)&&node.name.getText(ast)==='SYSTEM_REGISTRY'&&node.initializer&&ts.isArrayLiteralExpression(node.initializer))entries=node.initializer.elements.map(e=>{const value={};for(const p of e.properties??[]){if(ts.isPropertyAssignment(p)){const k=p.name.getText(ast);const v=p.initializer;value[k]=ts.isStringLiteral(v)?v.text:ts.isArrayLiteralExpression(v)?v.elements.map(x=>ts.isStringLiteral(x)?x.text:x.getText(ast)):v.getText(ast);}}return value;});ts.forEachChild(node,find);};find(ast);
 const duplicates=entries.filter((e,i)=>entries.findIndex(v=>v.componentKey===e.componentKey)!==i).map(e=>e.componentKey);
 const invalid=entries.filter(e=>!e.componentKey||!e.title||!e.officialUrl||!e.Component||!Array.isArray(e.anatomyDiff)||e.anatomyDiff.length<2||e.anatomyDiff.length>3);
 result.push({systemId:dir,count:entries.length,duplicates,invalid,entries});
}
await fs.writeFile('/Users/kt/Desktop/UIWEB/web/src/staging/_scripts/registry-audit-results.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result.map(({entries,...rest})=>rest),null,2));
