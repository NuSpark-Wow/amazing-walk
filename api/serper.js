// An Amazing Walk — backup photo search (Serper / Google Images)
// Needs the environment variable SERPER_API_KEY in Vercel.
module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const q = (req.query && req.query.q ? String(req.query.q) : '').slice(0, 120);
  if (!q) return res.status(400).json({ error: 'Missing search words' });
  if (!process.env.SERPER_API_KEY) return res.status(500).json({ error: 'No Serper key set' });

  try {
    const r = await fetch('https://google.serper.dev/images', {
      method: 'POST',
      headers: { 'X-API-KEY': process.env.SERPER_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ q, num: 6, safe: 'active' })
    });
    const data = await r.json();
    const img = (data.images || []).find(i => i.imageUrl && /^https:/.test(i.imageUrl));
    if (!img) return res.status(404).json({ error: 'No photo found' });
    res.setHeader('Cache-Control', 's-maxage=604800');
    return res.status(200).json({ url: img.imageUrl, source: img.domain || 'Google Images' });
  } catch (e) {
    return res.status(500).json({ error: 'Photo search failed' });
  }
};
