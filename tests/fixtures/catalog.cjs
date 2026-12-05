const image = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const product = (overrides = {}) => ({
  name: 'QA Cotton Top', description: 'Verified cotton test product',
  category: 'women', subcategory: 'tops', price: 25, color: 'White',
  usage: 'casual', sizes: { S: 0, M: 3 }, images: [image], ...overrides
});
module.exports = { product, image };
