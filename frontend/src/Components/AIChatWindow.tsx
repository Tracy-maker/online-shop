import { useState } from 'react';
import { AiOutlineMessage } from 'react-icons/ai';
import { Link } from 'react-router-dom';

type ProductCard = { id: string; name: string; price: number; image: string; availableSizes: string[] };
type Message = { role: 'user' | 'assistant'; content: string; products?: ProductCard[] };

export default function AIChatWindow() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function send(text: string) {
    if (busy || !text.trim()) return;
    setBusy(true); setError(''); setInput('');
    const user: Message = { role: 'user', content: text.trim() };
    const next = [...messages, user];
    setMessages(next);
    try {
      const response = await fetch('/api/ai/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-11).map(m => ({ role: m.role, content: m.content.slice(0, 2000) })) }) });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'AI request failed.');
      setMessages([...next, { role: 'assistant', content: data.answer, products: data.products }]);
    } catch (err) { setError(err instanceof Error ? err.message : 'AI unavailable.'); setMessages(messages); setInput(text); }
    finally { setBusy(false); }
  }
  return <div className="fixed bottom-5 right-5 z-50">
    {!open ? <button aria-label="Open AI shopping assistant" onClick={() => setOpen(true)} className="bg-gray-800 text-white p-4 rounded-full shadow-lg hover:bg-gray-900"><AiOutlineMessage size={24}/></button> :
    <section aria-label="AI shopping assistant" className="rb-surface w-[360px] max-w-[calc(100vw-2.5rem)] max-h-[calc(100dvh-3rem)] overflow-y-auto p-4 shadow-xl">
      <header className="rb-ai-panel flex justify-between items-center p-3"><div><p className="rb-ai-label">Rimberio Intelligence</p><h2 className="text-xl font-semibold">Rimberio AI Stylist</h2><p className="text-xs text-gray-500">AI recommendations from our catalog</p></div><button aria-label="Close" onClick={() => setOpen(false)}>✕</button></header>
      <div className="h-72 max-h-[45dvh] overflow-y-auto space-y-3 py-3" aria-live="polite">
        <p className="text-sm text-gray-600">Tell me your budget, preferred color, size or occasion. Please do not enter personal or payment information.</p>
        {messages.length === 0 && ['Find casual women’s tops under $50', 'Show me kids’ clothing in size M'].map(t => <button key={t} onClick={() => send(t)} disabled={busy} className="rb-button-secondary block text-left text-sm">{t}</button>)}
        {messages.map((m,i) => <div key={i} className={m.role === 'user' ? 'ml-6 rb-chat-user p-3' : 'mr-4 rb-chat-assistant p-3'}><p className="text-sm whitespace-pre-wrap break-words">{m.content}</p>{m.products?.length ? <div className="mt-2 space-y-2">{m.products.map(p => <Link key={p.id} to={`/product/${p.id}`} onClick={() => {setOpen(false); window.scrollTo(0,0);}} className="flex items-center gap-2 bg-white p-2 rounded border text-gray-800">{p.image && <img src={p.image} alt="" className="w-12 h-14 object-cover"/>}<div className="text-xs"><strong>{p.name}</strong><p>${Number(p.price).toFixed(2)}</p><p>Recorded stock: {p.availableSizes.join(', ') || 'No positive quantity'}</p></div></Link>)}</div> : null}</div>)}
        {busy && <p className="text-sm text-gray-500">Checking your request…</p>}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      </div>
      <form onSubmit={e => { e.preventDefault(); void send(input); }} className="flex gap-2"><input aria-label="Message" maxLength={2000} value={input} onChange={e => setInput(e.target.value)} disabled={busy} placeholder="Ask about products…" className="rb-field min-w-0 flex-1 text-sm"/><button type="submit" disabled={busy || !input.trim()} className="rb-button !px-3">Send</button></form>
      <button disabled={busy} onClick={() => {setMessages([]); setError(''); setInput('');}} className="text-xs text-gray-500 mt-2 underline">Clear chat</button>
    </section>}
  </div>;
}
