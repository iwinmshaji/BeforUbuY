// Netlify Function: GET /.netlify/functions/analyze?q=<product name>
// Keeps the Gemini API key on the server (env var GEMINI_API_KEY) and returns a product in the app's Product shape.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const num = (v, min, max, fallback = min) => {
  const n = Number(typeof v === 'string' ? v.replace(/[,₹\s]/g, '') : v);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : fallback;
};
const str = (v, max = 200) => String(v ?? '').trim().slice(0, max);
const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);

// cleans whatever the model returns so the Angular app never gets broken data
export function clean(raw) {
  const prices = list(raw.prices, 5)
    .map((s) => ({
      store: str(s.store, 40),
      price: Number(String(s.price).replace(/[,₹\s]/g, '')) > 0 ? Math.round(num(s.price, 1, 10_000_000, 0)) : 0,
      discount: Math.round(num(s.discount, 0, 95, 0)),
      inStock: s.inStock !== false,
    }))
    .filter((s) => s.store && s.price > 0);
  if (!prices.length) throw new Error('No prices in AI response');

  let history = list(raw.priceHistory, 6).map((p) => Math.round(num(p, 1, 10_000_000, 0))).filter((p) => p > 0);
  if (history.length < 2) history = Array(6).fill(Math.min(...prices.map((s) => s.price)));

  const specs = {};
  for (const [k, v] of Object.entries(raw.specs || {}).slice(0, 8)) specs[str(k, 40)] = str(v, 80);

  return {
    name: str(raw.name, 80),
    brand: str(raw.brand, 40),
    category: str(raw.category, 30) || 'Other',
    rating: Math.round(num(raw.rating, 0, 5, 0) * 10) / 10,
    reviewCount: Math.round(num(raw.reviewCount, 0, 10_000_000, 0)),
    warranty: str(raw.warranty, 80) || 'Check with the seller',
    prices,
    priceHistory: history,
    specs,
    pros: list(raw.pros, 4).map((p) => str(p, 80)).filter(Boolean),
    cons: list(raw.cons, 4).map((c) => str(c, 80)).filter(Boolean),
    reviews: list(raw.reviews, 3)
      .map((r) => ({ user: str(r.user, 30) || 'Buyer summary', rating: Math.round(num(r.rating, 1, 5, 3)), text: str(r.text, 200) }))
      .filter((r) => r.text),
  };
}

const prompt = (q) => `You are a shopping research assistant for buyers in India.
The user searched for: "${q}"

The search may have typos, extra spaces or a partial name. Match it to the closest real product
(for example "iqoo neon 10 r" means "iQOO Neo 10R", "samsng s24" means "Samsung Galaxy S24").
If it names a product line without a model (e.g. "boat earbuds"), pick its most popular current model.
Only if it is clearly not a purchasable product (random letters, a person, a place) reply with exactly {"found": false}.
Otherwise reply with ONLY a JSON object (no markdown) in this shape:
{
  "found": true,
  "name": "full product name with main variant",
  "brand": "brand",
  "category": "one of: Mobiles, Laptops, Audio, Wearables, Fashion, Home, Other",
  "rating": 4.3,
  "reviewCount": 12000,
  "warranty": "typical warranty in India",
  "prices": [{"store": "Amazon", "price": 29999, "discount": 12, "inStock": true}],
  "priceHistory": [6 numbers: estimated best price in INR for each of the last 6 months, oldest first],
  "specs": {"Key spec": "value", ... 4 to 6 entries},
  "pros": ["2 to 4 short points"],
  "cons": ["2 or 3 short points"],
  "reviews": [{"user": "Common opinion", "rating": 4, "text": "one-sentence summary of what many buyers say"}]
}
Rules: prices are your best estimate in Indian rupees (whole numbers) for 2 to 4 Indian stores
(Amazon, Flipkart, Croma, Reliance Digital, Myntra, etc.). Give 2 or 3 review summaries. Be honest about weak points.`;

export default async (req) => {
  const q = new URL(req.url).searchParams.get('q')?.trim() || '';
  if (q.length < 2 || q.length > 100) return json({ error: 'Enter a product name (2 to 100 characters).' }, 400);

  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: 'GEMINI_API_KEY is not set on the server.' }, 500);
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash';

  let res;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt(q) }] }] }),
    });
  } catch {
    return json({ error: 'Could not reach the AI service. Try again.' }, 502);
  }
  if (!res.ok) {
    console.error('Gemini error', res.status, await res.text());
    const msg = res.status === 429 ? 'Too many requests. Wait a minute and try again.' : `AI service error (${res.status}).`;
    return json({ error: msg }, 502);
  }

  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  try {
    const raw = JSON.parse(text.slice(start, end + 1));
    if (raw.found === false) return json({ error: `Couldn't find a real product called "${q}".` }, 404);
    return json(clean(raw));
  } catch (e) {
    console.error('Bad AI response', e, text.slice(0, 500));
    return json({ error: 'The AI gave an unexpected answer. Try a more specific name.' }, 502);
  }
};
