// An Amazing Walk — backup photo search (now Brave image search; the file keeps its old name so nothing else changes)
// Needs BRAVE_API_KEY in Vercel. Brave's terms don't allow storing results, so nothing is cached.
module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const q = (req.query && req.query.q ? String(req.query.q) : '').slice(0, 120);
  if (!q) return res.status(400).json({ error: 'Missing search words' });
  if (!process.env.BRAVE_API_KEY) return res.status(500).json({ error: 'No Brave key set' });

  try {
    const r = await fetch('https://api.search.brave.com/res/v1/images/search?safesearch=strict&count=10&q=' + encodeURIComponent(q), {
      headers: { 'Accept': 'application/json', 'X-Subscription-Token': process.env.BRAVE_API_KEY },
      signal: AbortSignal.timeout(8000)
    });
    if (!r.ok) return res.status(502).json({ error: 'Photo search failed' });
    const data = await r.json();
    const img = (data.results || []).find(i => i.properties && /^https:/.test(i.properties.url || ''));
    if (!img) return res.status(404).json({ error: 'No photo found' });
    let domain = ''; try { domain = new URL(img.url).hostname.replace(/^www\./, ''); } catch (e) {}
    return res.status(200).json({ url: img.properties.url, source: img.source || domain || 'the web' });
  } catch (e) {
    return res.status(500).json({ error: 'Photo search failed' });
  }
};
