# Portfolio plan

Work still to do. Pick up any item on its own. Last updated 2026-12-01.

## Done (for reference)
- Redesign: hero with proof numbers, Experience section, tokens and contrast fixes, interaction polish
- Case-study pages `/projects/<id>` with architecture diagrams (`components/Flow.tsx`)
- Writing: MDX pipeline, first post published (`/writing/mongodb-dashboard-20s-to-2s`)
- SEO: per-route metadata and share images, JSON-LD, `sitemap.xml`, `robots.txt` with AI crawlers, `llms.txt`, `feed.xml`, IndexNow on production builds
- Google Search Console: sitemap submitted
- Bing Webmaster Tools: imported, title and description length issues fixed
- LinkedIn: headline, website and Featured links

## Check soon
- [ ] **Security:** revoke the GitHub token that was in the git remote URL, then run `git remote set-url origin https://github.com/vishvz/portfolio.git`.
- [x] **IndexNow:** key file is live, and a manual submission of all 9 URLs returned HTTP 202 (accepted) on 2026-12-02. Future production builds submit automatically; the build log shows `[indexnow] submitted 9 URLs: HTTP …`.
- [ ] **Google Search Console:** in a few days, Sitemaps should show a new "Last read" date and 9 discovered pages. If it still shows 1 after about 3 days, look at Pages → "Why pages aren't indexed".
- [ ] **Bing:** check URL Inspection in 3–4 days; the pages should move from "Discovered" to "Indexed".

## To do

### 1. GitHub profile
- [x] Profile → Edit profile. Website: `https://vishvz.vercel.app`. Bio: `Full-Stack Software Engineer · Node.js, NestJS, React · healthcare & IoT backends`.
- [x] Optional: a profile README in a public repo named exactly `vishvz`, with a short intro, your stack, and links to the portfolio, the Qbit case study and the post. Claude can draft it.

### 2. Second post
- [x] Topic changed from double bookings to Oopchar's architecture. Published 2026-12-02 as "Seven services and a socket: Oopchar's backend" (`/writing/oopchar-seven-services`), written from your answers: services kept unnamed, one WebSocket chat service, REST between services, gateway does auth + rate limiting + socket proxy, PostgreSQL for transactional services and MongoDB for chat, tenant/clinic isolation inside each service.
- [ ] Optional later: a double-bookings post. You'd need to say which safeguard you used (row lock, unique constraint, exclusion constraint, or serializable with retries).

### 3. Review the case-study text
The "Problems worth solving" sections in `data/projects.ts` (`challenges`) use resume facts, but the explanations are Claude's wording. Read each one and fix anything that isn't how it really worked:
- [x] Qbit CMS (4 items): confirmed; dashboard item rewritten with the post details and linked to it
- [x] Oopchar (4 items): confirmed; gateway item rewritten (auth, rate limiting, socket proxy, chat service) and linked to the post
- [x] Xcare (3 items): confirmed
- [x] The architecture flows (`flow`, `flowNote`) for all six projects: confirmed
- [ ] Optional: add `challenges` for Zenabook, Neutron and DMMS

### 4. Resume PDF
- Skipped for now (your call, 2026-12-02). The site keeps linking the current `public/Vishvajeet_Zala.pdf`.

### 5. Optional later
- [ ] Project visuals: anonymized screenshots, if any can be shared.
- [ ] Share the post on LinkedIn: two or three lines plus the link.
- [x] (bumped to 2026-12-02 after the case-study edits) Bump `contentUpdated` in `lib/site.ts` whenever page content changes, so the sitemap dates stay accurate.
- [x] Delete the unused scaffold files (done 2026-12-02): `git rm public/{file,globe,next,vercel,window}.svg public/og-image.png public/og-image.svg`.
