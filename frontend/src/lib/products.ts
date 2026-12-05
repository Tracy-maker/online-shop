export async function loadProducts() {
  const response = await fetch('/api/products/list');
  const data = await response.json();
  if (!response.ok || !data.success || !Array.isArray(data.products)) throw new Error(data.message || 'Cannot load products');
  return data.products.map((p: any) => ({ ...p, id: p._id, image: p.images?.[0] || '', subCategory: p.subcategory, size: Object.keys(p.sizes || {}).join(',') }));
}
