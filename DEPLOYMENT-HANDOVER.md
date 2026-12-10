# Prodcon website — IT deployment handover

Source snapshot: commit `9bca6ffde99f08454909b8f8e705ab97409804af`.

## Download all three files

1. `prodcon-it-source.zip` — website source, static images/posters, lockfile and this guide.
2. `prodcon-homepage-videos.zip` — four homepage banner videos.
3. `prodcon-about-video.zip` — About page video.

Extract the source archive first, then extract both video archives into the project root. They contain the `public/` folder paths and place the videos where the site expects them.

## Included pages

`/`, `/about`, `/digital-solutions`, `/industries`, `/services`, `/insights`, `/careers`, `/contact`.

## Stack and build

- Next.js 16 / React 19 built with Vinext and Vite for Cloudflare Workers.
- Node.js `>=22.13.0`.
- Install dependencies using `npm ci`.
- Build using `npm run build`.
- For Vercel, `vercel.json` selects `npm run build:vercel`, which runs the
  native Next.js build and produces `.next/`.
- `npm test` runs a production build and rendered HTML smoke test.
- Cloudflare build output is generated in `dist/`; Vercel output is generated in
  `.next/`. Do not edit generated files.

Build helper scripts use Bash and GNU `timeout` and target Linux. Confirm the CI runner supports these before running the scripts. `node_modules` and generated output are intentionally omitted.

## Deployment and acceptance

1. Confirm target Cloudflare account/project, production hostname, DNS ownership and public access policy.
2. Build this source snapshot in target CI and review framework/runtime warnings.
3. Deploy to staging. Check each route, nested-route refresh, navigation, responsive layouts, scroll animation, back-to-top, all five videos, and favicon.
4. Check homepage banner CTAs and cross-page links.
5. Submit test Contact and Careers entries before launch.
6. Set production canonical/social metadata to the final hostname.

## Items requiring configuration

- **Contact enquiries:** currently submits via `mailto:info@prodcon.com`, which relies on the visitor's mail application. Connect an approved production form endpoint or CRM if submissions must be reliably captured.
- **Careers resume upload:** collects name and mobile number and lets the visitor select a resume, but does not transmit or store the file. Connect an approved secure upload service or ATS before accepting applications.
- **Production hostname/access:** the current preview URL is `https://prodcon-cinematic-hero.nicreative.chatgpt.site`. Configure production DNS, TLS and public audience in the target host.

No environment secrets are included. Add approved runtime configuration only in the target deployment environment, not source control.
