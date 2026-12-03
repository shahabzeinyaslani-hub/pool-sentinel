import http from 'node:http';
import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {analyze,fixture,markdown} from './core.mjs';
import {eventsFor} from './history.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const dataDir=path.resolve(root,process.env.DATA_DIR??'data'); await mkdir(dataDir,{recursive:true});
const live=process.env.LIVE==='1', plan=process.env.COINGECKO_PLAN??'demo';
if(!['demo','pro','public'].includes(plan)) throw new Error('COINGECKO_PLAN must be demo, pro or public');
const endpoint=plan==='public'?'https://api.geckoterminal.com/api/v2/networks/solana/trending_pools':`https://${plan==='pro'?'pro-api':'api'}.coingecko.com/api/v3/onchain/networks/solana/trending_pools`;
const requested=Number(process.env.POLL_SECONDS??300);
if(!Number.isFinite(requested)||requested<30)throw new Error('POLL_SECONDS must be at least 30');
const thresholds=JSON.parse(await readFile(path.join(root,'thresholds.json'),'utf8'));
let report=null,history=[],step=0,lastError=null,running=false;
if(live)try{
 const saved=JSON.parse(await readFile(path.join(dataDir,'state.json'),'utf8'));
 const raw=JSON.parse(await readFile(path.join(dataDir,saved.report.hash+'.json'),'utf8'));
 const hash=createHash('sha256').update(JSON.stringify(raw)).digest('hex');
 if(saved.report.mode==='live'&&saved.report.source===endpoint&&hash===saved.report.hash&&Array.isArray(saved.report.pools)){
  report=saved.report;history=Array.isArray(saved.history)?saved.history.slice(-1000):[];
 }
}catch{} // Missing or invalid state starts a fresh observation history.
async function cycle(){
 if(running)return; running=true;
 try {
  let payload;
  if(live){
   const key=process.env.COINGECKO_API_KEY; if(plan!=='public'&&!key)throw new Error('Live mode requires COINGECKO_API_KEY in the server environment.');
   const headers={accept:'application/json'};
   if(plan!=='public')headers[plan==='pro'?'x-cg-pro-api-key':'x-cg-demo-api-key']=key;
   const response=await fetch(endpoint,{headers,signal:AbortSignal.timeout(20000)});
   if(!response.ok)throw new Error(`CoinGecko HTTP ${response.status}; check key, plan access or rate limit.`);
   payload=await response.json();
  }else payload=fixture(Math.min(step++,1));
  const capturedAt=live?new Date().toISOString():new Date(Date.parse('2026-12-03T12:00:00Z')+(step-1)*300000).toISOString();
  const next=analyze(payload,report,{now:capturedAt,mode:live?'live':'demo',source:live?endpoint:'synthetic-fixture',thresholds});
  const newHistory=[...history,...eventsFor(next,report)].slice(-1000);
  await writeFile(path.join(dataDir,next.hash+'.json'),JSON.stringify(payload,null,2));
  await writeFile(path.join(dataDir,'state.tmp'),JSON.stringify({report:next,history:newHistory},null,2));
  await rename(path.join(dataDir,'state.tmp'),path.join(dataDir,'state.json'));
  report=next;history=newHistory; lastError=null;
 } catch(e){lastError=e.message;console.error(lastError);} finally{running=false;}
}
await cycle();
const port=Number(process.env.PORT??8787);
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 const send=(status,type,body)=>{res.writeHead(status,{'Content-Type':type});res.end(body);};
 if(req.method!=='GET')return send(405,'text/plain','GET only');
 if(req.url==='/api/report')return send(report?200:503,'application/json',JSON.stringify({report,lastError,running,live}));
 if(req.url==='/api/history')return send(200,'application/json',JSON.stringify(history));
 if(req.url==='/api/thresholds')return send(200,'application/json',JSON.stringify(thresholds));
 if(req.url==='/brief.md')return send(report?200:503,'text/markdown; charset=utf-8',report?markdown(report):lastError??'No report');
 if(req.url==='/' || req.url==='/index.html')return send(200,'text/html; charset=utf-8',await readFile(path.join(root,'index.html')));
 if(req.url==='/recorded-preview.html')return send(200,'text/html; charset=utf-8',await readFile(path.join(root,'recorded-preview.html')));
 return send(404,'text/plain','Not found');
});
server.listen(port,'127.0.0.1',()=>console.log(`Pool Sentinel: http://127.0.0.1:${port} (${live?'LIVE':'SYNTHETIC DEMO'})`));
const timer=setInterval(cycle,requested*1000);
process.on('SIGINT',()=>{clearInterval(timer);server.close();});
