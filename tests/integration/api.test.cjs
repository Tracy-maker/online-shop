const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('node:crypto');
const { product } = require('../fixtures/catalog.cjs');
const Product = require('../../backend/models/productModel');
const User = require('../../backend/models/userModel');
const Message = require('../../backend/models/messageModel');
const Order = require('../../backend/models/orderModel');
const { makeHandlers } = require('../../backend/ai/tools');
const { v2: cloudinary } = require('cloudinary');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const dbName = 'rimberio_test_' + randomUUID().replace(/-/g, '');
const password = 'test-only-password-123';
const adminEmail = 'admin@example.invalid';
const email = 'customer@example.invalid';
const env = { ...process.env };
const originalFetch = global.fetch;
const originalUpload = cloudinary.uploader.upload;
const mockMail = [];
let server, base, adminToken, userToken, productId, temp;
let aiMode = 'disabled';
const sample = { title:'QA Cotton Top', description:'Cotton top', seoTitle:'Cotton Top', seoDescription:'Verified cotton top' };
function tool(name, args) {
  return { tool_calls:[{id:'qa-call', type:'function', function:{name, arguments:JSON.stringify(args)}}] };
}
const initialCwd = process.cwd();
before(async () => {
  // Only connect to an isolated local test database. Never use application credentials.
  const uri = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017';
  if (!/^mongodb:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\/?$/.test(uri)) throw Error('TEST_MONGO_URI must be a local MongoDB server without credentials or a database path.');
  process.env.JWT_SECRET = 'isolated-test-secret';
  process.env.ADMIN_EMAIL = adminEmail;
  process.env.ADMIN_PASSWORD_HASH = bcrypt.hashSync(password, 4);
  process.env.AI_SHOP_ENABLED = 'false';
  process.env.CLIENT_URL = 'http://localhost:5173';
  delete process.env.OPENAI_API_KEY;
  delete process.env.RESEND_API_KEY;
  const mailPath = require.resolve('../../backend/resend/email');
  require.cache[mailPath] = { id:mailPath, filename:mailPath, loaded:true, exports:{
    sendVerificationEmail: async (...args) => mockMail.push(['verify', ...args]),
    sendWelcomeEmail: async (...args) => mockMail.push(['welcome', ...args]),
    sendPasswordResetEmail: async (...args) => mockMail.push(['reset', ...args])
  }};
  cloudinary.uploader.upload = async () => ({secure_url:'https://example.invalid/qa-image.png'});
  global.fetch = async (url, opts) => {
    if (String(url) !== 'https://api.openai.com/v1/chat/completions') return originalFetch(url, opts);
    const request = JSON.parse(opts.body);
    let message;
    if (aiMode === 'provider-error') return new Response('{}', {status:429});
    if (aiMode === 'draft') message = {content:JSON.stringify(sample)};
    else if (aiMode === 'invalid-draft') message = {content:'not JSON'};
    else if (request.messages.at(-1).role === 'tool') message = {content:'Verified fixture result'};
    else if (aiMode === 'shop') message = tool('search_products', {category:'women',maxPrice:30,size:'M'});
    else if (aiMode === 'sales') message = tool('sales_summary', {days:7});
    else if (aiMode === 'stock') message = tool('inventory_summary', {threshold:5});
    else throw Error('Unexpected provider call');
    return Response.json({choices:[{message}]});
  };
  await mongoose.connect(uri, {dbName, serverSelectionTimeoutMS:5000});
  await User.init();
  const p = await Product.create(product());
  productId = String(p._id);
  await Product.create(product({name:'QA Mens Shirt', category:'men', subcategory:'shirts', price:40, sizes:{M:8}}));
  await Order.create([
    {userId:'qa',items:[],amount:25,address:{city:'QA'},paymentMethod:'test',payment:true,date:Date.now()},
    {userId:'qa',items:[],amount:35,address:{city:'QA'},paymentMethod:'test',payment:true,date:Date.now()},
    {userId:'qa',items:[],amount:99,address:{city:'QA'},paymentMethod:'test',payment:false,date:Date.now()},
    {userId:'qa',items:[],amount:100,address:{city:'QA'},paymentMethod:'test',payment:true,date:Date.now()-40*86400000}
  ]);
  temp = mkdtempSync(join(tmpdir(), 'rimberio-test-'));
  const app = express();
  app.use(express.json());
  // Multer uses a relative upload directory; isolate it from the working project.
  process.chdir(temp);
  app.use('/api/products', require('../../backend/routes/productRoutes'));
  app.use('/api/user', require('../../backend/routes/userRoutes'));
  app.use('/api/admin', require('../../backend/routes/adminRoutes'));
  app.use('/api/ai', require('../../backend/routes/aiRoutes'));
  server = await new Promise(resolve => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
  base = 'http://127.0.0.1:' + server.address().port;
});
after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
  if (mongoose.connection.readyState === 1 && mongoose.connection.name === dbName) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  process.chdir(initialCwd);
  if (temp) rmSync(temp, {recursive:true,force:true});
  global.fetch = originalFetch;
  cloudinary.uploader.upload = originalUpload;
  for (const key of Object.keys(process.env)) if (!(key in env)) delete process.env[key];
  Object.assign(process.env, env);
});
async function call(path, {method='GET', body, token} = {}) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body !== undefined && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
  const res = await fetch(base+path, {method,headers,body:body instanceof FormData ? body : body===undefined ? undefined : JSON.stringify(body)});
  return {status:res.status, body:await res.json(), cookie:res.headers.get('set-cookie')};
}
const post = (path,body,token) => call(path,{method:'POST',body,token});
test('API-01 seeded catalog and product detail', async () => {
  const result = await call('/api/products/list');
  assert.equal(result.body.products.length,2);
  assert.equal((await post('/api/products/single',{productId})).body.product.name,'QA Cotton Top');
  assert.equal((await post('/api/products/single',{productId:'invalid'})).body.success,false);
});
test('AUTH-01 admin invalid credentials and successful login', async () => {
  assert.equal((await post('/api/admin/login',{email:adminEmail,password:'wrong'})).status,401);
  const result = await post('/api/admin/login',{email:adminEmail,password});
  assert.equal(result.status,200);
  adminToken = result.body.token;
  assert.equal(jwt.verify(adminToken,process.env.JWT_SECRET).role,'admin');
});
test('AUTH-02 registration validation, verification and customer login', async () => {
  assert.equal((await post('/api/user/signup',{email})).status,400);
  const result = await post('/api/user/signup',{name:'QA Customer',email,password});
  assert.equal(result.status,201);
  assert.equal(result.body.user.password,undefined);
  const stored = await User.findOne({email});
  assert.notEqual(stored.password,password);
  assert.equal(await bcrypt.compare(password,stored.password),true);
  assert.equal((await post('/api/user/signup',{name:'QA',email,password})).status,401);
  assert.equal((await post('/api/user/login',{email,password})).status,401);
  assert.equal((await post('/api/user/verify-email',{code:'invalid'})).status,404);
  assert.equal((await post('/api/user/verify-email',{code:stored.verificationToken})).status,200);
  assert.deepEqual(mockMail.map(m=>m[0]),['verify','welcome']);
  assert.equal((await post('/api/user/login',{email,password:'wrong'})).status,401);
  const login = await post('/api/user/login',{email,password});
  assert.equal(login.status,200);
  assert.match(login.cookie,/HttpOnly/i);
  userToken = login.body.token;
  assert.equal((await call('/api/user/check-auth',{token:userToken})).body.user.email,email);
  assert.equal((await call('/api/user/check-auth')).status,401);
  assert.equal((await call('/api/user/check-auth',{token:'invalid'})).status,403);
});
test('AUTH-03 password reset, expiry, one-time use and logout', async () => {
  assert.equal((await post('/api/user/forgot-password',{email})).status,200);
  const u = await User.findOne({email});
  const reset = u.resetPasswordToken;
  assert.match(mockMail.at(-1)[2],new RegExp(reset));
  assert.equal((await call('/api/user/reset-password/'+reset)).status,200);
  assert.equal((await post('/api/user/reset-password/'+reset,{password:'new-test-password'})).status,200);
  assert.equal((await post('/api/user/reset-password/'+reset,{password:'another'})).status,404);
  assert.equal((await post('/api/user/login',{email,password})).status,401);
  assert.equal((await post('/api/user/login',{email,password:'new-test-password'})).status,200);
  await User.updateOne({email},{resetPasswordToken:'expired',resetPasswordExpiresAt:new Date(0)});
  assert.equal((await call('/api/user/reset-password/expired')).status,404);
  assert.equal((await post('/api/user/logout',{})).status,200);
});
test('SEC-01 protected APIs reject missing, malformed and customer tokens', async () => {
  for (const token of [undefined,'invalid',userToken,jwt.sign({role:'admin',email:adminEmail},process.env.JWT_SECRET,{expiresIn:-1})]) {
    for (const path of ['/api/products/add','/api/products/remove','/api/ai/business','/api/ai/product-draft']) {
      assert.equal((await post(path,{},token)).status,401,path);
    }
    assert.equal((await call('/api/admin/messages',{token})).status,401);
  }
});
test('CAT-01 upload with mocked image provider, persist and remove', async () => {
  const form = new FormData();
  for (const [key,value] of Object.entries(product({name:'QA Upload'}))) {
    if (key==='images') continue;
    form.set(key,typeof value==='object'?JSON.stringify(value):String(value));
  }
  form.set('image1',new Blob(['fixture'],{type:'image/png'}),'fixture.png');
  const result = await post('/api/products/add',form,adminToken);
  assert.equal(result.body.success,true,JSON.stringify(result.body));
  const saved = await Product.findOne({name:'QA Upload'});
  assert.equal(saved.sizes.get('M'),3);
  assert.equal(saved.images[0],'https://example.invalid/qa-image.png');
  assert.equal((await post('/api/products/remove',{id:String(saved._id)},adminToken)).body.success,true);
  assert.equal(await Product.findById(saved._id),null);
});
test('MSG-01 feedback validation, list, reply and seen', async () => {
  assert.equal((await post('/api/admin/send-message',{name:'QA'})).status,400);
  assert.equal((await post('/api/admin/send-message',{name:'QA',content:'QA feedback'})).status,201);
  const messages = await call('/api/admin/messages',{token:adminToken});
  const id = messages.body.messages[0]._id;
  assert.equal((await post('/api/admin/messages/'+id+'/reply',{reply:'QA reply'},adminToken)).body.success,true);
  assert.equal((await call('/api/admin/messages/'+id+'/seen',{method:'PATCH',token:adminToken})).body.success,true);
  const stored = await Message.findById(id);
  assert.equal(stored.replied,true);
  assert.equal(stored.isSeen,true);
  assert.equal(stored.reply,'QA reply');
});
test('AI-01 real MongoDB filter, sales and stock calculations', async () => {
  const h = makeHandlers(Product,Order);
  assert.equal((await h.search_products({category:'women',size:'M',maxPrice:30})).products[0].id,productId);
  assert.deepEqual((await h.search_products({size:'S'})).products,[]);
  const sales = await h.sales_summary({days:7});
  assert.deepEqual([sales.orders,sales.paidOrders,sales.paidAmount,sales.averagePaidOrder],[3,2,60,30]);
  const stock = await h.inventory_summary({threshold:5});
  assert.deepEqual([stock.productCount,stock.totalUnits,stock.lowStockCount],[2,11,1]);
});
test('AI-02 disabled and missing credentials, then mocked tool calls', async () => {
  const messages=[{role:'user',content:'QA query'}];
  assert.equal((await post('/api/ai/shop',{messages})).status,503);
  assert.equal((await post('/api/ai/business',{messages},adminToken)).status,503);
  process.env.AI_SHOP_ENABLED='true';
  process.env.OPENAI_API_KEY='test-provider-stub';
  aiMode='shop';
  const shop=await post('/api/ai/shop',{messages});
  assert.equal(shop.body.success,true);
  assert.equal(shop.body.products[0].id,productId);
  aiMode='sales';
  assert.deepEqual((await post('/api/ai/business',{messages},adminToken)).body.trace,['sales_summary']);
  aiMode='stock';
  assert.deepEqual((await post('/api/ai/business',{messages},adminToken)).body.trace,['inventory_summary']);
});
test('AI-03 draft validation, provider errors and rate limiting', async () => {
  const body={name:'Top',category:'women',subcategory:'tops',color:'White',facts:'Cotton'};
  assert.equal((await post('/api/ai/product-draft',{...body,facts:''},adminToken)).status,400);
  aiMode='draft';
  assert.deepEqual((await post('/api/ai/product-draft',body,adminToken)).body.draft,sample);
  aiMode='invalid-draft';
  assert.equal((await post('/api/ai/product-draft',body,adminToken)).status,502);
  aiMode='provider-error';
  const messages=[{role:'user',content:'QA query'}];
  assert.equal((await post('/api/ai/shop',{messages})).status,502);
  for(let i=0;i<3;i++) await post('/api/ai/shop',{messages});
  assert.equal((await post('/api/ai/shop',{messages})).status,429);
});
