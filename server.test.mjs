import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as pause} from 'node:timers/promises';

async function start(env={},stub=false){
 const port=30000+process.pid%20000;
 const stubCode=stub==='failure'?`globalThis.fetch=async()=>({ok:false,status:503});`:`globalThis.fetch=async()=>({ok:true,json:async()=>({data:[{id:'solana_test',attributes:{name:'INTEGRATION POOL',address:'So11111111111111111111111111111111111111112',reserve_in_usd:'10000',volume_usd:{h24:'50000'},price_change_percentage:{h24:'45'}}}]})});`;
 const args=stub?['--import','data:text/javascript,'+encodeURIComponent(stubCode)]:[];
 const child=spawn(process.execPath,[...args,'server.mjs'],{cwd:new URL('.',import.meta.url),env:{...process.env,DATA_DIR:`.test-data/${process.pid}-${Date.now()}`,PORT:String(port),LIVE:'0',COINGECKO_PLAN:'demo',POLL_SECONDS:'300',COINGECKO_API_KEY:'',...env},stdio:['ignore','pipe','pipe'],windowsHide:true});
 const url=`http://127.0.0.1:${port}`;
 for(let i=0;i<50;i++){try{await fetch(url);return {child,url};}catch{await pause(50);}}
 child.kill();throw Error('Server did not start');
}
async function stop(child){const done=once(child,'exit');child.kill();await done;}
test('HTTP demo serves dashboard, report, export, and rejects writes',async()=>{
 const {child,url}=await start();try{
  const r=await(await fetch(url+'/api/report')).json();assert.equal(r.report.mode,'demo');assert.equal(r.report.summary.total,4);
  assert.match(await(await fetch(url)).text(),/Evidence before action/);
  assert.match(await(await fetch(url+'/brief.md')).text(),/DEMO/);
  assert.ok((await(await fetch(url+'/api/history')).json()).length>0);
  assert.equal((await(await fetch(url+'/api/thresholds')).json()).minLiquidity,50000);
  assert.equal((await fetch(url,{method:'POST'})).status,405);
  assert.equal((await fetch(url+'/missing')).status,404);
 }finally{await stop(child);}
});
test('mocked live response flows through collection without exposing credentials',async()=>{
 const {child,url}=await start({LIVE:'1',COINGECKO_API_KEY:'test-only-secret'},true);try{
  const text=await(await fetch(url+'/api/report')).text();const r=JSON.parse(text);
  assert.equal(r.report.mode,'live');assert.equal(r.report.pools[0].name,'INTEGRATION POOL');
  assert.ok(!text.includes('test-only-secret'));assert.ok(r.report.pools[0].url.startsWith('https://www.geckoterminal.com/solana/pools/'));
 }finally{await stop(child);}
});
test('missing live key produces an error and never substitutes synthetic data',async()=>{
 const {child,url}=await start({LIVE:'1'});try{
  const response=await fetch(url+'/api/report');assert.equal(response.status,503);
  const r=await response.json();assert.equal(r.report,null);assert.match(r.lastError,/requires COINGECKO_API_KEY/);
 }finally{await stop(child);}
});
test('restart restores verified live state and exposes a failed collection',async()=>{
 const env={LIVE:'1',COINGECKO_API_KEY:'test-only',DATA_DIR:`.test-data/restore-${process.pid}-${Date.now()}`};
 const first=await start(env,true);const original=await(await fetch(first.url+'/api/report')).json();await stop(first.child);
 const second=await start(env,'failure');try{
  const r=await(await fetch(second.url+'/api/report')).json();assert.equal(r.report.hash,original.report.hash);assert.match(r.lastError,/503/);
  assert.ok((await(await fetch(second.url+'/api/history')).json()).length>0);
 }finally{await stop(second.child);}
});
