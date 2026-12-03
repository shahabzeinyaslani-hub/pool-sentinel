import {test} from 'node:test';import assert from 'node:assert/strict';
import {collectOfficial,ENDPOINT} from './collect-official.mjs';import {fixture} from './core.mjs';
test('official collector sends credentials only in a header and strips nonmarket fields',async()=>{
 const payload=fixture();payload.echo='test-secret';payload.data[0].attributes.extra='test-secret';
 let request;
 const result=await collectOfficial({key:'test-secret',now:'2026-12-03T12:00:00Z',fetcher:async(url,options)=>{request={url,options};return {ok:true,json:async()=>payload};}});
 assert.equal(request.url,ENDPOINT);assert.equal(request.options.headers['x-cg-pro-api-key'],'test-secret');
 assert.ok(!request.url.includes('test-secret'));assert.ok(!JSON.stringify(result).includes('test-secret'));
 assert.equal(result.report.summary.total,4);assert.equal(result.report.source,ENDPOINT);assert.equal(result.report.mode,'live');
});
test('official collector rejects missing key, upstream failure, and empty results',async()=>{
 await assert.rejects(()=>collectOfficial({}),/not configured/);
 await assert.rejects(()=>collectOfficial({key:'test',fetcher:async()=>({ok:false,status:401})}),/HTTP 401/);
 await assert.rejects(()=>collectOfficial({key:'test',fetcher:async()=>({ok:true,json:async()=>({data:[]})})}),/no pool observations/);
});
