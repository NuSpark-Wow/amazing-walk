// An Amazing Walk — "Create Your Own Walk"
// Builds a complete walk (discoveries, senses, Learn More, surprises) for any place the user types.
// Needs ANTHROPIC_API_KEY in Vercel. Optional: WALK_MODEL (or ANTHROPIC_MODEL) to change the model.

const SOUNDSCAPES = ['forest','countryside','mountain','canyon','desert','beach','river','amazon','snow',
  'nyc','paris','rome','venice','tokyo','london','town'];
const TEMPLATES = ['forest','countryside','canyon','beach','jungle-river','desert','mountain',
  'city-tall','city-european','city-old','city-canal','city-asia','city-brick'];

// Using a tool makes Claude send clean, valid JSON every time.
const WALK_TOOL = {
  name: 'build_walk',
  description: 'Send the finished walk, or an error message if the place is not suitable.',
  input_schema: {
    type: 'object',
    properties: {
      error: { type: 'string', description: 'Only if the place is not real, not walkable or not family-friendly.' },
      name: { type: 'string' },
      template: { type: 'string', enum: TEMPLATES },
      soundscape: { type: 'string', enum: SOUNDSCAPES, description: 'Background sounds that best fit this place' },
      briefing: { type: 'string' },
      weather: { type: 'array', items: { type: 'string' } },
      askExample: { type: 'string' },
      events: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            type: { type: 'string', enum: ['find', 'surprise', 'false'] },
            dir: { type: 'string', enum: ['left', 'right', 'ahead', 'up', 'down', 'behind'] },
            cat: { type: 'string' }, emoji: { type: 'string' }, name: { type: 'string' },
            wiki: { type: 'string' }, q: { type: 'string' },
            call: { type: 'string' }, easyCall: { type: 'string' }, reveal: { type: 'string' },
            senses: { type: 'object', properties: { see:{type:'string'}, smell:{type:'string'}, hear:{type:'string'}, touch:{type:'string'}, why:{type:'string'} } },
            learn: { type: 'array', items: { type: 'array', items: { type: 'string' } } },
            wow: { type: 'string' },
            choice: { type: 'object', properties: {
              q: { type: 'string' },
              options: { type: 'array', items: { type: 'object', properties: { t:{type:'string'}, ok:{type:'boolean'}, why:{type:'string'} } } }
            } }
          },
          required: ['type', 'dir', 'call']
        }
      }
    }
  }
};

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (!(await require('./_lwgate')(req, res, 'amazing-walk'))) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: 'No API key set' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const place = String(body.place || '').slice(0, 120).trim();
  if (place.length < 2) return res.status(400).json({ error: 'Please type a place to walk.' });

  const system = `You are Mr. Paul, the friendly guide of "An Amazing Walk," a Learn...Wow! walking adventure for curious kids and adults.
Build a walk through the place the visitor names. Send it with the build_walk tool, in exactly this shape:
{
 "name": "short walk name, e.g. 'Yellowstone National Park'",
 "template": one of ${JSON.stringify(TEMPLATES)} (pick the closest look for the scenery),
 "soundscape": one of ${JSON.stringify(SOUNDSCAPES)} (pick the background sounds that best fit: e.g. a waterfall trail = "river", a Hawaiian beach = "beach", Chicago = "nyc", a quiet New England village = "town", a busy Asian city = "tokyo", a European old town = "rome" or "paris", Antarctica = "snow"),
 "briefing": "2-3 sentence welcome in plain English. Put 1-2 key words in <b>bold</b> HTML tags.",
 "weather": ["3 short typical-weather strings with temperature in °F, e.g. 'Sunny and breezy, 72°F'"],
 "askExample": "one sample question a visitor might ask about this place",
 "events": [ ... exactly 12 events, in walking order ... ]
}
Events: 9 of type "find", 2 of type "surprise", 1 of type "false" (placed 3rd).
Every find/surprise event:
{"id":"short-id","type":"find"|"surprise","dir":"left"|"right"|"ahead"|"up"|"down"|"behind","cat":"Category · Subcategory","emoji":"one emoji","name":"Name","wiki":"Best_English_Wikipedia_article_title","q":"Google image search words",
 "call":"Mr. Paul's excited call telling them which way to look, e.g. 'Look left! ...'",
 "senses":{"see":"2 sentences","smell":"1-2 sentences","hear":"1-2 sentences","touch":"1-2 sentences","why":"Why does it...? One curious question kids would ask, then a 2-sentence plain-English answer"},
 "learn":[["Label","2 sentences with at least one specific, true detail such as a number, date, size or name"], ... exactly 6 rows],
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
- Be specific: if a row is labeled Height, Size, Age or Speed, give the actual number. Avoid vague filler like "it is well known".
- Never encourage touching or feeding wildlife.
- Vary the directions; use "behind" only for one big moment.
- Keep everything family-friendly.
If the place is not real, not walkable, or not appropriate for a family learning tool, send only the "error" field with a short friendly sentence suggesting a real place instead.`;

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
        max_tokens: 16000,
        system,
        tools: [WALK_TOOL],
        tool_choice: { type: 'tool', name: 'build_walk' },
        messages: [{ role: 'user', content: `Build a walk through: ${place}. Send it using the build_walk tool.` }]
      })
    });
    const data = await r.json();
    if (data.type === 'error' || data.error) {
      const why = (data.error && (data.error.message || data.error.type)) || 'unknown error';
      return res.status(200).json({ error: 'Claude said: ' + why });
    }
    if (data.stop_reason === 'max_tokens') return res.status(200).json({ error: 'That walk was too big to map in one go. Try a smaller or more specific place!' });
    const tool = (data.content || []).find(b => b.type === 'tool_use' && b.name === 'build_walk');
    const walk = tool && tool.input;
    if (!walk) return res.status(500).json({ error: 'Mr. Paul got lost mapping that walk (no map came back). Try again!' });
    if (walk.error) return res.status(200).json({ error: walk.error });
    if (!Array.isArray(walk.events) || walk.events.length < 5) return res.status(200).json({ error: 'Mr. Paul couldn\'t find enough to discover there. Try another place!' });
    return res.status(200).json({ walk });
  } catch (e) {
    return res.status(500).json({ error: 'Mr. Paul got lost mapping that walk (' + (e && e.message ? e.message.slice(0,120) : 'unknown') + '). Try again in a moment.' });
  }
};
