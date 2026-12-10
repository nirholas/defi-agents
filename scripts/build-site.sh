#!/usr/bin/env bash
# Assemble the Cloudflare Pages site for sperax.click into ./_site (agents, docs, schema, llms.txt, sitemap.xml, security.txt).
# Run after `bun scripts/commands/build.ts`, which writes the agent JSON to ./public.
set -euo pipefail
cd "$(dirname "$0")/.."

test -f public/index.json || { echo "public/index.json missing: run the build first" >&2; exit 1; }

rm -rf _site
mkdir -p _site/docs
cp -r public/. _site/
cp -r docs/. _site/docs/
rm -f _site/docs/split-agents.cjs _site/docs/KEYWORDS.md _site/docs/SEO_STRATEGY.md
cp agents-manifest.json llms.txt llms-full.txt robots.txt humans.txt _site/
cp -r schema _site/

mkdir -p _site/.well-known
EXPIRES="$(date -u -d '+300 days' +%Y-%m-%dT00:00:00Z)"
cat > _site/.well-known/security.txt <<SECURITY
Contact: https://github.com/nirholas/defi-agents/security/advisories/new
Expires: ${EXPIRES}
Preferred-Languages: en
Canonical: https://sperax.click/.well-known/security.txt
Policy: https://github.com/nirholas/defi-agents/blob/main/SECURITY.md
SECURITY

{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  echo '  <url><loc>https://sperax.click/docs/</loc></url>'
  for doc in _site/docs/*.md; do
    echo "  <url><loc>https://sperax.click/docs/$(basename "${doc}")</loc></url>"
  done
  echo '  <url><loc>https://sperax.click/index.json</loc></url>'
  echo '  <url><loc>https://sperax.click/agents-manifest.json</loc></url>'
  echo '  <url><loc>https://sperax.click/llms.txt</loc></url>'
  echo '</urlset>'
} > _site/sitemap.xml

cat > _site/_redirects <<'REDIRECTS'
/ /docs/ 302
REDIRECTS

cat > _site/_headers <<'HEADERS'
/*.json
  Access-Control-Allow-Origin: https://sperax.io
  Access-Control-Allow-Methods: GET, OPTIONS
  Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800
  Vary: Origin
HEADERS

echo "Site assembled in _site ($(find _site -type f | wc -l) files)"
