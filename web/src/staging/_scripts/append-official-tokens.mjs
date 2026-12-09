import fs from 'node:fs/promises';
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems';
const values={
 antd:{'brand':'#1677ff','bg':'#ffffff','text':'rgba(0,0,0,.88)','muted':'rgba(0,0,0,.45)','line':'#d9d9d9','radius':'6px','control-height':'32px','date-cell-width':'36px','date-cell-height':'24px','date-presets-width':'120px','date-range-bg':'#e6f4ff','date-hover-range-bg':'#cbe0fd','shadow':'0 6px 16px 0 rgba(0,0,0,.08),0 3px 6px -4px rgba(0,0,0,.12),0 9px 28px 8px rgba(0,0,0,.05)'},
 material3:{'primary':'#6750a4','text':'#1d1b20','on-primary':'#ffffff','container':'#ece6f0','range':'#e8def8','field':'#e7e0ec','outline':'#79747e','error':'#b3261e','radius':'28px'},
 tdesign:{'brand':'#0052d9','bg':'#ffffff','fill':'#f3f3f3','line':'#dcdcdc','text':'rgba(0,0,0,.9)','muted':'rgba(0,0,0,.4)','radius':'3px'},
 carbon:{'brand':'#0f62fe','bg':'#f4f4f4','text':'#161616','muted':'#525252','line':'#e0e0e0','radius':'0px','row-height':'48px'},
 polaris:{'bg':'#f1f1f1','surface':'#ffffff','text':'#303030','line':'#e3e3e3','brand':'#303030','radius':'12px'},
 'apple-hig':{'bg':'#f6f6f6','text':'#1d1d1f','secondary':'#86868b','brand':'#007aff','line':'#d8d8dc','radius':'12px'},
};
for(const[id,tokens]of Object.entries(values)){const prefix={material3:'m3',tdesign:'td','apple-hig':'apple'}[id]??id;const file=`${base}/${id}/tokens.css`;await fs.appendFile(file,`\n/* Local exposed defaults. AntD picker values are documented on ant.design/components/date-picker-cn; platform emulation values are reference defaults, not a claim of exhaustive measurement. */\n[data-stg-system="${id}"] {\n${Object.entries(tokens).map(([key,value])=>`  --stg-${prefix}-${key}: ${value};`).join('\n')}\n}\n`);}
