// Малък локален сървър за готовата игра: `node serve.mjs`. Не иска npm install.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'dist', 'spa')
const port = Number(process.env.PORT) || 4000
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }

createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))
    const file = join(root, path === sep ? 'index.html' : path)
    if (!file.startsWith(root + sep)) throw new Error('outside')
    const body = await readFile(file)
    // Files in /assets carry a hash in their name, so the browser may keep them for good.
    const head = { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': path.includes('assets') ? 'public, max-age=31536000, immutable' : 'no-cache' }
    const zip = /\.(html|js|css|svg)$/.test(file) && /gzip/.test(req.headers['accept-encoding'] || '')
    if (zip) head['Content-Encoding'] = 'gzip'
    res.writeHead(200, head).end(zip ? gzipSync(body) : body)
  } catch { res.writeHead(404).end('Not found') }
}).listen(port, '127.0.0.1', () => console.log(`Звездна роса: http://localhost:${port}`))
