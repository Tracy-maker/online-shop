const test = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const path = require('node:path');
const { product } = require('../fixtures/catalog.cjs');

const source = fs.readFileSync(path.resolve(__dirname,'../../frontend/src/lib/products.ts'),'utf8');
const js = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const modulePromise = import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('CAT-02 map API product records to storefront properties', async t => {
  const { loadProducts } = await modulePromise;
  t.mock.method(global,'fetch',async url => {
    assert.equal(url,'/api/products/list');
    return Response.json({success:true,products:[{_id:'qa',...product()}]});
  });
  const [p] = await loadProducts();
  assert.equal(p.id,'qa');
  assert.equal(p.image,product().images[0]);
  assert.equal(p.subCategory,'tops');
  assert.equal(p.price,25);
});
test('CAT-03 empty product list and API error handling', async t => {
  const { loadProducts } = await modulePromise;
  const mock = t.mock.method(global,'fetch',async () => Response.json({success:true,products:[]}));
  assert.deepEqual(await loadProducts(),[]);
  mock.mock.mockImplementation(async () => Response.json({success:false,message:'Unavailable'},{status:503}));
  await assert.rejects(loadProducts(),/Unavailable/);
  mock.mock.mockImplementation(async () => Response.json({success:true,products:null}));
  await assert.rejects(loadProducts(),/Cannot load products/);
});
