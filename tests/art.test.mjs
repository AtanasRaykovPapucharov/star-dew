/**
 * Every herb, figure and prop must be ONE connected piece of paper: no floating flowers, hands or handles.
 * Each drawing is rasterised without its shadows and the separate islands of colour are counted.
 */
import assert from 'node:assert/strict'
import { Resvg } from '@resvg/resvg-js'
import { herbGroup, HERB_ART_IDS } from '../src/art/herbArt.js'
import { parts, sceneSvg, SCENE_IDS } from '../src/art/sceneArt.js'
import { NODES } from '../src/data/story/index.js'

const clean = (s) => s
  .replace(/<[^>]*var\(--s-(cast|shade)\)[^>]*\/>/g, '').replace(/<[^>]*var\(--h-(dim|lit)\)[^>]*\/>/g, '')
  .replace(/<g class="halo">.*?<\/g>/g, '').replace(/var\(--[\w-]+\)/g, '#246')
function islands (body, box) {
  const [x, y, w, h] = box
  const img = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}">${clean(body)}</svg>`, { fitTo: { mode: 'width', value: 700 } }).render()
  const W = img.width; const H = img.height; const px = img.pixels; const seen = new Uint8Array(W * H); const out = []
  for (let i = 0; i < W * H; i++) {
    if (seen[i] || px[i * 4 + 3] < 60) continue
    const stack = [i]; seen[i] = 1; let n = 0
    while (stack.length) { const q = stack.pop(); n++; const cx = q % W; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = cx + dx; const k = q + dy * W + dx; if (nx < 0 || nx >= W || k < 0 || k >= W * H || seen[k] || px[k * 4 + 3] < 60) continue; seen[k] = 1; stack.push(k) } }
    if (n > 5) out.push({ n, x: Math.round(x + ((i % W) / W) * w), y: Math.round(y + (Math.floor(i / W) / H) * h) })
  }
  return out
}
const bad = []
const check = (name, body, box) => { const r = islands(body, box); if (r.length !== 1) bad.push(`${name}: ${JSON.stringify(r)}`) }
HERB_ART_IDS.forEach((id) => check(id, herbGroup(id), [-20, -10, 240, 290]))
Object.entries(parts()).forEach(([id, body]) => check(id, body, [-260, -420, 560, 460]))
assert.deepEqual(bad, [], 'drawings with loose parts')

// Every scene used in the story exists, and no drawing holds a broken number.
const used = new Set(Object.values(NODES).map((n) => n.art))
used.forEach((a) => assert.ok(SCENE_IDS.includes(a), a))
SCENE_IDS.forEach((id) => ['summer', 'winter', 'autumn'].forEach((s) => assert.ok(!/NaN|undefined|null/.test(sceneSvg(id, s)), id)))
HERB_ART_IDS.forEach((id) => assert.ok(!/NaN|undefined/.test(herbGroup(id)), id))
console.log(`OK  ${HERB_ART_IDS.length} plants and ${Object.keys(parts()).length} figures and props, each in one piece; ${used.size} scenes used, ${SCENE_IDS.length} drawn`)
