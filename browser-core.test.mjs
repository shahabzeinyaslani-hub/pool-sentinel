import {test} from 'node:test';import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';import {readFile,writeFile} from 'node:fs/promises';
import {analyze,fixture} from './core.mjs';
test('generated browser analyzer has the same findings and hash as the server',async()=>{
 execFileSync(process.execPath,['export-demo.mjs'],{cwd:new URL('.',import.meta.url)});
 const file=new URL('recorded-preview.html',import.meta.url),original=await readFile(file,'utf8');
 try{
  await writeFile(file,original.replace(/\r?\n/g,'\r\n'));
  execFileSync(process.execPath,['build-web.mjs'],{cwd:new URL('.',import.meta.url)});
 }finally{await writeFile(file,original);}
 const browser=await import('./docs/core-browser.mjs');const payload=fixture();
 const expected=analyze(payload,null,{now:'2026-12-03T12:00:00Z'});
 assert.deepEqual(browser.analyze(payload,null,{now:expected.capturedAt,hash:expected.hash}),expected);
 const html=await readFile(new URL('docs/index.html',import.meta.url),'utf8');
 assert.match(html,/id="live"/);assert.match(html,/<script type="module">/);assert.ok(!html.includes('COINGECKO_API_KEY'));
});
