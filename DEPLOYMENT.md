# Bloomlinx website — run, build and deployment

## Local development

Requirements: Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Run the same checks used by GitHub Actions:

```bash
npm run typecheck
npm run build
npm run preview
```

The production build is written to `dist/`. The Vercel contact endpoint is in `api/contact.ts`.

## Vercel project settings

Connect the GitHub repository `lawalgbolahun9990-sketch/Bloomlinx-Agency-Website-` to Vercel.

- Framework preset: Vite
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js runtime for the `api/contact.ts` function: Node.js

The repository includes a Vercel SPA fallback. Vercel's filesystem function route at `/api/contact` must remain available ahead of the SPA fallback.

## Environment variables

Configure these in Vercel. Do not commit real credentials or a local `.env` file.

| Variable | Required | Purpose |
|---|---|---|
| `VITE_SITE_URL` | Yes | Canonical production origin. Set to `https://www.bloomlinxagency.com` for production. |
| `RESEND_API_KEY` | Yes for form delivery | Resend API key. |
| `EMAIL_FROM` | Yes for form delivery | Verified sender address/domain configured in Resend. |
| `EMAIL_TO` | Optional | Destination inbox; defaults to `partnerships@bloomlinxagency.com`. |
| `UPSTASH_REDIS_REST_URL` | Yes for form delivery | Upstash Redis REST endpoint for shared rate limiting. |
| `UPSTASH_REDIS_REST_TOKEN` | Yes for form delivery | Upstash Redis REST token. |
| `RATE_LIMIT_MAX` | Optional | Maximum requests per IP per window; defaults to 5. |
| `RATE_LIMIT_WINDOW_SECONDS` | Optional | Rate-limit window; defaults to 600 seconds. |
| `VITE_BOOKING_URL` | Optional | Owner-approved Calendly or Cal.com booking URL. |
| `VITE_RESPONSE_TIME_COPY` | Optional | Owner-approved response-time wording shown after submission. |
| `VITE_ANALYTICS_ENABLED` | Optional | Set to `true` only after enabling Vercel Web Analytics; defaults to disabled. |

The contact endpoint deliberately returns a configuration error until both Resend and Upstash are configured. It does not report a successful enquiry when email delivery or rate limiting is unavailable.

## Deploying

For a preview deployment:

```bash
vercel
```

For production, only after the production domain, email sender, rate limiter, booking destination and legal copy have been approved:

```bash
vercel --prod
```

Set `VITE_SITE_URL=https://www.bloomlinxagency.com` in the Vercel Production environment. The app emits `noindex, nofollow` on hosts other than `www.bloomlinxagency.com` and `bloomlinxagency.com`; the production host emits `index, follow`.

Add the production domain in Vercel and update DNS as instructed by Vercel. Do not switch the public domain until the production deployment has been checked.

## Verification checklist

1. Confirm `npm run typecheck` and `npm run build` pass.
2. Open all public routes directly, not only through the homepage.
3. Confirm `GET /api/contact` returns 405 and `POST /api/contact` validates the payload.
4. With Resend and Upstash configured, submit a real test enquiry and confirm delivery to the partnerships inbox.
5. Confirm the booking link opens the owner-approved calendar.
6. Inspect canonical, Open Graph and robots metadata on preview and production.
7. Confirm preview hosts are noindex and production is indexable.
8. Test keyboard navigation and layouts at 360px, 768px and 1280px+.
9. Run Lighthouse on the deployed production build and record actual scores; do not infer scores from a successful build.

## Owner configuration still required

- Resend API key and verified sender.
- Upstash Redis database and REST credentials.
- Approved booking URL.
- Approved response-time statement.
- Production domain and DNS confirmation.
- Final legal review of Privacy and Terms.
- Creator image permissions and founder portraits.
- Verified case studies, testimonials and performance figures.
