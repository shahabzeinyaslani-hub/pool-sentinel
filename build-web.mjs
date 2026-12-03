import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
const root=new URL('.',import.meta.url),out=new URL('docs/',root);
await mkdir(out,{recursive:true});
const core=(await readFile(new URL('core.mjs',root),'utf8'))
 .replace("import {createHash} from 'node:crypto';",'')
 .replace("const hash = createHash('sha256').update(JSON.stringify(payload)).digest('hex');","const hash = options.hash ?? 'not-computed';");
if(core.includes('createHash'))throw Error('Browser build still contains Node crypto');
await writeFile(new URL('core-browser.mjs',out),core);
await copyFile(new URL('history.mjs',root),new URL('history.mjs',out));
let html=(await readFile(new URL('recorded-preview.html',root),'utf8')).replace(/\r\n/g,'\n');
const marker='<script>\nlet report=null;';
if(!html.includes(marker))throw Error('UI script marker changed');
html=html.replace(marker,'<script type="module">\nimport {analyze} from "./core-browser.mjs";\nimport {eventsFor} from "./history.mjs";\nlet report=null;');
html=html.replace('<button id="refresh">','<button id="live">Load current public data</button><button id="refresh">');
const logic=`
let lastAttempt=0;
$('live').onclick=async()=>{
 const button=$('live');
 if(Date.now()-lastAttempt<60000){$('error').textContent='Please wait one minute between public API requests.';return;}
 lastAttempt=Date.now();button.disabled=true;button.textContent='Collecting...';$('error').textContent='';
 try{
  const endpoint='https://api.geckoterminal.com/api/v2/networks/solana/trending_pools';
  const response=await fetch(endpoint,{signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Public data service returned HTTP '+response.status);
  const payload=await response.json();
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(payload)));
  const hash=Array.from(new Uint8Array(bytes)).map(b=>b.toString(16).padStart(2,'0')).join('');
  const next=analyze(payload,report,{mode:'live',source:endpoint,now:new Date().toISOString(),hash});
  const previous=report;
  window.EMBEDDED_HISTORY=[...(window.EMBEDDED_HISTORY??[]),...eventsFor(next,previous)].slice(-1000);
  window.EMBEDDED_REPORT=next;
  await load();
 }catch(e){$('error').textContent='Collection failed: '+e.message+'. The previous observation is retained.';}
 finally{button.disabled=false;button.textContent='Load current public data';}
};
`;
html=html.replace('</script></html>',logic+'</script></html>');
html=html.replace('Refresh view does not request a new upstream snapshot.','Use Load current public data to request a new observation. Refresh view only redraws this report.');
html=html.replace('This file does not refresh market data.','Use Load current public data to request a fresh public observation.');
await writeFile(new URL('index.html',out),html);
await writeFile(new URL('.nojekyll',out),'');
console.log('Built docs/ static dashboard (recorded start + explicit public API refresh).');
