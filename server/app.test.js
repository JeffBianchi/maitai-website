import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, test } from 'node:test';
import { createApp } from './app.js';

const ADMIN = { username: 'demo-admin', password: 'demo-password' };
const MESSAGE = { name: 'Ana', email: 'ana@example.com', company: '', message: 'Hello <b>there</b>' };
let server, base, sent, clock, failEmail;

async function start(admin = ADMIN) {
  sent = [];
  failEmail = false;
  clock = Date.now();
  const app = createApp({
    db: new DatabaseSync(':memory:'),
    admin,
    now: () => clock,
    notify: async (message) => {
      if (failEmail) throw new Error('SMTP down');
      sent.push(message);
    },
  });
  await new Promise((resolve) => { server = app.listen(0, '127.0.0.1', resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
}

const call = (method, path, body, token) => fetch(base + path, {
  method,
  headers: { 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }) },
  body: body && JSON.stringify(body),
});
const login = async () => (await (await call('POST', '/api/admin/login', ADMIN)).json()).token;

beforeEach(() => start());
afterEach(() => server.close());

test('saves a message, notifies, and lets the admin read and delete it', async () => {
  assert.equal((await call('POST', '/api/messages', MESSAGE)).status, 201);
  assert.equal(sent.length, 1);
  const token = await login();
  const [saved] = await (await call('GET', '/api/admin/messages', null, token)).json();
  assert.equal(saved.message, MESSAGE.message);
  assert.equal((await call('DELETE', `/api/admin/messages/${saved.id}`, null, token)).status, 204);
  assert.equal((await call('DELETE', `/api/admin/messages/${saved.id}`, null, token)).status, 404);
});

test('a failed email does not lose the message', async () => {
  failEmail = true;
  const { error } = console;
  console.error = () => {};
  assert.equal((await call('POST', '/api/messages', MESSAGE)).status, 201);
  console.error = error;
  assert.equal((await (await call('GET', '/api/admin/messages', null, await login())).json()).length, 1);
});

test('rejects incomplete, oversized or wrongly typed messages', async () => {
  const bad = [{ name: '' }, { email: 'nope' }, { message: { a: 1 } }];
  for (const change of bad) {
    await server.close();
    await start();
    assert.equal((await call('POST', '/api/messages', { ...MESSAGE, ...change })).status, 400);
  }
  assert.equal((await call('POST', '/api/messages', { ...MESSAGE, message: 'x'.repeat(5001) })).status, 400);
  assert.equal(sent.length, 0);
});

test('bots that fill the hidden field are ignored', async () => {
  assert.equal((await call('POST', '/api/messages', { ...MESSAGE, _honey: 'x' })).status, 200);
  assert.equal(sent.length, 0);
});

test('limits messages per minute', async () => {
  for (let i = 0; i < 3; i += 1) assert.equal((await call('POST', '/api/messages', MESSAGE)).status, 201);
  assert.equal((await call('POST', '/api/messages', MESSAGE)).status, 429);
  clock += 61_000;
  assert.equal((await call('POST', '/api/messages', MESSAGE)).status, 201);
});

test('admin routes need a valid session, and sessions expire', async () => {
  assert.equal((await call('GET', '/api/admin/messages')).status, 401);
  assert.equal((await call('GET', '/api/admin/messages', null, 'made-up')).status, 401);
  const token = await login();
  assert.equal((await call('GET', '/api/admin/messages', null, token)).status, 200);
  clock += 9 * 60 * 60 * 1000;
  assert.equal((await call('GET', '/api/admin/messages', null, token)).status, 401);
});

test('password guessing is blocked after five attempts', async () => {
  for (let i = 0; i < 5; i += 1) {
    assert.equal((await call('POST', '/api/admin/login', { ...ADMIN, password: 'wrong' })).status, 401);
  }
  assert.equal((await call('POST', '/api/admin/login', ADMIN)).status, 429);
});

test('without credentials configured nobody can log in', async () => {
  server.close();
  await start({});
  assert.equal((await call('POST', '/api/admin/login', {})).status, 503);
});
