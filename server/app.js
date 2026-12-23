import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import express from 'express';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 254, company: 160, message: 5000 };
const SESSION_MS = 8 * 60 * 60 * 1000;

const digest = (value) => createHash('sha256').update(String(value)).digest();
const sameSecret = (given, expected) => timingSafeEqual(digest(given), digest(expected));

/** Allows `max` hits per key in each window. Kept in memory: enough for a single instance. */
export function rateLimiter({ max, windowMs, now = Date.now }) {
  const hits = new Map();
  return (key) => {
    const time = now();
    for (const [other, entry] of hits) if (entry.until <= time) hits.delete(other);
    const entry = hits.get(key) ?? { count: 0, until: time + windowMs };
    entry.count += 1;
    hits.set(key, entry);
    return entry.count <= max;
  };
}

/**
 * @param {object} deps
 * @param {import('node:sqlite').DatabaseSync} deps.db
 * @param {(message: object) => Promise<void>} deps.notify Called after a message is saved.
 * @param {{ username?: string, password?: string }} deps.admin Admin login is off when unset.
 */
export function createApp({ db, notify, admin, now = Date.now }) {
  db.exec(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  const insert = db.prepare('INSERT INTO messages (name, email, company, message) VALUES (?, ?, ?, ?)');
  const sessions = new Map();
  const allowMessage = rateLimiter({ max: 3, windowMs: 60_000, now });
  const allowLogin = rateLimiter({ max: 5, windowMs: 15 * 60_000, now });

  const requireAdmin = (req, res, next) => {
    const token = req.get('authorization')?.replace(/^Bearer /, '');
    if ((sessions.get(token) ?? 0) > now()) return next();
    sessions.delete(token);
    return res.status(401).json({ error: 'Unauthorized' });
  };

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '20kb' }));

  app.post('/api/messages', async (req, res) => {
    const { _honey, ...body } = req.body ?? {};
    if (_honey) return res.json({ ok: true }); // A bot filled the hidden field: pretend it worked.
    if (!allowMessage(req.ip)) return res.status(429).json({ error: 'Too many messages. Try again in a minute.' });

    const clean = Object.fromEntries(
      Object.keys(LIMITS).map((field) => [field, typeof body[field] === 'string' ? body[field].trim() : '']),
    );
    const tooLong = Object.entries(LIMITS).some(([field, max]) => clean[field].length > max);
    if (!clean.name || !clean.message || !EMAIL.test(clean.email) || tooLong) {
      return res.status(400).json({ error: 'Check the name, email and message.' });
    }

    insert.run(clean.name, clean.email, clean.company, clean.message);
    try {
      await notify(clean);
    } catch (error) {
      // The message is already saved, so the visitor should not be asked to send it again.
      console.error('Message saved, but the email failed:', error.message);
    }
    return res.status(201).json({ ok: true });
  });

  app.post('/api/admin/login', (req, res) => {
    if (!admin.username || !admin.password) return res.status(503).json({ error: 'Admin login is not configured' });
    if (!allowLogin(req.ip)) return res.status(429).json({ error: 'Too many attempts. Try again later.' });
    const { username, password } = req.body ?? {};
    const valid = [sameSecret(username, admin.username), sameSecret(password, admin.password)].every(Boolean);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
    const token = randomUUID();
    sessions.set(token, now() + SESSION_MS);
    return res.json({ token });
  });

  app.get('/api/admin/messages', requireAdmin, (req, res) => {
    res.json(db.prepare('SELECT * FROM messages ORDER BY id DESC').all());
  });

  app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
    const { changes } = db.prepare('DELETE FROM messages WHERE id = ?').run(req.params.id);
    res.status(changes ? 204 : 404).end();
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
  return app;
}
