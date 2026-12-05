const { test } = require('node:test');
const assert = require('node:assert/strict');
const {withPage,mockApi,catalog,id,storefront} = require('./helpers.cjs');
// These are desired release requirements, separate from the regression suite.
// They are expected to fail until the existing product and cart gaps are fixed.
test('REL-01 product detail uses the actual catalog description', async () => withPage(async page=>{
  await mockApi(page);
  await page.goto(storefront+'/product/'+id,{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:catalog[0].name}).waitFor();
  await page.getByText(catalog[0].description,{exact:true}).waitFor({timeout:3000});
}));
test('REL-02 a zero-stock size cannot be purchased', async () => withPage(async page=>{
  await mockApi(page);
  await page.goto(storefront+'/product/'+id,{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:catalog[0].name}).waitFor();
  const unavailable=page.getByRole('button',{name:'S',exact:true});
  await unavailable.waitFor({timeout:3000});
  assert.equal(await unavailable.isDisabled(),true);
}));
test('REL-03 removing a cart line removes all its units', async () => withPage(async page=>{
  await mockApi(page);
  await page.goto(storefront+'/product/'+id,{waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'ADD TO CART',exact:true}).first().click();
  await page.goto(storefront+'/cart',{waitUntil:'domcontentloaded'});
  await page.getByText('Total: $25.00',{exact:true}).waitFor();
  await page.getByRole('button',{name:'+',exact:true}).click();
  await page.getByText('Total: $50.00',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Remove',exact:true}).click();
  await page.getByText('Your cart is currently empty.').waitFor({timeout:3000});
}));
