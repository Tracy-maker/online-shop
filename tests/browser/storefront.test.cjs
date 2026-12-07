const { test } = require('node:test');
const assert = require('node:assert/strict');
const {withPage,mockApi,catalog,id,storefront} = require('./helpers.cjs');
test('UI-01 storefront routes and category-specific catalog', async () => withPage(async (page,errors) => {
  await mockApi(page);
  for (const category of ['women','men','kids']) {
    await page.goto(storefront+'/'+category,{waitUntil:'domcontentloaded'});
    const expected=catalog.find(p=>p.category===category);
    await page.getByText(expected.name,{exact:true}).first().waitFor();
    assert.equal(await page.getByText(catalog.find(p=>p.category!==category).name,{exact:true}).count(),0);
  }
  assert.deepEqual(errors,[]);
}));
test('UI-02 product detail, cart totals, persistence and removal', async () => withPage(async (page,errors) => {
  await mockApi(page);
  await page.goto(storefront+'/product/'+id,{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:catalog[0].name}).waitFor();
  await page.getByRole('button',{name:'ADD TO CART',exact:true}).first().click();
  await page.goto(storefront+'/cart',{waitUntil:'domcontentloaded'});
  await page.getByText('Total: $25.00',{exact:true}).waitFor();
  await page.getByRole('button',{name:'+',exact:true}).click();
  await page.getByText('Total: $50.00',{exact:true}).waitFor();
  await page.reload({waitUntil:'domcontentloaded'});
  await page.getByText('Total: $50.00',{exact:true}).waitFor();
  await page.getByRole('button',{name:'-',exact:true}).click();
  await page.getByRole('button',{name:'Remove',exact:true}).click();
  await page.getByText('Your cart is currently empty.').waitFor();
  assert.deepEqual(errors,[]);
}));
test('UI-03 shopping assistant request, result, clear and close', async () => withPage(async (page,errors) => {
  let called=false;
  await mockApi(page,(path,req)=>{
    if(path==='/api/ai/shop'){
      assert.equal(req.postDataJSON().messages.at(-1).content,'Find a cotton top');
      called=true;
      return {json:{success:true,answer:'QA recommendation',products:[{id,name:catalog[0].name,price:25,availableSizes:['M'],image:catalog[0].images[0]}],trace:['search_products']}};
    }
  });
  await page.goto(storefront+'/women',{waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'Open AI shopping assistant'}).click();
  await page.getByRole('textbox',{name:'Message'}).fill('Find a cotton top');
  await page.getByRole('button',{name:'Send',exact:true}).click();
  await page.getByText('QA recommendation',{exact:true}).waitFor();
  const panel=page.getByRole('region',{name:'AI shopping assistant'});
  assert.equal(await panel.getByRole('link',{name:/QA Cotton Top/}).getAttribute('href'),'/product/'+id);
  await panel.getByRole('button',{name:'Clear chat'}).click();
  assert.equal(await page.getByText('QA recommendation',{exact:true}).count(),0);
  await panel.getByRole('button',{name:'Close',exact:true}).click();
  assert.equal(called,true);
  assert.deepEqual(errors,[]);
},{width:390,height:844}));
test('UI-04 reset form rejects mismatched passwords', async () => withPage(async (page,errors)=>{
  await mockApi(page,path=>path==='/api/user/reset-password/qa-token'?{json:{email:'qa@example.invalid'}}:undefined);
  await page.goto(storefront+'/reset-password/qa-token',{waitUntil:'domcontentloaded'});
  await page.getByPlaceholder('New Password',{exact:true}).fill('password-one');
  await page.getByPlaceholder('Confirm New Password').fill('password-two');
  await page.getByRole('button',{name:'Reset Password',exact:true}).click();
  await page.getByText('Passwords do not match.').waitFor();
  assert.deepEqual(errors,[]);
}));
