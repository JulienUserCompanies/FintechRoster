# The Fintech Roster: Cloudflare deploy

Same setup as supplychecked: a Worker serving the static site from ./public,
plus the shared lead inbox (POST /api/lead, /admin) in the shared D1 database "leads".

## Deploy (from this folder)
    npx wrangler login          # once, if not already logged in
    npx wrangler deploy
    npx wrangler secret put ADMIN_PASSWORD     # password for /admin
    npx wrangler secret put RESEND_API_KEY     # optional: email alerts for new leads

fintechroster.com must be a zone in the same Cloudflare account (add the site in the
dashboard and switch nameservers if the domain was bought elsewhere). The routes in
wrangler.jsonc then attach fintechroster.com and www.fintechroster.com automatically.

Note: pages carry <meta name="robots" content="noindex, nofollow"> while the
listings are fictional samples. Remove it when real, checked listings go in.

## Blog and Fintech Trends
- Daily guides: content/blog/<slug>.md. Weekly trend issues: content/trends/<slug>.md.
- Each file starts with a JSON front-matter block between two "---" lines, then Markdown.
  Copy an existing file as the template; the validator lists every required field.
- Build: `node scripts/build.mjs --check` (validate) then `node scripts/build.mjs`
  (writes public/blog/, public/trends/, the homepage "Guides and trends" block,
  sitemap.xml and blog/rss.xml). No npm install needed; Cloudflare just serves public/.
- Commit both the content file and the regenerated public/ files, then push to main.
- A post dated in the future or with "draft": true is not published until a later build.
- Blog and trends pages are indexable; directory pages stay noindex while listings are samples.
