import { useState } from 'react';
import { Link } from 'react-router-dom';
import { requestAI } from '../lib/ai';
type Message = { role: 'user' | 'assistant'; content: string; trace?: string[] };
export default function AIBusiness() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function send(text: string) {
    if (busy || !text.trim()) return;
    const next: Message[] = [...messages, { role: 'user', content: text.trim() }];
    setMessages(next); setInput(''); setError(''); setBusy(true);
    try {
      const data = await requestAI('business', { messages: next.slice(-11).map(m => ({ role: m.role, content: m.content.slice(0, 2000) })) });
      setMessages([...next, { role: 'assistant', content: data.answer, trace: data.trace }]);
    } catch (err) { setMessages(messages); setInput(text); setError(err instanceof Error ? err.message : 'AI request failed.'); }
    finally { setBusy(false); }
  }
  return <section className="rb-page rb-page-ai">
    <Link to="/admin" className="rb-button-secondary mb-6">Back to Dashboard</Link><div className="rb-ai-panel p-5 sm:p-8"><p className="rb-ai-label">Rimberio Intelligence</p><h1 className="rb-title mt-3">AI Business Analyst</h1>
    <p className="text-gray-600 my-3">Ask about actual paid orders and recorded inventory. Read-only. No changes are made to products, prices or orders. No customer personal data is included in the tools.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-4">{['Summarise paid orders over the last 7 days.','Which products have recorded stock of 5 units or less?','Compare paid sales in the last 7 and 30 days.','How did sales perform in the last 30 days, and which products are low in stock?'].map(t => <button key={t} disabled={busy} onClick={() => send(t)} className="rb-button-secondary text-left justify-start disabled:opacity-50">{t}</button>)}</div>
    <div className="rb-surface space-y-3 min-h-40 max-h-[60vh] overflow-y-auto p-4" aria-live="polite">{messages.map((m,i) => <article key={i} className={`rounded p-3 ${m.role === 'user' ? 'rb-chat-user ml-4 sm:ml-8' : 'rb-chat-assistant mr-4 sm:mr-8'}`}><p className="text-xs font-semibold mb-1">{m.role === 'user' ? 'You' : 'AI Analyst'}</p><p className="whitespace-pre-wrap break-words">{m.content}</p>{m.trace?.length ? <p className="mt-2 text-xs text-gray-500">Tools executed: {m.trace.join(', ')}</p> : null}</article>)}{busy && <p className="text-gray-500">Analysing your request…</p>}{error && <p role="alert" className="text-red-700">{error} <Link to="/login" className="underline">Admin login</Link></p>}</div>
    <form onSubmit={e => {e.preventDefault(); void send(input);}} className="flex gap-2 mt-4"><input aria-label="Business question" maxLength={2000} value={input} onChange={e => setInput(e.target.value)} disabled={busy} className="rb-field min-w-0 flex-1" placeholder="Ask a business question…"/><button disabled={busy || !input.trim()} className="rb-button">Ask</button></form>
    <button disabled={busy} onClick={() => {setMessages([]); setInput(''); setError('');}} className="underline text-sm mt-3">Clear chat</button>
    <p className="text-xs text-gray-500 mt-4">Sales are based on stored payment flags and order amounts. If the checkout has not recorded paid orders, this report cannot show actual revenue. AI responses can be wrong; verify against your records.</p>
  </div></section>;
}
