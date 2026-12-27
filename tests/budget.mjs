/** Fails when a build grows past its size budget. Run after `npm run build`; `npm run check` does everything. */
import { readdirSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const dir = new URL('../dist/spa/assets/', import.meta.url)
const files = readdirSync(dir).map((name) => ({ name, size: name.endsWith('.woff2') ? readFileSync(new URL(name, dir)).length : gzipSync(readFileSync(new URL(name, dir))).length }))
const kb = (list) => Math.round(list.reduce((s, f) => s + f.size, 0) / 1024)
const budget = [
  ['JavaScript, all pages', files.filter((f) => f.name.endsWith('.js')), 240],
  ['Styles, all pages', files.filter((f) => f.name.endsWith('.css')), 20],
  ['Fonts', files.filter((f) => f.name.endsWith('.woff2')), 260],
  ['Largest single script', [...files].filter((f) => f.name.endsWith('.js')).sort((a, b) => b.size - a.size).slice(0, 1), 95]
]
let over = false
budget.forEach(([name, list, max]) => { const n = kb(list); if (n > max) over = true; console.log(`${n > max ? 'OVER' : 'OK  '} ${name}: ${n} KB of ${max} KB`) })
if (over) process.exit(1)
