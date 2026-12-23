# MaitAi website

Website of MaitAi, my IT and AI consultancy: 5 languages, light and dark themes, a contact form and a small admin page to read the messages.

React, TypeScript, Vite, Tailwind and shadcn/ui on the front end. Express and Node's built-in SQLite on the back end.

This is a public edition of the site. Contact details, client names, testimonials and partner logos were removed, and the server was rewritten.

## Run it

Requires Node 22.13 or later.

```sh
npm install
cp .env.example .env
npm run dev
```

The site opens on http://localhost:8080. For production, run `npm run build` and then `npm start`.

Everything in `.env` is optional: without SMTP, messages are saved but not emailed; without `ADMIN_USERNAME` and `ADMIN_PASSWORD`, the login at `/admin` stays off. Behind a reverse proxy, set `TRUST_PROXY` to the number of proxies so that rate limits apply per visitor.

## Server choices

- A message is saved before the email is sent, so a mail failure does not lose it.
- Emails are plain text: visitor input never becomes HTML.
- Messages and login attempts are rate limited, and admin sessions expire after 8 hours.
- Sessions and rate limits live in memory. That suits one server; several would need a shared store.

## Languages

Texts live in `src/i18n/locales`. Portuguese is complete; some service pages in Spanish and French are not fully translated yet and fall back to Portuguese. A test fails if the code uses a text that Portuguese does not have.

## Checks

```sh
npm run lint
npm test
npm run build
```

The code is published for reference. The MaitAi name, logo and texts are not licensed for reuse.
