const { chromium } = require('playwright');
const { product } = require('../fixtures/catalog.cjs');
const id = '507f1f77bcf86cd799439011';
const catalog = [
  {...product(), _id:id},
  {...product({name:'QA Mens Shirt',category:'men',subcategory:'shirts',price:40,sizes:{M:8}}),_id:'507f1f77bcf86cd799439012'},
  {...product({name:'QA Kids Top',category:'kids',price:15,sizes:{M:2}}),_id:'507f1f77bcf86cd799439013'}
];
const storefront = process.env.TEST_STOREFRONT_URL || 'http://127.0.0.1:5173';
const admin = process.env.TEST_ADMIN_URL || 'http://127.0.0.1:5174';
async function withPage(fn, viewport = {width:1280,height:900}) {
  for (const url of [storefront,admin]) {
    const parsed = new URL(url);
    if (!['127.0.0.1','localhost'].includes(parsed.hostname)) throw Error('Browser tests must target local test servers.');
  }
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage({viewport});
    page.setDefaultTimeout(12000);
    // Prevent live third-party calls: the browser tests use deterministic API responses.
    await page.route('https://**/*', route => route.abort());
    const errors=[];
    page.on('pageerror', error => errors.push(error.message));
    await fn(page,errors);
  } finally { await browser.close(); }
}
async function mockApi(page, handler = () => undefined) {
  await page.route('**/api/**',async route => {
    const req=route.request(), path=new URL(req.url()).pathname;
    const custom=await handler(path,req);
    if (custom) return route.fulfill(custom);
    if (path==='/api/products/list') return route.fulfill({json:{success:true,products:catalog}});
    return route.fulfill({status:404,json:{success:false,message:'Test fixture endpoint not configured'}});
  });
}
module.exports = {withPage,mockApi,catalog,id,storefront,admin};
