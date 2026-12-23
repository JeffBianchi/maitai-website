import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import express from 'express';
import nodemailer from 'nodemailer';
import { createApp } from './app.js';

const env = process.env;
const dist = path.resolve(import.meta.dirname, '../dist');

function createNotifier() {
  if (!env.SMTP_HOST || !env.MAIL_TO) {
    console.warn('SMTP is not configured: messages are saved, but no email is sent.');
    return async () => {};
  }
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT ?? 587),
    secure: env.SMTP_SECURE === 'true',
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
  return async ({ name, email, company, message }) => {
    // Plain text only: visitor input is never placed inside HTML.
    await transporter.sendMail({
      from: { name: 'Website form', address: env.SMTP_USER },
      replyTo: { name, address: email },
      to: env.MAIL_TO,
      subject: `New contact: ${company || name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\n\n${message}`,
    });
  };
}

const app = createApp({
  db: new DatabaseSync(env.DATABASE_PATH ?? path.resolve(import.meta.dirname, 'messages.db')),
  notify: createNotifier(),
  admin: { username: env.ADMIN_USERNAME, password: env.ADMIN_PASSWORD },
});
if (env.TRUST_PROXY) app.set('trust proxy', Number(env.TRUST_PROXY));

app.use(express.static(dist));
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));

const port = Number(env.PORT ?? 3001);
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
