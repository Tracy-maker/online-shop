const { schemaTool, AgentError } = require('./agent');
const categories = ['women', 'men', 'kids'];
const subcategories = ['dress', 'tops', 'shirts', 'pants', 'accessories'];
const usages = ['work', 'casual', 'sports', 'formal'];
const colors = ['Black','White','Purple','Pink','Burgundy','Red','Blue','Orange','Beige','Green','Brown','Yellow','Grey','Multicolor','Brown Gray'];
const nullableEnum = values => ({ type: ['string','null'], enum: [...values, null] });
const search = schemaTool('search_products', 'Search real public catalog. Provide null for unspecified filters. Returns up to 8 matching products and recorded available sizes. A size filter returns only positive stock.', {
  category: nullableEnum(categories), subcategory: nullableEnum(subcategories), usage: nullableEnum(usages), color: nullableEnum(colors),
  maxPrice: { type: ['number','null'] }, size: { type: ['string','null'] }, keyword: { type: ['string','null'] },
});
const sales = schemaTool('sales_summary', 'Read paid order totals for the last N rolling days. No personal data. Amount includes whatever is recorded in order amount; currency is not stored.', { days: { type: 'integer' } });
const compareSales = schemaTool('compare_sales_periods', 'Compare recorded paid order amounts and counts across two equal consecutive rolling periods. Does not measure profit, conversion or refunds.', { days: { type: 'integer' } });
const stock = schemaTool('inventory_summary', 'Read inventory totals and up to 15 products with stock at or below threshold. Uses recorded quantities across all sizes.', { threshold: { type: 'integer' } });
function integer(value, min, max) { if (!Number.isInteger(value) || value < min || value > max) throw new AgentError(`Expected integer ${min}–${max}.`, 400); return value; }
function buildFilter(args) {
  const filter = {};
  for (const [key, values] of Object.entries({ category: categories, subcategory: subcategories, usage: usages, color: colors })) {
    if (args[key] != null) { if (!values.includes(args[key])) throw new AgentError(`Invalid ${key}.`, 400); filter[key] = args[key]; }
  }
  if (args.maxPrice != null) { if (typeof args.maxPrice !== 'number' || !Number.isFinite(args.maxPrice) || args.maxPrice < 0 || args.maxPrice > 1e7) throw new AgentError('Invalid price.', 400); filter.price = { $lte: args.maxPrice }; }
  if (args.size != null) { if (typeof args.size !== 'string' || !/^[a-zA-Z0-9 -]{1,15}$/.test(args.size)) throw new AgentError('Invalid size.', 400); filter[`sizes.${args.size.toUpperCase()}`] = { $gt: 0 }; }
  if (args.keyword != null) {
    if (typeof args.keyword !== 'string' || args.keyword.length > 80) throw new AgentError('Invalid keyword.', 400);
    if (args.keyword.trim()) { const literal = args.keyword.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); filter.$or = [{ name: { $regex: literal, $options: 'i' } }, { description: { $regex: literal, $options: 'i' } }]; }
  }
  return filter;
}
function productCard(p) {
  const sizes = p.sizes instanceof Map ? Object.fromEntries(p.sizes) : (p.sizes || {});
  return { id: String(p._id), name: p.name, description: String(p.description || '').slice(0, 350), category: p.category, subcategory: p.subcategory, color: p.color, usage: p.usage, price: p.price, availableSizes: Object.keys(sizes).filter(s => Number(sizes[s]) > 0), image: p.images?.[0] || '' };
}
function makeHandlers(Product, Order) {
  return {
    search_products: async args => {
      const rows = await Product.find(buildFilter(args)).select('name description category subcategory color usage price sizes images').sort({ price: 1, _id: 1 }).limit(8).lean().maxTimeMS(5000);
      return { products: rows.map(productCard), note: 'Stock is recorded stock, not a reservation. Price currency is not stored.' };
    },
    sales_summary: async args => {
      const days = integer(args.days, 1, 365), end = Date.now(), start = end - days * 86400000;
      const [data] = await Order.aggregate([{ $match: { date: { $gte: start, $lte: end } } }, { $group: { _id: null, orders: { $sum: 1 }, paidOrders: { $sum: { $cond: [{ $eq: ['$payment', true] }, 1, 0] } }, paidAmount: { $sum: { $cond: [{ $eq: ['$payment', true] }, '$amount', 0] } } } }]).option({ maxTimeMS: 5000 });
      const paidOrders = data?.paidOrders || 0, paidAmount = data?.paidAmount || 0;
      return { from: new Date(start).toISOString(), to: new Date(end).toISOString(), orders: data?.orders || 0, paidOrders, paidAmount, averagePaidOrder: paidOrders ? Math.round(paidAmount / paidOrders * 100) / 100 : null, note: 'Paid flag and recorded order amount only; refunds, delivery charges, taxes and currency cannot be separately verified. No conversion rate or traffic data.' };
    },
    compare_sales_periods: async args => {
      const days=integer(args.days,1,180),end=Date.now(),mid=end-days*86400000,start=mid-days*86400000;
      const rows=await Order.aggregate([
        {$match:{date:{$gte:start,$lt:end},payment:true}},
        {$group:{_id:{$cond:[{$gte:['$date',mid]},'current','previous']},paidOrders:{$sum:1},paidAmount:{$sum:'$amount'}}}
      ]).option({maxTimeMS:5000});
      const period=(key,from,to)=>{const row=rows.find(r=>r._id===key);return {from:new Date(from).toISOString(),toExclusive:new Date(to).toISOString(),paidOrders:row?.paidOrders||0,paidAmount:row?.paidAmount||0};};
      const current=period('current',mid,end),previous=period('previous',start,mid);
      return {days,current,previous,changePercent:previous.paidAmount>0?Math.round((current.paidAmount-previous.paidAmount)/previous.paidAmount*10000)/100:null,note:'Recorded paid order amounts only; currency, refunds, taxes, costs and traffic are not verified. Percentage is unavailable when the previous amount is zero.'};
    },
    inventory_summary: async args => {
      const threshold = integer(args.threshold, 0, 10000);
      const [result] = await Product.aggregate([{ $project: { name: 1, price: 1, totalStock: { $sum: { $map: { input: { $objectToArray: { $ifNull: ['$sizes', {}] } }, as: 'size', in: '$$size.v' } } } } }, { $facet: { totals: [{ $group: { _id: null, productCount: { $sum: 1 }, totalUnits: { $sum: '$totalStock' }, lowStockCount: { $sum: { $cond: [{ $lte: ['$totalStock', threshold] }, 1, 0] } } } }], lowStock: [{ $match: { totalStock: { $lte: threshold } } }, { $sort: { totalStock: 1, _id: 1 } }, { $limit: 15 }] } }]).option({ maxTimeMS: 5000 });
      return { threshold, productCount: result?.totals?.[0]?.productCount || 0, totalUnits: result?.totals?.[0]?.totalUnits || 0, lowStockCount: result?.totals?.[0]?.lowStockCount || 0, lowStock: result?.lowStock || [], note: 'Zero or missing quantities may be incomplete records, not confirmed physical stock. No forecast or automatic purchase.' };
    },
  };
}
module.exports = { search, sales, compareSales, stock, buildFilter, productCard, makeHandlers };
