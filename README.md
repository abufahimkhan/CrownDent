# CrownDent Dental Care

Install dependencies with `npm install`, then start the React and Express app
with `npm run dev`. Run `npm run lint` and `npm run build` before deployment.

## Deployment

The Vercel build produces the Vite frontend. The Express server in `server.ts`
is not included in that static deployment. Its `/api/*` routes, appointment
storage, and staff dashboard require a separate persistent Node server (or a
serverless migration backed by an external database). Do not accept live
appointments through the Vercel frontend until those routes are connected and
tested. The app's local JSON store is not durable on Vercel functions.

For a separately hosted API, set `VITE_API_ORIGIN` in Vercel to the API's HTTPS
origin. Set `PUBLIC_SITE_ORIGIN` on the API host to the Vercel site's HTTPS
origin. The API host needs persistent writable storage and a stable
`SESSION_SECRET` for staff sessions.

For automatic appointment email on the Node server, configure `SMTP_HOST`,
`SMTP_PORT=465`, `SMTP_USER`, `SMTP_PASSWORD`, and optionally `SMTP_FROM` as
server-side environment variables. Without them, the request is stored but no
email is sent. See `.env.example`.
