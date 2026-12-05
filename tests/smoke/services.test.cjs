const test = require('node:test');
const assert = require('node:assert/strict');

const base = process.env.TEST_API_URL || 'http://127.0.0.1:4000';
const storefront = process.env.TEST_STOREFRONT_URL || 'http://127.0.0.1:5173';
const admin = process.env.TEST_ADMIN_URL || 'http://127.0.0.1:5174';
for (const value of [base,storefront,admin]) {
  if (!['localhost','127.0.0.1'].includes(new URL(value).hostname)) throw Error('Smoke tests are restricted to local services.');
}
const request = async (path, body, token) => {
  const response = await fetch(base+path, {
    method:body===undefined?'GET':'POST',
    headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
    ...(body===undefined?{}:{body:JSON.stringify(body)})
  });
  return {status:response.status,body:await response.json()};
};
test('SMK-01 backend health and product list',async()=>{
  assert.equal((await request('/api/health')).body.success,true);
  const result=await request('/api/products/list');
  assert.equal(result.body.success,true);
  assert.ok(Array.isArray(result.body.products));
});
test('SMK-02 storefront and admin HTML are served',async()=>{
  for(const url of [storefront,admin]){
    const response=await fetch(url);
    assert.equal(response.status,200);
    assert.match(response.headers.get('content-type'),/text\/html/);
  }
});
test('SMK-03 administrator login and disabled AI configuration',async()=>{
  assert.equal((await request('/api/ai/business',{messages:[]})).status,401);
  const email=process.env.TEST_ADMIN_EMAIL, password=process.env.TEST_ADMIN_PASSWORD;
  assert.ok(email && password,'Set isolated test administrator credentials.');
  const login=await request('/api/admin/login',{email,password});
  assert.equal(login.status,200);
  assert.ok(login.body.token);
  const messages=[{role:'user',content:'Check sales'}];
  assert.equal((await request('/api/ai/business',{messages},login.body.token)).status,503);
  assert.equal((await request('/api/ai/shop',{messages})).status,503);
});
