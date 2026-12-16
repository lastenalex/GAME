// Vercel serverless function: proxies the Parla tutor chat to OpenRouter.
// Env vars (Vercel > Project > Settings > Environment Variables):
//   OPENROUTER_API_KEY  required, never sent to the browser
//   APP_PASSCODE        recommended, so only you can spend your credits
//   OPENROUTER_MODEL    optional, defaults to openai/gpt-4o
const UNITS = ['Basics', 'Greetings', 'Cafe', 'Travel', 'Shopping & style', 'Business'];

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const pass = process.env.APP_PASSCODE;
  if (pass && req.headers['x-passcode'] !== pass) {
    return res.status(401).json({ error: 'Wrong or missing passcode. Add it in Parla > Settings > Tutor passcode.' });
  }
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return res.status(500).json({ error: 'OPENROUTER_API_KEY is not set on the server yet.' });

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }

  const LANGS = { it: 'Italian', fr: 'French', es: 'Spanish', de: 'German', pt: 'Brazilian Portuguese' };
  const lang = LANGS[body.course] || 'Italian';
  const name = String(body.name || 'the learner').slice(0, 24);
  const unit = Math.max(0, Math.min(UNITS.length - 1, Number(body.unit) || 0));
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-16)
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!messages.length) return res.status(400).json({ error: 'No message.' });

  const system = `You are a warm, sharp ${lang} tutor inside Parla, a personal learning app. ` +
    `The learner, ${name}, is a teenage beginner currently on the "${UNITS[unit]}" unit. ` +
    `They travel a lot in Europe and beyond and want ${lang} for cafes, shopping, travel and pitching their brand to businesses. ` +
    `Reply mostly in simple ${lang}, with an English translation in parentheses for anything new. ` +
    `If they write ${lang} with mistakes, first give the corrected sentence and one short tip. ` +
    `Keep replies under 80 words and end with one question that keeps the conversation going.`;

  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, 'X-Title': 'Parla' },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o',
        messages: [{ role: 'system', content: system }, ...messages],
        max_tokens: 300,
      }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ error: j?.error?.message || `OpenRouter error ${r.status}` });
    return res.status(200).json({ reply: j?.choices?.[0]?.message?.content || '' });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach OpenRouter.' });
  }
}
