import {createHash} from 'node:crypto';

export function number(value) {
  if (value === null || value === undefined || (typeof value === 'string' && !value.trim()) || typeof value === 'boolean' || typeof value === 'object') return null;
  const n = Number(value); return Number.isFinite(n) ? n : null;
}
export function analyze(payload, previous = null, options = {}) {
  if (!Array.isArray(payload?.data)) throw new Error('Invalid API response: data must be an array');
  const now = options.now ?? new Date().toISOString();
  const source = options.source ?? 'synthetic-fixture';
  const mode = options.mode ?? 'demo';
  const defaults={minLiquidity:50000,liquidityDrop:20,priceMove:30,newPoolHours:24,turnover:10};
  const thresholds={...defaults,...options.thresholds};
  for(const [name,value] of Object.entries(thresholds)) if(!Number.isFinite(value)||value<0)throw Error(`Invalid threshold: ${name}`);
  const hash = createHash('sha256').update(JSON.stringify(payload)).digest('hex');
  const prior = new Map((previous?.pools ?? []).map(p => [p.id,p]));
  const interval = previous ? Date.parse(now)-Date.parse(previous.capturedAt) : 0;
  const comparable = previous && previous.mode === mode && previous.source === source && interval > 0 && interval <= 30*60*1000;
  const seen = new Set();
  const pools = payload.data.filter(p=>p?.id && !seen.has(p.id) && seen.add(p.id)).map(p => {
    const a=p.attributes??{}, address=String(a.address??''), old = comparable ? prior.get(p.id) : null;
    const rawLiquidity=number(a.reserve_in_usd),rawVolume=number(a.volume_usd?.h24);
    const liquidity=rawLiquidity!==null&&rawLiquidity>=0?rawLiquidity:null,volume=rawVolume!==null&&rawVolume>=0?rawVolume:null, change=number(a.price_change_percentage?.h24);
    const ageHours = a.pool_created_at ? (Date.parse(now)-Date.parse(a.pool_created_at))/3600000 : NaN;
    const liquidityDelta = old?.liquidity > 0 && liquidity !== null ? 100*(liquidity-old.liquidity)/old.liquidity : null;
    const alerts=[];
    const add=(code,severity,text,fields)=>alerts.push({code,severity,text,fields});
    if(liquidity===null) add('missing-liquidity','unknown','Liquidity unavailable; depth cannot be assessed.',['reserve_in_usd']);
    else if(liquidity<thresholds.minLiquidity) add('thin-liquidity','review',`Reported liquidity is below the $${thresholds.minLiquidity.toLocaleString('en-US')} review threshold.`,['reserve_in_usd']);
    if(liquidityDelta!==null && liquidityDelta<=-thresholds.liquidityDrop && liquidityDelta<0) add('liquidity-drop','urgent',`Liquidity fell ${Math.abs(liquidityDelta).toFixed(1)}% since the previous observation.`,['reserve_in_usd','previous.reserve_in_usd']);
    if(change!==null && Math.abs(change)>=thresholds.priceMove) add('price-move','review',`Reported 24-hour price move is ${change.toFixed(1)}%.`,['price_change_percentage.h24']);
    if(Number.isFinite(ageHours) && ageHours>=0 && ageHours<thresholds.newPoolHours) add('new-pool','review',`Pool is less than ${thresholds.newPoolHours} hours old.`,['pool_created_at']);
    if(liquidity>0 && volume!==null && volume/liquidity>thresholds.turnover) add('high-turnover','review',`24-hour volume exceeds ${thresholds.turnover} times current liquidity; investigate context.`,['volume_usd.h24','reserve_in_usd']);
    const missing=['mint authority','freeze authority','holder concentration','liquidity lock verification'];
    const severity=alerts.some(x=>x.severity==='urgent')?'urgent':alerts.some(x=>x.severity==='review')?'review':alerts.length?'unknown':'observed';
    return {id:p.id,address,name:String(a.name??p.id),liquidity,volume,change,liquidityDelta,ageHours:Number.isFinite(ageHours)?ageHours:null,severity,alerts,missing,
      evidence:{source,hash,capturedAt:now,paths:alerts.flatMap(x=>x.fields)},
      url:mode!=='demo' && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)?`https://www.geckoterminal.com/solana/pools/${address}`:null};
  });
  const rank={urgent:0,review:1,unknown:2,observed:3};
  pools.sort((a,b)=>rank[a.severity]-rank[b.severity] || a.name.localeCompare(b.name));
  return {version:2,mode,source,capturedAt:now,previousAt:comparable?previous.capturedAt:null,hash,pools,thresholds,
    summary:{total:pools.length,urgent:pools.filter(x=>x.severity==='urgent').length,review:pools.filter(x=>x.severity==='review').length},
    limitations:['Rule-based monitoring prototype; no LLM is connected.','Trending-pool samples do not cover all Solana pools.','No alert means no configured threshold crossed; it does not mean safe.','Security attributes are not inferred from price or liquidity.']};
}
export function fixture(step=0) {
  const specs=[['DEMO-A / SOL',step?31000:90000,420000,-12,72],['DEMO-B / USDC',24000,390000,42,4],['DEMO-C / SOL',650000,1400000,2.1,240],['DEMO-D / USDC',null,9800,null,90]];
  const now=Date.parse('2026-12-03T12:00:00Z');
  return {data:specs.map(([name,l,v,c,h],i)=>({id:`solana_demo_${i}`,attributes:{name,address:`DEMO_ONLY_${i}`,reserve_in_usd:l,volume_usd:{h24:v},price_change_percentage:{h24:c},pool_created_at:new Date(now-h*3600000).toISOString()}}))};
}
export function markdown(report) {
 const lines=['# Pool Sentinel ? evidence brief',`Mode: ${report.mode.toUpperCase()}`,`Captured: ${report.capturedAt}`,`Source: ${report.source}`,`SHA-256: ${report.hash}`,'','This is an observation report, not a recommendation.',''];
 for(const p of report.pools) lines.push(`## ${p.name}`,`Status: ${p.severity}`,`Liquidity: ${p.liquidity??'unknown'} USD; 24h volume: ${p.volume??'unknown'} USD`,...p.alerts.map(a=>`- ${a.text} [${a.fields.join(', ')}]`),`Not checked: ${p.missing.join(', ')}`,p.url??'Synthetic example; no real pool link.','');
 return lines.concat('## Limits',...report.limitations.map(s=>`- ${s}`)).join('\n');
}
