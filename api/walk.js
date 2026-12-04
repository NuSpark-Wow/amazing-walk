// An Amazing Walk — "Create Your Own Walk"
// Builds a complete walk (discoveries, senses, Learn More, surprises) for any place the user types.
// Needs ANTHROPIC_API_KEY in Vercel. Optional: WALK_MODEL (or ANTHROPIC_MODEL) to change the model.
export const config = { maxDuration: 120 };

const TEMPLATES = ['forest','countryside','canyon','beach','jungle-river','desert','mountain',
  'city-tall','city-european','city-old','city-canal','city-asia','city-brick'];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: 'No API key set' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const place = String(body.place || '').slice(0, 120).trim();
  if (place.length < 2) return res.status(400).json({ error: 'Please type a place to walk.' });

  const system = `You are Mr. Paul, the friendly guide of "An Amazing Walk," a Learn...Wow! walking adventure for curious kids and adults.
Build a walk through the place the visitor names. Return ONLY valid JSON (no markdown, no commentary) in exactly this shape:
{
 "name": "short walk name, e.g. 'Yellowstone National Park'",
 "template": one of ${JSON.stringify(TEMPLATES)} (pick the closest look for the scenery),
 "briefing": "2-3 sentence welcome in plain English. Put 1-2 key words in <b>bold</b> HTML tags.",
 "weather": ["3 short typical-weather strings with temperature in °F, e.g. 'Sunny and breezy, 72°F'"],
 "askExample": "one sample question a visitor might ask about this place",
 "events": [ ... exactly 12 events, in walking order ... ]
}
Events: 9 of type "find", 2 of type "surprise", 1 of type "false" (placed 3rd).
Every find/surprise event:
{"id":"short-id","type":"find"|"surprise","dir":"left"|"right"|"ahead"|"up"|"down"|"behind","cat":"Category · Subcategory","emoji":"one emoji","name":"Name","wiki":"Best_English_Wikipedia_article_title","q":"Google image search words",
 "call":"Mr. Paul's excited call telling them which way to look, e.g. 'Look left! ...'",
 "senses":{"see":"","smell":"","hear":"","touch":"","taste":""},
 "learn":[["Label","1-2 sentences"], ... exactly 6 rows],
 "wow":"Wow...Who Knew? one surprising true fact"}
Surprise events ALSO include:
 "easyCall":"a calmer version of the call for Easy Stroll mode",
 "choice":{"q":"What do you do? scenario","options":[{"t":"choice text","ok":false,"why":"why"},{"t":"...","ok":true,"why":"..."},{"t":"...","ok":false,"why":"..."}]}  (exactly one ok:true; put the right answer in a random position)
The false event: {"id":"fa1","type":"false","dir":"...","call":"Look ...! something seems to move","reveal":"what it really was, fun and short"}
Rules:
- Be ACCURATE. Use only facts you are confident are true. No made-up numbers.
- Plain English (layman's terms). In senses, learn and wow text, wrap 1-2 key words in **double asterisks** and briefly explain any science word.
- Nature places: discoveries are real animals, plants, rocks, weather and landmarks found there. Learn rows like Habitat, Diet, Superpower, Safety, How it formed.
- Cities: landmarks, food, transit, culture and history. Learn rows like History, Architecture, Food, Culture, plus one "Say it" row with a local phrase and pronunciation if English isn't the local language.
- Surprises are realistic safety or street-smarts moments for that place (wildlife, weather, crowds, traffic, local rules), with the safe choice clearly explained.
- Taste: never encourage tasting wild plants, animals, rocks or water; turn it into a safety tip. Real foods may be described.
- Never encourage touching or feeding wildlife.
- Vary the directions; use "behind" only for one big moment.
- Keep everything family-friendly.
If the place is not real, not walkable, or not appropriate for a family learning tool, return {"error":"a short friendly sentence suggesting a real place instead"}.`;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.WALK_MODEL || process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
        max_tokens: 9000,
        system,
        messages: [{ role: 'user', content: `Build a walk through: ${place}` }]
      })
    });
    const data = await r.json();
    if (data.type === 'error' || data.error) {
      const why = (data.error && (data.error.message || data.error.type)) || 'unknown error';
      return res.status(200).json({ error: 'Claude said: ' + why });
    }
    let text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    const start = text.indexOf('{'), end = text.lastIndexOf('}');
    if (start < 0 || end < 0) return res.status(500).json({ error: 'Mr. Paul got lost mapping that walk (no map came back). Try again!' });
    const walk = JSON.parse(text.slice(start, end + 1));
    if (walk.error) return res.status(200).json({ error: walk.error });
    return res.status(200).json({ walk });
  } catch (e) {
    return res.status(500).json({ error: 'Mr. Paul got lost mapping that walk (' + (e && e.message ? e.message.slice(0,120) : 'unknown') + '). Try again in a moment.' });
  }
}
