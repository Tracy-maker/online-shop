export async function requestAI(path: 'business' | 'product-draft', body: object) {
  const token = localStorage.getItem('admin-token');
  if (!token) throw new Error('Please log in as an administrator first.');
  const response = await fetch(`/api/ai/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  const data = await response.json();
  if (!response.ok || !data.success) throw new Error(data.message || 'AI request failed.');
  return data;
}
