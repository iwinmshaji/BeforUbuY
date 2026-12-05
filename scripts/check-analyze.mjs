import assert from 'node:assert';
import handler, { clean } from '../netlify/functions/analyze.mjs';
const sample = { found: true, name: 'iQOO Neo 10R 5G (8GB/256GB)', brand: 'iQOO', category: 'Mobiles', rating: 4.4, reviewCount: 18000, warranty: '1 year',
  prices: [{ store: 'Amazon', price: 28999, discount: 10, inStock: true }, { store: 'Flipkart', price: '27,999', discount: 12 }, { store: 'x', price: -5 }],
  priceHistory: [31999, 30999, 29999, 29999, 28999, 27999], specs: { Display: '6.78" AMOLED 144Hz', Chip: 'Snapdragon 8s Gen 3' },
  pros: ['Fast'], cons: ['Average camera'], reviews: [{ user: 'Common opinion', rating: 9, text: 'Great value' }] };
const c = clean(sample);
assert.equal(c.prices.length, 2); // '27,999' parsed, negative price dropped
assert.equal(c.prices[1].price, 27999);
assert.equal(c.prices[0].price, 28999);
assert.equal(c.reviews[0].rating, 5);
assert.throws(() => clean({ prices: [] }));
process.env.GEMINI_API_KEY = 'test';
globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '```json\n' + JSON.stringify(sample) + '\n```' }] } }] }));
let r = await handler(new Request('http://x/?q=iqoo neo 10r'));
assert.equal(r.status, 200); assert.equal((await r.json()).brand, 'iQOO');
globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '{"found": false}' }] } }] }));
r = await handler(new Request('http://x/?q=asdfgh')); assert.equal(r.status, 404);
r = await handler(new Request('http://x/?q=a')); assert.equal(r.status, 400);
delete process.env.GEMINI_API_KEY; r = await handler(new Request('http://x/?q=iphone')); assert.equal(r.status, 500);
console.log('function checks passed');
