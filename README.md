# Muhammad Anas — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Run

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Contact form
`POST /api/contact` validates input (honeypot + rate limit) and sends via [Resend](https://resend.com) when `RESEND_API_KEY` is set.
Without it, the form falls back to opening the visitor's email app with the message prefilled.

## Editing content
All text lives in `lib/data.ts`. Project graphics are SVG illustrations in `public/projects/` (replace with real screenshots when available).
The previous static site is kept in `legacy/index.html`.
