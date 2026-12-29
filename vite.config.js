import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE_URL = 'https://tintedtechnologies.com'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`
const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url))

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function replaceMetaContent(html, attribute, name, content) {
  const pattern = new RegExp(`<meta ${attribute}="${name}" content="[^"]*"\\s*\\/?>`)
  let found = false
  const result = html.replace(pattern, () => {
    found = true
    return `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`
  })

  if (!found) {
    throw new Error(`Could not find ${attribute} metadata for ${name}`)
  }

  return result
}

function setPageMetadata(template, { title, description, path: pagePath, type = 'website', noIndex = false, image = DEFAULT_IMAGE }) {
  const fullTitle = `${title} | Tinted Technologies`
  const canonicalUrl = pagePath ? `${SITE_URL}${pagePath}` : null
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`)

  html = replaceMetaContent(html, 'name', 'description', description)
  html = replaceMetaContent(html, 'property', 'og:title', fullTitle)
  html = replaceMetaContent(html, 'property', 'og:description', description)
  html = replaceMetaContent(html, 'property', 'og:url', canonicalUrl || `${SITE_URL}/404.html`)
  html = replaceMetaContent(html, 'property', 'og:image', image)
  html = replaceMetaContent(html, 'property', 'og:type', type)
  html = replaceMetaContent(html, 'name', 'twitter:title', fullTitle)
  html = replaceMetaContent(html, 'name', 'twitter:description', description)
  html = replaceMetaContent(html, 'name', 'twitter:image', image)
  html = replaceMetaContent(html, 'name', 'twitter:card', 'summary_large_image')
  html = replaceMetaContent(html, 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')

  const canonicalTag = /<link rel="canonical" href="[^"]*"\s*\/?>/
  html = canonicalUrl
    ? html.replace(canonicalTag, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`)
    : html.replace(/^[\t ]*<link rel="canonical" href="[^"]*"\s*\/?>[\t ]*\r?\n/m, '')

  return html
}

function parseBlogMetadata(source, filename) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) {
    throw new Error(`Blog post ${filename} is missing frontmatter`)
  }

  const fields = Object.fromEntries(match[1].split(/\r?\n/).flatMap((line) => {
    const separator = line.indexOf(':')
    if (separator < 1) return []

    const key = line.slice(0, separator).trim()
    let value = line.slice(separator + 1).trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    return [[key, value]]
  }))

  if (!fields.title || !fields.description) {
    throw new Error(`Blog post ${filename} is missing a title or description`)
  }

  return fields
}

function buildStaticRoutes() {
  return {
    name: 'build-static-route-pages',
    apply: 'build',
    async closeBundle() {
      const outputDir = path.join(ROOT_DIR, 'dist')
      const template = await readFile(path.join(outputDir, 'index.html'), 'utf8')
      const routes = [
        {
          path: '/about',
          title: 'About',
          description: 'Learn how Tinted Technologies helps teams build lasting Azure and AI skills with clear, practical training shaped around their real work.',
        },
        {
          path: '/privacy',
          title: 'Privacy',
          description: 'Privacy information for the Tinted Technologies website and its contact form.',
        },
        {
          path: '/blog',
          title: 'Blog',
          description: 'Insights on cloud architecture, AI, tech training, and building inclusive technology. Read the latest from Tinted Technologies.',
        },
      ]
      const blogDirectory = path.join(ROOT_DIR, 'src/blogs')
      const blogFiles = (await readdir(blogDirectory)).filter((filename) => filename.endsWith('.md')).sort()

      for (const filename of blogFiles) {
        const metadata = parseBlogMetadata(await readFile(path.join(blogDirectory, filename), 'utf8'), filename)
        const slug = path.basename(filename, '.md')
        routes.push({
          path: `/blog/${slug}`,
          title: metadata.title,
          description: metadata.description,
          type: 'article',
        })
      }

      for (const route of routes) {
        const routeStem = route.path.slice(1)
        const html = setPageMetadata(template, route)
        const files = [
          path.join(outputDir, `${routeStem}.html`),
          path.join(outputDir, routeStem, 'index.html'),
        ]

        for (const filename of files) {
          await mkdir(path.dirname(filename), { recursive: true })
          await writeFile(filename, html)
        }
      }

      const notFoundHtml = setPageMetadata(template, {
        title: 'Page not found',
        description: 'The requested page could not be found.',
        noIndex: true,
      })
      await writeFile(path.join(outputDir, '404.html'), notFoundHtml)

      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...['/', ...routes.map((route) => route.path)].map((routePath) => `  <url><loc>${SITE_URL}${routePath === '/' ? '/' : escapeHtml(routePath)}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n')
      await writeFile(path.join(outputDir, 'sitemap.xml'), sitemap)

      const robotsPath = path.join(outputDir, 'robots.txt')
      const robots = await readFile(robotsPath, 'utf8')
      if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
        await writeFile(robotsPath, `${robots.trimEnd()}\nSitemap: ${SITE_URL}/sitemap.xml\n`)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), buildStaticRoutes()],
  base: '/', // ensures assets resolve correctly on GitHub Pages + custom domain
})
