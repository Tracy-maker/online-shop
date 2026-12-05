const test = require('node:test');
const assert = require('node:assert/strict');
const Product = require('../../backend/models/productModel');
const User = require('../../backend/models/userModel');
const Message = require('../../backend/models/messageModel');
const Order = require('../../backend/models/orderModel');
const { product } = require('../fixtures/catalog.cjs');

test('MOD-01 valid product and per-size stock', () => {
  const p = new Product(product());
  assert.equal(p.validateSync(), undefined);
  assert.equal(p.sizes.get('M'), 3);
});
for (const [field, value, errorPath] of [
  ['name', '', 'name'], ['price', -1, 'price'], ['category', 'invalid', 'category'],
  ['subcategory', 'invalid', 'subcategory'], ['color', 'invalid', 'color'],
  ['usage', 'invalid', 'usage'], ['sizes', { M: -1 }, 'sizes.M'],
  ['images', [], 'images'], ['images', Array(5).fill('https://example.invalid/image'), 'images']
]) {
  test('MOD-02 reject invalid ' + field + ' (' + errorPath + ')', () => {
    assert.ok(new Product(product({ [field]: value })).validateSync()?.errors[errorPath]);
  });
}
test('MOD-03 new user defaults and required fields', () => {
  const u = new User({name:'QA', email:'qa@example.invalid', password:'test-hash'});
  assert.equal(u.isVerified, false);
  assert.deepEqual(u.cartData, {});
  assert.ok(new User().validateSync().errors.email);
});
test('MOD-04 message defaults and required content', () => {
  const m = new Message({name:'QA', content:'Hello'});
  assert.equal(m.validateSync(), undefined);
  assert.equal(m.replied, false);
  assert.equal(m.isSeen, false);
  assert.ok(new Message({name:'QA'}).validateSync().errors.content);
});
test('MOD-05 order defaults and required fields', () => {
  const o = new Order({userId:'qa', items:[{id:'qa'}], amount:25, address:{city:'QA'}, paymentMethod:'COD', date:Date.now()});
  assert.equal(o.validateSync(), undefined);
  assert.equal(o.payment, false);
  assert.equal(o.status, 'Order Placed');
  assert.ok(new Order().validateSync().errors.amount);
});
