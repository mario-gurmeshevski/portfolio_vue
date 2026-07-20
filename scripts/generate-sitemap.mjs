import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const BASE_URL = (process.env.SITE_BASE_URL ?? 'https://mariogurmesevski.com').replace(/\/$/, '')
const ROUTES = ['/', '/skills', '/contact']
const today = new Date().toISOString().slice(0, 10)

const escapeXml = (value) =>
  value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '&':
        return '&amp;'
      case "'":
        return '&apos;'
      case '"':
        return '&quot;'
      default:
        return char
    }
  })
const loc = escapeXml(BASE_URL)

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ROUTES.map(
    (route) =>
      `  <url>\n` +
      `    <loc>${loc}${route}</loc>\n` +
      `    <lastmod>${today}</lastmod>\n` +
      `  </url>`
  ).join('\n') +
  '\n</urlset>\n'

const outPath = resolve(__dirname, '..', 'public', 'sitemap.xml')
await writeFile(outPath, xml, 'utf8')
console.log(`✓ Wrote ${outPath} (${ROUTES.length} urls, lastmod ${today})`)
