// Framework-independent bounded tool-calling loop. Node.js 20+; no SDK required.
const DEFAULT_MODEL = 'gpt-6.1-terra';
class AgentError extends Error {
  constructor(message, status = 502) { super(message); this.status = status; }
}
function schemaTool(name, description, properties) {
  return { type: 'function', function: { name, description, strict: true, parameters: {
    type: 'object', properties, required: Object.keys(properties), additionalProperties: false,
  } } };
}
function validateMessages(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > 12) throw new AgentError('Send 1–12 chat messages.', 400);
  return input.map((m, i) => {
    if (!m || m.role !== (i % 2 === 0 ? 'user' : 'assistant') || typeof m.content !== 'string' || !m.content.trim() || m.content.length > 2000) throw new AgentError('Invalid chat message.', 400);
    return { role: m.role, content: m.content.trim() };
  }).map((m, i, a) => { if (i === a.length - 1 && m.role !== 'user') throw new AgentError('Last message must be from the user.', 400); return m; });
}
async function completion(messages, tools, signal) {
  if (!process.env.OPENAI_API_KEY) throw new AgentError('AI is not configured. Add OPENAI_API_KEY in backend/.env and restart.', 503);
  let response;
  try {
    response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST', signal, headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || DEFAULT_MODEL, messages, store: false, max_completion_tokens: 1800,
        ...(tools.length ? { tools, tool_choice: 'auto', parallel_tool_calls: false } : {}) }),
    });
  } catch { throw new AgentError('AI provider is unreachable or timed out. Try again.'); }
  if (!response.ok) throw new AgentError(`AI provider returned HTTP ${response.status}. Check your API key, model access, billing or quota.`);
  const data = await response.json();
  const message = data.choices?.[0]?.message;
  if (!message) throw new AgentError('No response from AI provider.');
  return message;
}
async function runAgent({ system, history, tools = [], handlers = {}, complete = completion }) {
  const messages = [{ role: 'system', content: system }, ...history];
  const trace = [];
  const products = new Map();
  const signal = AbortSignal.timeout(90000);
  for (let step = 0; step < 5; step++) {
    const message = await complete(messages, step === 4 ? [] : tools, signal);
    if (!message.tool_calls?.length) {
      if (typeof message.content !== 'string' || !message.content.trim()) throw new AgentError('AI did not produce a complete answer. Please retry.');
      return { answer: message.content.trim(), trace, products: [...products.values()].slice(0, 12) };
    }
    if (step === 4 || message.tool_calls.length > 4) throw new AgentError('Agent tool limit reached. Please narrow your question.');
    messages.push({ role: 'assistant', content: message.content || null, tool_calls: message.tool_calls });
    for (const call of message.tool_calls) {
      const name = call.function?.name;
      if (!Object.hasOwn(handlers, name)) throw new AgentError('Agent requested an unsupported tool.');
      let args;
      try { args = JSON.parse(call.function.arguments); } catch { throw new AgentError('Invalid tool arguments.'); }
      if (!args || typeof args !== 'object' || Array.isArray(args)) throw new AgentError('Invalid tool arguments.');
      const result = await handlers[name](args);
      trace.push(name);
      if (name === 'search_products') for (const p of result.products || []) products.set(p.id, p);
      messages.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  throw new AgentError('Agent could not finish.');
}
module.exports = { AgentError, DEFAULT_MODEL, schemaTool, validateMessages, completion, runAgent };
