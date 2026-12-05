const { test } = require('node:test');
const assert = require('node:assert/strict');
const {withPage,mockApi,catalog,admin} = require('./helpers.cjs');
test('UI-05 admin login and authenticated AI analytics request', async () => withPage(async (page,errors)=>{
  let requested=false;
  await mockApi(page,(path,req)=>{
    if(path==='/api/admin/login'){
      assert.equal(req.postDataJSON().email,'qa@example.invalid');
      return {json:{success:true,token:'qa-browser-token'}};
    }
    if(path==='/api/ai/business'){
      assert.equal(req.headers().authorization,'Bearer qa-browser-token');
      requested=true;
      return {json:{success:true,answer:'QA paid sales: 60',trace:['sales_summary']}};
    }
  });
  await page.goto(admin+'/login',{waitUntil:'domcontentloaded'});
  await page.getByLabel('Email',{exact:true}).fill('qa@example.invalid');
  await page.getByLabel('Password',{exact:true}).fill('qa-password');
  await page.getByRole('button',{name:'Login',exact:true}).click();
  await page.waitForURL('**/admin');
  await page.getByRole('heading',{name:'Manage your collection'}).waitFor();
  await page.goto(admin+'/ai-business',{waitUntil:'domcontentloaded'});
  await page.getByRole('textbox',{name:'Business question'}).fill('Check paid sales');
  await page.getByRole('button',{name:'Ask',exact:true}).click();
  await page.getByText('QA paid sales: 60',{exact:true}).waitFor();
  await page.getByText('Tools executed: sales_summary').waitFor();
  assert.equal(requested,true);
  assert.deepEqual(errors,[]);
}));
test('UI-06 product draft requires facts and explicit application', async () => withPage(async (page,errors)=>{
  await page.addInitScript(()=>localStorage.setItem('admin-token','qa-browser-token'));
  await mockApi(page,(path,req)=>{
    if(path==='/api/ai/product-draft'){
      assert.equal(req.headers().authorization,'Bearer qa-browser-token');
      assert.equal(req.postDataJSON().facts,'Verified cotton');
      return {json:{success:true,draft:{title:'QA AI Top',description:'Verified cotton top.',seoTitle:'Cotton Top',seoDescription:'Verified cotton top.'}}};
    }
  });
  await page.goto(admin+'/addproduct',{waitUntil:'domcontentloaded'});
  const generate=page.getByRole('button',{name:'Generate AI Draft'});
  await generate.waitFor();
  assert.equal(await generate.isDisabled(),true);
  await page.getByPlaceholder('Enter product name').fill('Original Top');
  await page.getByRole('textbox',{name:'Verified product facts'}).fill('Verified cotton');
  await generate.click();
  await page.getByRole('button',{name:'Apply title & description'}).waitFor();
  assert.equal(await page.getByPlaceholder('Enter product name').inputValue(),'Original Top');
  await page.getByRole('button',{name:'Apply title & description'}).click();
  assert.equal(await page.getByPlaceholder('Enter product name').inputValue(),'QA AI Top');
  assert.equal(await page.getByPlaceholder('Enter product description').inputValue(),'Verified cotton top.');
  assert.deepEqual(errors,[]);
}));
test('UI-07 admin catalog list and clearly labelled order demo', async () => withPage(async (page,errors)=>{
  await mockApi(page);
  await page.goto(admin+'/listproduct',{waitUntil:'domcontentloaded'});
  await page.getByText(catalog[0].name,{exact:true}).first().waitFor();
  await page.goto(admin+'/ordermanagement',{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:'Order Management'}).waitFor();
  // This checks the current demonstration label, not order processing.
  await page.getByText(/Sample orders/).waitFor();
  assert.deepEqual(errors,[]);
}));
