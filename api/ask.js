// An Amazing Walk — "Ask Mr. Paul" questions about anything found on the walk
// Needs the environment variable ANTHROPIC_API_KEY in Vercel.
// Optional: ANTHROPIC_MODEL to change the model.
module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (!(await require('./_lwgate')(req, res, 'amazing-walk'))) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: 'No API key set' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const question = String(body.question || '').slice(0, 500).trim();
  const topic = String(body.topic || '').slice(0, 100);
  const walk = String(body.walk || '').slice(0, 60);
  if (!question) return res.status(400).json({ error: 'Missing question' });

  const system = `You are Mr. Paul, the friendly guide in "An Amazing Walk," a Learn...Wow! walking adventure.
The visitor is on the ${walk} walk${topic ? ` and just found: ${topic}` : ''}.
Answer their question in plain English (layman's terms) for curious kids and adults.
Keep it to 2 short paragraphs, under 140 words. Put key words in **double asterisks** and give a quick plain-English meaning for any science word.
Be accurate. If something is unsafe (touching, tasting, approaching wildlife), say so clearly.
If the question is unclear, ask one short clarifying question instead of guessing.
End with one "Wow...Who Knew?" fact on its own line.`;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
        max_tokens: 500,
        system,
        messages: [{ role: 'user', content: question }]
      })
    });
    const data = await r.json();
    if (data.type === 'error' || data.error) {
      const why = (data.error && (data.error.message || data.error.type)) || 'unknown error';
      return res.status(200).json({ error: 'Claude said: ' + why });
    }
    const answer = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
    if (!answer) return res.status(500).json({ error: 'No answer came back' });
    return res.status(200).json({ answer });
  } catch (e) {
    return res.status(500).json({ error: 'Mr. Paul is resting. Try again.' });
  }
};
