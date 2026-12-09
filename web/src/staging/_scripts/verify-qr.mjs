import fs from 'node:fs/promises';
import {createRequire}from'node:module';
const require=createRequire('/Users/kt/Desktop/UIWEB/web/package.json');const ts=require('typescript');
const code=ts.transpileModule(await fs.readFile('/Users/kt/Desktop/UIWEB/web/src/staging/systems/qr.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;const exports={};new Function('exports',code)(exports);
const qr=exports.encodeQrV1('https://a.co'),scale=10,size=29*scale;const pixels=[];for(let y=0;y<size;y++)for(let x=0;x<size;x++){const row=Math.floor(y/scale)-4,col=Math.floor(x/scale)-4;const dark=qr[row]?.[col]??false;pixels.push(dark?0:255);}await fs.writeFile('/Users/kt/Desktop/UIWEB/web/src/staging/_scripts/qr-test.pgm',Buffer.concat([Buffer.from(`P5\n${size} ${size}\n255\n`),Buffer.from(pixels)]));
