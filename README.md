# The FinTech Roster: Cloudflare deploy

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
