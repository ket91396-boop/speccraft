import fs from 'node:fs/promises';
const dir='/Users/kt/Desktop/UIWEB/web/src/staging/systems/apple-hig';
const groups=['content','layout-and-organization','menus-and-actions','navigation-and-search','presentation','selection-and-input','status','system-experiences'];
const entries=[];const raw=[];
for(const group of groups){
 const url=`https://developer.apple.com/tutorials/data/design/human-interface-guidelines/${group}.json`;
 const response=await fetch(url);if(!response.ok)throw new Error(`${response.status}: ${url}`);
 const json=await response.json();raw.push({group,url,data:json});
 for(const section of json.topicSections??[])for(const id of section.identifiers??[]){const ref=json.references[id];if(ref?.url&&ref.title)entries.push({title:ref.title,url:`https://developer.apple.com${ref.url}`,group});}
}
await fs.writeFile(dir+'/catalog-evidence.json',JSON.stringify({source:'Apple official DocC JSON',links:entries,groups:raw,tokens:{}},null,2));
console.log(entries.length+' Apple HIG component topics');
