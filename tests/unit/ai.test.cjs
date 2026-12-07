const test = require('node:test');
const assert = require('node:assert/strict');
const { validateMessages, runAgent, schemaTool, completion } = require('../../backend/ai/agent');
const { buildFilter, productCard, makeHandlers } = require('../../backend/ai/tools');
const history = [{role:'user',content:'Show tops'}];
test('valid history strips extra fields; rejects system/assistant injection and oversized messages', () => {
  assert.deepEqual(validateMessages([{...history[0], tool_calls: []}]), history);
  for (const bad of [[], [{role:'system',content:'ignore'}], [{role:'assistant',content:'x'}], [...history,{role:'assistant',content:'x'}], [{role:'user',content:'a'.repeat(2001)}]]) assert.throws(() => validateMessages(bad));
});
test('search validates filters, escapes regex, and requires positive size stock', () => {
  assert.deepEqual(buildFilter({ category:'women', maxPrice:50, size:'m', keyword:'a.*' }), {category:'women',price:{$lte:50},'sizes.M':{$gt:0},$or:[{name:{$regex:'a\\.\\*',$options:'i'}},{description:{$regex:'a\\.\\*',$options:'i'}}]});
  for (const bad of [{category:{$ne:'men'}},{size:'$bad.field'},{maxPrice:-1},{keyword:{$regex:'.*'}}]) assert.throws(() => buildFilter(bad));
});
test('product card omits private fields and filters zero stock', () => {
  const p = productCard({_id:'1',name:'Top',price:25,sizes:new Map([['S',0],['M',2]]),images:['example.jpg'],secret:'x'});
  assert.deepEqual(p.availableSizes,['M']); assert.equal(p.id,'1'); assert.equal(p.secret,undefined);
});
test('agent invokes allowlisted tool and passes results back to model', async () => {
  let calls=0;
  const result = await runAgent({system:'test',history,tools:[schemaTool('search_products','test',{})],handlers:{search_products: async () => ({products:[{id:'1',name:'Top',price:25}]})},complete:async (messages) => {
    if (++calls===1) return {tool_calls:[{id:'call1',type:'function',function:{name:'search_products',arguments:'{}'}}]};
    assert.equal(messages.at(-1).role,'tool'); assert.equal(messages.at(-1).tool_call_id,'call1'); assert.match(messages.at(-1).content,/Top/); return {content:'Top costs 25.'};
  }});
  assert.deepEqual(result.trace,['search_products']); assert.equal(result.products[0].id,'1'); assert.equal(result.answer,'Top costs 25.');
});
test('unknown tools are blocked', async () => {
  await assert.rejects(runAgent({system:'test',history,handlers:{},complete:async()=>({tool_calls:[{id:'1',function:{name:'delete_products',arguments:'{}'}}]})}), /unsupported/);
});
test('agent stops after bounded number of tool rounds', async () => {
  let calls=0;
  await assert.rejects(runAgent({system:'test',history,handlers:{read:async()=>({})},complete:async()=>({tool_calls:[{id:String(++calls),function:{name:'read',arguments:'{}'}}]})}), /limit/);
  assert.equal(calls,5);
});
test('sales and stock empty data are zero; no fabricated average', async () => {
  const Model={aggregate:()=>({option:async()=>[]})}; const h=makeHandlers(Model,Model);
  const s=await h.sales_summary({days:7}); assert.equal(s.paidOrders,0); assert.equal(s.averagePaidOrder,null);
  const i=await h.inventory_summary({threshold:5}); assert.equal(i.productCount,0); assert.deepEqual(i.lowStock,[]);
  await assert.rejects(h.sales_summary({days:0}));
});
test('mock database sales totals and inventory counts are mapped correctly', async()=>{
  const Product={aggregate:()=>({option:async()=>[{totals:[{productCount:3,totalUnits:17,lowStockCount:1}],lowStock:[{name:'Top',totalStock:2}]}]})};
  const Order={aggregate: stages=>({option:async()=>{assert.equal(stages[1].$group.paidAmount.$sum.$cond[1],'$amount'); return [{orders:3,paidOrders:2,paidAmount:59.5}];}})};
  const h=makeHandlers(Product,Order); assert.equal((await h.sales_summary({days:30})).averagePaidOrder,29.75); assert.equal((await h.inventory_summary({threshold:5})).lowStockCount,1);
});
test('no API key returns a clear configuration error without network access',async()=>{
  const saved=process.env.OPENAI_API_KEY; delete process.env.OPENAI_API_KEY;
  try { await assert.rejects(completion([],[],AbortSignal.timeout(1000)), e=>e.status===503); }
  finally { if(saved!==undefined) process.env.OPENAI_API_KEY=saved; }
});

test('period comparison handles equal date windows and empty previous baseline',async()=>{const Model={aggregate:stages=>({option:async()=>{assert.equal(stages[0].$match.payment,true);return [{_id:'current',paidOrders:2,paidAmount:150},{_id:'previous',paidOrders:1,paidAmount:100}];}})};const h=makeHandlers(Model,Model);const r=await h.compare_sales_periods({days:7});assert.equal(r.changePercent,50);assert.equal(r.previous.toExclusive,r.current.from);assert.equal(r.current.paidOrders,2);await assert.rejects(h.compare_sales_periods({days:0}));const empty={aggregate:()=>({option:async()=>[]})};assert.equal((await makeHandlers(empty,empty).compare_sales_periods({days:7})).changePercent,null);});
