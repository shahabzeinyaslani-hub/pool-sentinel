import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {analyze,markdown} from './core.mjs';

export const ENDPOINT='https://pro-api.coingecko.com/api/v3/onchain/networks/solana/trending_pools';
export async function collectOfficial({key,fetcher=fetch,now=new Date().toISOString(),thresholds}={}){
 if(!key)throw Error('COINGECKO_API_KEY is not configured.');
 const response=await fetcher(ENDPOINT,{headers:{accept:'application/json','x-cg-pro-api-key':key},signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error(`Official CoinGecko request returned HTTP ${response.status}.`);
 const payload=await response.json();
 if(!Array.isArray(payload?.data)||!payload.data.length)throw Error('Official response contains no pool observations.');
 // Only explicitly public market fields may enter artifacts or logs.
 const data=payload.data.map(p=>{
  const a=p.attributes??{};
  return {id:p.id,attributes:{address:a.address,name:a.name,pool_created_at:a.pool_created_at,reserve_in_usd:a.reserve_in_usd,volume_usd:{h24:a.volume_usd?.h24},price_change_percentage:{h24:a.price_change_percentage?.h24}}};
 });
 const projected={data};
 const report=analyze(projected,null,{source:ENDPOINT,mode:'live',now,thresholds});
 report.provenance='Whitelisted public market fields from an authenticated CoinGecko API response. Hash covers this projection, not the complete HTTP response.';
 report.limitations.push(report.provenance);
 return {snapshot:{capturedAt:now,source:ENDPOINT,provenance:report.provenance,data},report};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 try{
  const thresholds=JSON.parse(await readFile(new URL('thresholds.json',import.meta.url),'utf8'));
  const result=await collectOfficial({key:process.env.COINGECKO_API_KEY,thresholds});
  const dir=new URL('data/official/',import.meta.url);await mkdir(dir,{recursive:true});
  await writeFile(new URL('snapshot.json',dir),JSON.stringify(result.snapshot,null,2));
  await writeFile(new URL('report.json',dir),JSON.stringify(result.report,null,2));
  await writeFile(new URL('brief.md',dir),markdown(result.report));
  console.log('PUBLIC_MARKET_SNAPSHOT='+JSON.stringify(result.snapshot));
  console.log(JSON.stringify({verified:true,source:ENDPOINT,capturedAt:result.report.capturedAt,pools:result.report.summary.total,sha256:result.report.hash}));
 }catch(e){
  // Never echo a response body, credential, request options or exception stack.
  const safe=String(e.message).replaceAll(process.env.COINGECKO_API_KEY??'__no_key__','[REDACTED]');
  console.error('Collection failed: '+safe);process.exitCode=1;
 }
}
