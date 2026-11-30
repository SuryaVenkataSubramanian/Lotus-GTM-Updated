// Shared status + notes for the Lotus GTM command center.
// Storage: Upstash Redis (connect it from Vercel > Storage > Marketplace; it sets the env vars below).
const KEY = 'lotus:tracker';
const VALID = ['not_started', 'in_progress', 'completed'];
const ID = /^[a-z0-9-]{1,40}$/;

function creds() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}
async function load(c) {
  const r = await fetch(`${c.url}/get/${encodeURIComponent(KEY)}`, { headers: { Authorization: `Bearer ${c.token}` } });
  if (!r.ok) throw new Error('read failed');
  const j = await r.json();
  return j && j.result ? JSON.parse(j.result) : {};
}
async function save(c, items) {
  const r = await fetch(`${c.url}/set/${encodeURIComponent(KEY)}`, {
    method: 'POST', headers: { Authorization: `Bearer ${c.token}` }, body: JSON.stringify(items),
  });
  if (!r.ok) throw new Error('write failed');
}
const clean = (v, n) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  const c = creds();
  if (!c) return res.status(503).json({ error: 'storage_not_configured' });
  try {
    if (req.method === 'GET') return res.status(200).json({ items: await load(c) });
    if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const id = String(body.id || '');
    if (!ID.test(id)) return res.status(400).json({ error: 'bad_id' });
    const items = await load(c);
    const it = items[id] || { status: 'not_started', notes: [] };
    if (body.status !== undefined) {
      if (!VALID.includes(body.status)) return res.status(400).json({ error: 'bad_status' });
      it.status = body.status;
    }
    if (body.note) {
      const text = clean(body.note.text, 2000), name = clean(body.note.name, 80);
      if (!text || !name) return res.status(400).json({ error: 'note_needs_name_and_text' });
      it.notes = (it.notes || []).concat({ name, text, at: Date.now() }).slice(-200);
    }
    it.updatedAt = Date.now();
    items[id] = it;
    await save(c, items);
    return res.status(200).json({ items });
  } catch (e) {
    return res.status(500).json({ error: 'storage_error' });
  }
};
