/**
 * Paper-cut herb plates, drawn in code. Every plate is an SVG string on a 200 × 262 sheet.
 *
 * Nothing is placed by eye: leaves, stalks and flowers are hung on points computed along a stem
 * (`curve().at(t)`), so no part can float. `npm test` checks that every plant is one connected piece.
 * The marks taught in the lessons are true to the plant: leaf arrangement, leaf shape,
 * flower colour and the way the flowers are grouped.
 */
const C = {
  stem: 'var(--h-stem)', stem2: 'var(--h-stem2)', leaf: 'var(--h-leaf)', leaf2: 'var(--h-leaf2)', vein: 'var(--h-vein)', dim: 'var(--h-dim)', lit: 'var(--h-lit)',
  white: 'var(--h-white)', yellow: '#F5BE2E', gold: '#DE8A15', orange: '#EF7F1F', deep: '#D65F14', pink: '#E58AA8', blush: '#F5CBD9', lilac: '#C3A6DF', mauve: '#BE72AE',
  purple: '#7A4C93', plum: '#5B3570', red: '#CC2B3F', brown: 'var(--h-bark)', cream: 'var(--h-cream)', lime: '#A9BE4F', olive: '#7F9345'
}
const r = (n) => Math.round(n * 10) / 10
const RAD = Math.PI / 180
const at = (x, y, a, s, body) => `<g transform="translate(${r(x)} ${r(y)}) rotate(${r(a)})${s === 1 ? '' : ` scale(${r(s * 10) / 10})`}">${body}</g>`
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`
const line = (d, w = 3, col = C.stem) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const dot = (x, y, rad, fill) => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(rad)}" fill="${fill}"/>`
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')

/** Quadratic stem. `at(t)` gives a point and `a`, the heading in degrees (0 = straight up). */
function curve (x0, y0, cx, cy, x1, y1) {
  const at = (t) => {
    const u = 1 - t
    const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx); const dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy)
    return { x: u * u * x0 + 2 * u * t * cx + t * t * x1, y: u * u * y0 + 2 * u * t * cy + t * t * y1, a: Math.atan2(dx, -dy) / RAD }
  }
  /** Tapered stem with a lit edge. */
  const draw = (w0, w1 = w0 * 0.55, col = C.stem) => {
    const L = []; const R = []; const n = 14
    for (let i = 0; i <= n; i++) { const t = i / n; const p = at(t); const w = (w0 + (w1 - w0) * t) / 2; const c = Math.cos(p.a * RAD); const s = Math.sin(p.a * RAD); L.push(`${r(p.x - c * w)} ${r(p.y - s * w)}`); R.unshift(`${r(p.x + c * w)} ${r(p.y + s * w)}`) }
    return path(`M${L.join('L')}L${R.join('L')}Z`, col) + dot(x1, y1, w1 / 2, col) + (w0 > 3.4 ? line(`M${L.slice(1, -2).join('L')}`, 0.9, C.lit) : '')
  }
  return { at, draw }
}
/** Hangs `body` on a stem at `t`, turned `turn` degrees away from it. */
const on = (cv, t, turn, body, s = 1) => { const p = cv.at(t); return at(p.x, p.y, p.a + turn, s, body) }

// ── Leaves: they point up from (0,0); L = length, W = half-width. One half is always darker. ──
const midrib = (L, w = 1.3) => line(`M0 1L0 ${r(-L * 0.9)}`, w, C.vein)
const lance = (L, W, fill = C.leaf, vein = true) => path(`M0 1C${W} ${r(-L * 0.25)} ${W} ${r(-L * 0.65)} 0 ${-L}C${-W} ${r(-L * 0.65)} ${-W} ${r(-L * 0.25)} 0 1Z`, fill) + path(`M0 1C${W} ${r(-L * 0.25)} ${W} ${r(-L * 0.65)} 0 ${-L}Z`, C.dim) + (vein ? midrib(L, 1.1) : '')
const arched = (L, W, n, fill = C.leaf) => {
  const half = (k) => `C${r(k * W * 1.35)} ${r(-L * 0.2)} ${r(k * W * 1.25)} ${r(-L * 0.7)} 0 ${-L}`
  return path(`M0 2${half(1)}C${r(-W * 1.25)} ${r(-L * 0.7)} ${r(-W * 1.35)} ${r(-L * 0.2)} 0 2Z`, fill) + path(`M0 2${half(1)}Z`, C.dim) +
    each(n, (i) => { const k = ((i + 1) / (n + 0.6)) * W * 1.35; return line(`M0 -3Q${r(k)} ${r(-L * 0.45)} 0 ${r(-L * 0.93)}M0 -3Q${r(-k)} ${r(-L * 0.45)} 0 ${r(-L * 0.93)}`, 0.9, C.vein) }) + midrib(L)
}
function toothed (L, W, n, fill = C.leaf, heart = 0) {
  const side = (d) => { let s = heart ? `Q${r(d * W * 0.5)} ${heart} ${r(d * W * 0.86)} ${r(-L * 0.06)}` : ''; for (let i = 1; i <= n; i++) { const f = i / n; const w = W * Math.pow(Math.sin(Math.PI * (0.16 + 0.84 * f)), 0.8); s += `L${r(d * w)} ${r(-L * f + L * 0.02)}L${r(d * w * 0.84)} ${r(-L * f - (L / n) * 0.22)}` } return s }
  const right = side(1)
  return path(`M0 1${right}L0 ${-L}Z`, fill) + path(`M0 1${side(-1)}L0 ${-L}Z`, fill) + path(`M0 1${right}L0 ${-L}Z`, C.dim) + midrib(L) +
    each(4, (i) => { const y = -L * (0.14 + i * 0.17); const w = W * (0.66 - i * 0.08); return line(`M0 ${r(y)}L${r(w)} ${r(y - L * 0.13)}M0 ${r(y)}L${r(-w)} ${r(y - L * 0.13)}`, 0.85, C.vein) })
}
const heartLeaf = (k, f) => { const h = 'C10 10 34 2 34 -20C34 -42 12 -52 0 -72'; return `<g transform="scale(${k})">${path(`M0 0${h}C-12 -52 -34 -42 -34 -20C-34 2 -10 10 0 0Z`, f)}${path(`M0 0${h}Z`, C.dim)}${line('M0 2L0 -62M0 -10L22 -26M0 -10L-22 -26M0 -28L17 -42M0 -28L-17 -42M0 -44L9 -52M0 -44L-9 -52', 1.4, C.vein)}</g>` }
/** Finely cut, feathery leaf. */
const feather = (L, W, n, fill = C.leaf, fine = 1.8) => line(`M0 1L0 ${-L}`, fine + 0.7, fill) + each(n, (i) => {
  const f = (i + 1) / (n + 0.4); const y = -L * f; const w = W * Math.sin(Math.PI * (0.18 + 0.78 * f))
  return [1, -1].map((d) => line(`M0 ${r(y)}L${r(d * w)} ${r(y - w * 0.55)}M${r(d * w * 0.5)} ${r(y - w * 0.275)}L${r(d * w * 0.55)} ${r(y - w * 0.8)}M${r(d * w * 0.5)} ${r(y - w * 0.275)}L${r(d * w)} ${r(y - w * 0.1)}`, fine, fill)).join('')
})
/** Compound leaf: `pairs` of leaflets and one at the tip, all sitting on the same stalk. */
const pinnate = (L, pairs, leaflet, size, start = 0.35, spread = 62) => line(`M0 1L0 ${-L}`, 2.2) + each(pairs, (i) => { const y = -L * (start + ((0.93 - start) * i) / pairs); const z = size * (1 - 0.08 * i); return at(0, y, spread, 1, leaflet(z)) + at(0, y, -spread, 1, leaflet(z)) }) + at(0, -L + 1, 0, 1, leaflet(size * 1.12))
const stalked = (p, leaf, w = 2.6) => line(`M0 1L0 ${-p}`, w) + at(0, -p + 2, 0, 1, leaf)

// ── Flowers: centre at (0,0) ──
const petals = (n, R, w, fill, inner = 0, off = 0) => each(n, (i) => `<ellipse cy="${r(-(R + inner) / 2)}" rx="${w}" ry="${r((R - inner) / 2)}" fill="${fill}" transform="rotate(${r((360 / n) * i + off)})"/>`)
const heartPetals = (n, R, fill, off = 0) => each(n, (i) => `<path d="M0 0C${r(R * 0.62)} ${r(-R * 0.4)} ${r(R * 0.5)} ${r(-R * 1.05)} ${r(R * 0.1)} ${r(-R)}L0 ${r(-R * 0.86)}L${r(-R * 0.1)} ${r(-R)}C${r(-R * 0.5)} ${r(-R * 1.05)} ${r(-R * 0.62)} ${r(-R * 0.4)} 0 0Z" fill="${fill}" transform="rotate(${r((360 / n) * i + off)})"/>`)
/** Side view of a composite head with green bracts under it. */
const cup = (w, h, fill = C.leaf) => path(`M${-w * 0.35} ${h}Q${-w} ${h * 0.7} ${-w} 0L${w} 0Q${w} ${h * 0.7} ${w * 0.35} ${h}Z`, fill) + line(`M${-w * 0.45} 1L${-w * 0.2} ${h * 0.8}M0 1L0 ${h * 0.9}M${w * 0.45} 1L${w * 0.2} ${h * 0.8}`, 0.9, C.vein)
const ground = '<path class="soil" d="M30 246Q100 234 170 246Q136 254 100 253Q64 254 30 246Z" fill="var(--h-ground)"/>'

const P = {
  primrose () {
    let s = ''
    const lf = (f) => path('M-3 2L-4 -20C-25 -32 -22 -74 0 -84C22 -74 25 -32 4 -20L3 2Z', f) + path('M0 2L3 2L4 -20C25 -32 22 -74 0 -84Z', C.dim) + line('M0 0L0 -76M0 -30Q9 -34 14 -42M0 -30Q-9 -34 -14 -42M0 -44Q9 -48 14 -56M0 -44Q-9 -48 -14 -56M0 -58Q6 -61 9 -68M0 -58Q-6 -61 -9 -68', 1.1, C.vein)
    ;[[-80, 1, 0], [82, 1, 1], [-54, 0.95, 1], [56, 0.95, 0], [-28, 0.85, 0], [30, 0.85, 1]].forEach(([a, k, f]) => { s += at(100, 245, a, k, lf(f ? C.leaf : C.leaf2)) })
    const st = curve(100, 243, 93, 160, 100, 78); s += st.draw(5, 4)
    const bell = path('M-2 -1Q-7 3 -7 12L-8 19L-4 16L0 20L4 16L8 19L7 12Q7 3 2 -1Z', C.lime) + path('M0 -1L2 -1Q7 3 7 12L8 19L4 16L0 20Z', C.dim) + at(0, 22, 0, 1, heartPetals(5, 11, C.yellow, 36) + each(5, (i) => `<g transform="rotate(${72 * i + 36})">${dot(0, -3.6, 1.5, C.gold)}</g>`) + dot(0, 0, 1.8, C.deep))
    ;[[70, 72, -62], [84, 100, -32], [142, 74, -68], [134, 98, -46], [121, 113, -20], [102, 116, 4]].forEach(([x, y, a]) => { const c = curve(100, 80, (100 + x) / 2 + (x > 100 ? 8 : -6), 54, x, y); s += c.draw(2.6, 2.2) + at(x, y, a, 1, bell) })
    return s + path('M92 82Q100 70 108 82Q100 88 92 82Z', C.leaf)
  },
  plantain () {
    let s = ''
    const spike = (x, top, ctl, len) => { const c = curve(100, 243, ctl, 170, x, top + len); const g = c.at(1); let q = ''; for (let i = 0; i < len / 5; i++) { const y = -i * 5 - 2; const w = 5.6 * (1 - 0.5 * (i / (len / 5))); q += dot(-w * 0.6, y, 3, i % 2 ? '#8A6A3E' : '#9C7A45') + dot(w * 0.6, y - 2, 3, i % 2 ? '#A5834C' : '#8A6A3E') } return c.draw(4, 3.4) + at(g.x, g.y, g.a * 0.6, 1, path(`M-6.5 1Q-8 ${-len * 0.5} -2 ${-len - 2}L2 ${-len - 2}Q8 ${-len * 0.5} 6.5 1Z`, '#7D6038') + q + each(4, (i) => line(`M-5 ${-12 - i * 5}l-6 -3M5 ${-14 - i * 5}l6 -3`, 1, C.cream) + dot(-11, -15 - i * 5, 1.5, C.cream) + dot(11, -17 - i * 5, 1.5, C.cream))) }
    ;[[-80, 1.05, 1], [80, 1.05, 0], [-50, 1.1, 0], [52, 1.1, 1]].forEach(([a, k, f]) => { s += at(100, 245, a, k, stalked(24, arched(70, 20, 3, f ? C.leaf : C.leaf2), 5)) })
    s += spike(74, 74, 88, 66) + spike(132, 62, 116, 70) + spike(102, 34, 98, 84)
    ;[[-20, 0.95, 1], [24, 0.95, 0]].forEach(([a, k, f]) => { s += at(100, 246, a, k, stalked(18, arched(64, 18, 3, f ? C.leaf : C.leaf2), 5)) })
    return s
  },
  nettle () {
    const st = curve(100, 248, 98, 150, 100, 36); let s = st.draw(6, 3.4)
    const rows = [[0.12, 58], [0.32, 56], [0.52, 48], [0.7, 39], [0.85, 29]]
    rows.forEach(([t, L], i) => { [1, -1].forEach((d) => { s += on(st, t, d * 64, stalked(12, toothed(L, L * 0.36, 8, i % 2 ? C.leaf : C.leaf2, 6))) }) })
    rows.slice(1).forEach(([t, L]) => { const p = st.at(t); [1, -1].forEach((d) => { const x = p.x + d * L * 0.42; const y = p.y + 24; const c = curve(p.x, p.y, p.x + d * 14, p.y - 2, x, y); s += c.draw(2, 1.4, C.olive) + each(9, (i) => { const q = c.at(0.2 + i * 0.1); return dot(q.x, q.y, 2.5, i % 2 ? C.lime : '#C1D06A') }) }) })
    s += each(15, (i) => { const p = st.at(0.05 + i * 0.062); return line(`M${r(p.x + 1.5)} ${r(p.y)}l5 -3M${r(p.x - 1.5)} ${r(p.y - 4)}l-5 -3`, 0.9, C.stem2) })
    return s + on(st, 0.98, 18, toothed(20, 7, 6, C.leaf)) + on(st, 0.98, -18, toothed(20, 7, 6, C.leaf2)) + on(st, 1, 0, toothed(22, 8, 6, C.leaf2))
  },
  dandelion () {
    const lf = (f) => { const h = 'L5 -9L15 -11L8 -21L20 -27L10 -37L21 -47L11 -56L15 -70L0 -88'; return path(`M0 2${h}L-15 -70L-11 -56L-21 -47L-10 -37L-20 -27L-8 -21L-15 -11L-5 -9Z`, f) + path(`M0 2${h}Z`, C.dim) + line('M0 0L0 -78M0 -20L10 -26M0 -20L-10 -26M0 -38L11 -46M0 -38L-11 -46', 1.5, C.vein) }
    let s = ''
    ;[[-84, 1, 1], [84, 1, 0], [-56, 1, 0], [58, 1, 1], [-28, 0.9, 1], [32, 0.85, 0]].forEach(([a, k, f]) => { s += at(100, 245, a, k, lf(f ? C.leaf : C.leaf2)) })
    const a = curve(98, 243, 92, 170, 84, 94); const b = curve(102, 243, 122, 190, 142, 124); const c = curve(100, 243, 104, 214, 116, 180)
    s += c.draw(4, 4) + on(c, 1, 0, path('M-6 2Q-9 -10 0 -20Q9 -10 6 2Z', C.leaf) + path('M-3 -14L0 -24L3 -14Z', C.yellow))
    s += b.draw(5, 4) + a.draw(6, 5)
    const pf = b.at(1); s += at(pf.x, pf.y, 0, 1, each(26, (i) => { const g = (i * 360) / 26; return `<g transform="rotate(${r(g)})">${line('M0 0L0 -21', 0.9, C.cream) + line('M0 -21l-4 -5M0 -21l0 -6M0 -21l4 -5', 1, C.white)}</g>` }) + each(14, (i) => `<g transform="rotate(${r(i * 25.7 + 9)})">${line('M0 0L0 -11M0 -11l-3 -4M0 -11l3 -4', 0.9, C.white)}</g>`) + dot(0, 0, 5, C.brown))
    const h = a.at(1); return s + at(h.x, h.y, -6, 1, cup(12, 13) + at(0, -6, 0, 1, petals(26, 33, 3.2, C.gold, 0, 7) + petals(24, 31, 3, C.yellow) + petals(18, 21, 2.8, '#FFD353', 0, 8) + petals(12, 11, 2.4, C.yellow) + dot(0, 0, 4, C.gold)))
  },
  ladysmantle () {
    const lf = (R, f) => { const n = 9; let d = 'M0 0'; let v = ''; let half = 'M0 0'; for (let i = 0; i < n; i++) { const g0 = (-218 + (i * 256) / n) * RAD; const g1 = (-218 + ((i + 1) * 256) / n) * RAD; const m = (g0 + g1) / 2; const seg = `L${r(Math.cos(g0) * R * 0.84)} ${r(Math.sin(g0) * R * 0.84)}Q${r(Math.cos(m) * R * 1.24)} ${r(Math.sin(m) * R * 1.24)} ${r(Math.cos(g1) * R * 0.84)} ${r(Math.sin(g1) * R * 0.84)}`; d += seg; if (i > 4) half += seg; v += line(`M0 0L${r(Math.cos(m) * R * 0.92)} ${r(Math.sin(m) * R * 0.92)}`, 1.2, C.vein) } return path(d + 'Z', f) + path(half + 'Z', C.dim) + v }
    let s = ''
    const l = curve(100, 245, 78, 220, 50, 178); const m = curve(100, 245, 128, 226, 154, 186); const st = curve(100, 246, 98, 170, 102, 104)
    s += l.draw(4, 3) + m.draw(4, 3) + st.draw(5, 3.4)
    const head = (x, y, cv, t) => { const p = cv.at(t); const b = curve(p.x, p.y, (p.x + x) / 2 + (x > p.x ? 7 : -7), (p.y + y) / 2 + 6, x, y); return b.draw(2.6, 1.8) + [[-12, -8], [0, -15], [12, -8], [-9, 5], [9, 5]].map(([dx, dy]) => line(`M${r(x)} ${r(y)}L${r(x + dx)} ${r(y + dy)}`, 1.5)).join('') + [[-12, -8], [0, -15], [12, -8], [-9, 5], [9, 5], [0, -2]].map(([dx, dy], i) => at(x + dx, y + dy, i * 23, 1, petals(4, 7.6, 2.5, '#C9D66B', 0, 45) + petals(4, 6.4, 1.6, C.lime) + dot(0, 0, 1.6, C.gold))).join('') }
    s += head(102, 60, st, 1) + head(66, 76, st, 0.86) + head(140, 78, st, 0.9) + head(76, 112, st, 0.62) + head(134, 122, st, 0.56)
    const a = l.at(1); const b = m.at(1)
    s += at(a.x, a.y, -10, 1, lf(40, C.leaf2)) + at(b.x, b.y, 12, 1, lf(37, C.leaf)) + at(100, 230, 0, 1, line('M0 0L0 14', 3) + lf(30, C.leaf))
    const dew = (x, y, k) => `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${7 * k}" ry="${6 * k}" fill="#CFEAF6"/>` + dot(x - 2 * k, y - 2 * k, 1.8 * k, '#fff')
    return s + dew(a.x - 1, a.y - 5, 1) + dew(b.x + 2, b.y - 4, 0.8) + dew(100, 226, 0.75)
  },
  yarrow () {
    const st = curve(100, 248, 103, 170, 100, 96); let s = st.draw(5, 4)
    ;[[0.1, 1, 62], [0.26, -1, 60], [0.42, 1, 52], [0.58, -1, 45], [0.74, 1, 34]].forEach(([t, d, L], i) => { s += on(st, t, d * 58, feather(L, 12, 11, i % 2 ? C.leaf2 : C.leaf, 1.7)) })
    const heads = [[44, 78], [58, 66], [74, 58], [90, 53], [106, 52], [122, 56], [138, 64], [152, 76], [54, 88], [70, 78], [86, 72], [102, 69], [118, 73], [134, 82], [78, 90], [96, 86], [114, 90]]
    const hubs = [[62, 98, 0.86], [84, 96, 1], [104, 94, 1], [126, 98, 0.9]]
    hubs.forEach(([x, y, t]) => { const p = st.at(t); s += line(`M${r(p.x)} ${r(p.y)}Q${r((p.x + x) / 2)} ${r(p.y)} ${x} ${y}`, 2.6) })
    heads.forEach(([x, y]) => { const h = hubs.reduce((q, z) => (Math.abs(z[0] - x) < Math.abs(q[0] - x) ? z : q)); s += line(`M${h[0]} ${h[1]}Q${r((h[0] + x) / 2)} ${r(h[1] - 6)} ${x} ${y}`, 1.7) })
    heads.forEach(([x, y], i) => { s += at(x, y, i * 31, 1, dot(0, 0, 4.5, C.lime) + petals(5, 10, 4.3, C.white) + dot(0, 0, 3.4, '#EBD9A0') + dot(-1, -1, 1, C.gold) + dot(1.2, 0.6, 1, C.gold)) })
    return s
  },
  chamomile () {
    const st = curve(100, 248, 95, 180, 100, 84); let s = ''
    const l = curve(...Object.values(st.at(0.34)).slice(0, 2), 66, 162, 52, 116); const rr = curve(...Object.values(st.at(0.46)).slice(0, 2), 130, 150, 144, 104); const lo = curve(...Object.values(st.at(0.16)).slice(0, 2), 136, 216, 152, 172)
    s += l.draw(3.4, 2.6) + rr.draw(3.4, 2.6) + lo.draw(3.2, 2.6) + st.draw(4.6, 3)
    ;[[st, 0.08, -60, 36], [st, 0.24, -52, 34], [st, 0.3, 54, 30], [st, 0.6, -46, 26], [st, 0.68, 48, 24], [l, 0.5, -50, 24], [rr, 0.5, 46, 24], [lo, 0.5, 50, 22]].forEach(([c, t, a, L], i) => { s += on(c, t, a, feather(L, 10, 6, i % 2 ? C.leaf2 : C.leaf, 1.3)) })
    const rays = (n = 15) => each(n, (i) => { const g = (i * 360) / n + 6; const f = 0.84 + 0.16 * Math.abs(Math.cos(g * RAD)); return `<path d="M-2.6 -5C-5.4 -13 -4.8 -23 -1.6 -25L0 -23.6L1.6 -25C4.8 -23 5.4 -13 2.6 -5Z" fill="${C.white}" transform="rotate(${r(g)}) scale(1 ${r(f)})"/>` })
    const head = rays() + dot(0, 0, 10, C.gold) + dot(-0.5, -1, 9.2, C.yellow) + each(12, (i) => dot(Math.cos(i * 2.4) * 2.3 * Math.sqrt(i), Math.sin(i * 2.4) * 2.3 * Math.sqrt(i) - 1, 1, C.gold))
    // One head is cut in half: the hollow cone is the mark that tells true chamomile.
    const cutHead = path('M-8 4Q0 9 8 4L3 9L-3 9Z', C.leaf) + [[-74, 25], [-98, 27], [-122, 22], [74, 25], [98, 27], [122, 22]].map(([a, L]) => at(a < 0 ? -4 : 4, 2, a, 1, path(`M-3 2L-4.5 ${-L * 0.6}Q-4 ${-L} 0 ${-L}Q4 ${-L} 4.5 ${-L * 0.6}L3 2Z`, C.white) + line(`M0 -9L0 ${-L * 0.8}`, 0.7, '#CFD8D2'))).join('') + path('M-11 5Q-10 -20 0 -22Q10 -20 11 5Q0 9 -11 5Z', C.yellow) + path('M-5.5 3Q-5 -12 0 -14Q5 -12 5.5 3Q0 5 -5.5 3Z', 'var(--h-hole)') + each(7, (i) => dot(-8 + i * 2.7, -9 - Math.sin((i / 6) * Math.PI) * 9, 1.1, C.gold))
    const top = st.at(1); s += at(top.x, top.y - 6, 0, 1.2, head)
    const a = l.at(1); const b = rr.at(1); const c = lo.at(1)
    return s + at(a.x, a.y - 4, -12, 1, head) + at(b.x, b.y - 4, 12, 1, head) + at(c.x, c.y - 7, 10, 1, cutHead)
  },
  calendula () {
    const st = curve(100, 248, 106, 170, 96, 82); const p = st.at(0.4); const br = curve(p.x, p.y, 142, 156, 150, 118); const q = st.at(0.62); const bd = curve(q.x, q.y, 70, 142, 60, 124)
    const lf = (L, f) => { const h = `C7 ${-L * 0.3} ${r(L * 0.27)} ${-L * 0.7} 4 ${-L}Q0 ${-L * 1.06} -4 ${-L}`; return path(`M0 2${h}C${r(-L * 0.27)} ${-L * 0.7} -7 ${-L * 0.3} 0 2Z`, f) + path(`M0 2C7 ${-L * 0.3} ${r(L * 0.27)} ${-L * 0.7} 4 ${-L}L0 ${-L}Z`, C.dim) + midrib(L) + line(`M0 ${-L * 0.4}l${r(L * 0.12)} -8M0 ${-L * 0.4}l${r(-L * 0.12)} -8M0 ${-L * 0.6}l${r(L * 0.14)} -8M0 ${-L * 0.6}l${r(-L * 0.14)} -8`, 0.9, C.vein) }
    let s = br.draw(4, 3.6) + bd.draw(3.6, 3) + st.draw(6, 5)
    ;[[0.07, 62, 64], [0.18, -62, 64], [0.32, 58, 50], [0.44, -56, 48], [0.74, 46, 34]].forEach(([t, a, L], i) => { s += on(st, t, a, lf(L, i % 2 ? C.leaf2 : C.leaf)) })
    s += on(br, 0.55, 50, lf(26, C.leaf2))
    const head = petals(24, 41, 4.3, C.deep, 0, 4) + petals(22, 39, 4.6, C.orange) + petals(20, 30, 4.2, '#F79A35', 0, 9) + petals(16, 21, 3.8, C.orange) + dot(0, 0, 10, '#8A4A1C') + each(14, (i) => `<g transform="rotate(${r(i * 25.7)})">${dot(0, -8, 1.8, C.gold)}</g>`) + dot(0, 0, 4.4, '#5E3114')
    const h = st.at(1); const b = br.at(1); const u = bd.at(1)
    s += at(u.x, u.y, u.a, 1, cup(9, 9) + path('M-9 0Q-7 -16 0 -18Q7 -16 9 0Z', C.leaf2) + path('M-5 -12L-3 -22L0 -16L3 -22L5 -12Z', C.orange))
    return s + at(b.x, b.y, 14, 1, cup(12, 12) + `<g transform="scale(.62)">${head}</g>`) + at(h.x, h.y - 6, 0, 1, head)
  },
  lemonbalm () {
    const st = curve(100, 248, 102, 150, 100, 46); let s = st.draw(6, 3.6)
    const rows = [[0.1, 50, 0], [0.3, 48, 1], [0.5, 42, 2], [0.69, 33, 2], [0.85, 24, 1]]
    rows.forEach(([t, L], i) => { [1, -1].forEach((d) => { s += on(st, t, d * 64, stalked(12, toothed(L, L * 0.46, 6, i % 2 ? C.leaf2 : C.leaf, 7))) }) })
    rows.forEach(([t, , n]) => { if (n) [1, -1].forEach((d) => { for (let i = 0; i < n + 1; i++) s += on(st, t + 0.004, d * (22 + i * 26), line('M0 0L0 -7', 1.6) + at(0, -5, 0, 1, path('M-2.6 1L-3 -6L3 -6L2.6 1Z', C.lime) + path('M-2.2 -5Q-3 -11 -5 -13Q0 -17 5 -13Q3 -11 2.2 -5Z', C.cream) + dot(0, -11.5, 1.2, C.pink))) }) })
    return s + on(st, 0.98, 22, toothed(20, 8, 5, C.leaf2)) + on(st, 0.98, -22, toothed(20, 8, 5, C.leaf)) + on(st, 1, 0, toothed(22, 10, 5, C.leaf2))
  },
  thyme () {
    const run = curve(14, 238, 96, 250, 188, 236); let s = run.draw(6, 4, C.brown)
    s += [0.2, 0.5, 0.78].map((t) => { const p = run.at(t); return line(`M${r(p.x)} ${r(p.y)}q-3 7 -8 10M${r(p.x)} ${r(p.y)}q3 7 7 11`, 1.8, C.brown) }).join('')
    ;[[0.12, -20, 70], [0.27, -9, 108], [0.43, -3, 142], [0.58, 5, 120], [0.73, 13, 92], [0.88, 24, 62]].forEach(([t, a, H], k) => {
      const p = run.at(t); let b = line(`M0 2L0 ${-H + 18}`, 2.8, C.brown)
      for (let q = 12; q < H - 26; q += 12) b += at(0, -q, 60, 1, lance(14, 4.6, C.leaf)) + at(0, -q, -60, 1, lance(14, 4.6, C.leaf2))
      b += `<ellipse cy="${-H + 14}" rx="9" ry="12" fill="${C.plum}"/>`
      for (let i = 0; i < 19; i++) { const R = 2.8 * Math.sqrt(i); b += at(Math.cos(i * 2.4) * R, -H + 13 + Math.sin(i * 2.4) * R * 1.25, i * 40, 1, petals(4, 5.4, 2.5, ['#CE86BE', C.lilac, C.mauve][(i + k) % 3]) + dot(0, 0, 0.9, '#fff')) }
      s += at(p.x, p.y, a, 1, b)
    })
    return s
  },
  elder () {
    const st = curve(100, 250, 106, 190, 100, 122); const p = st.at(0.62); const l = curve(p.x, p.y, 78, 168, 64, 164); const q = st.at(0.4); const m = curve(q.x, q.y, 124, 196, 140, 188)
    let s = l.draw(4.4, 3, C.brown) + m.draw(4.4, 3, C.brown) + st.draw(8, 5, C.brown) + on(st, 0.25, 40, line('M0 -3L2 -3', 1.4, C.cream)) + on(st, 0.5, 40, line('M0 -3L2 -3', 1.4, C.cream))
    const lf = (f) => (z) => toothed(z, z * 0.32, 7, f)
    s += on(l, 1, 6, pinnate(44, 2, lf(C.leaf), 28, 0.12)) + on(m, 1, -22, pinnate(44, 2, lf(C.leaf2), 28, 0.12)) + on(st, 0.12, -66, pinnate(50, 2, lf(C.leaf2), 26, 0.35))
    const hubs = [[46, 86], [72, 72], [100, 66], [128, 72], [154, 86]]
    hubs.forEach(([x, y]) => { s += line(`M100 124Q${r(100 + (x - 100) * 0.5)} ${y + 26} ${x} ${y}`, 2.6) })
    const fl = []; hubs.forEach(([x, y], h) => { for (let i = 0; i < 13; i++) { const R = 5.1 * Math.sqrt(i); fl.push([x + Math.cos(i * 2.4 + h) * R * 1.05, y - 5 + Math.sin(i * 2.4 + h) * R * 0.62, x, y]) } })
    fl.forEach(([x, y, hx, hy]) => { s += line(`M${hx} ${hy}L${r(x)} ${r(y)}`, 1.2) })
    fl.forEach(([x, y], i) => { s += at(x, y, i * 20, 1, petals(5, 6.4, 2.7, C.cream) + each(5, (k) => `<g transform="rotate(${72 * k + 36})">${dot(0, -3.4, 0.9, C.yellow)}</g>`) + dot(0, 0, 1.3, C.lime)) })
    return s
  },
  valerian () {
    const st = curve(100, 240, 98, 160, 100, 92); let s = line('M100 238Q86 246 72 256M100 238Q92 250 88 260M100 238Q104 250 108 260M100 238Q116 246 130 255', 3.2, C.brown) + path('M90 242Q92 232 100 232Q108 232 110 242Q100 248 90 242Z', C.brown) + st.draw(6, 4)
    ;[[0.12, 62], [0.42, 52], [0.72, 36]].forEach(([t, L], i) => { [1, -1].forEach((d) => { s += on(st, t, d * 60, pinnate(L, 5, (z) => lance(z, z * 0.2, i % 2 ? C.leaf : C.leaf2), L * 0.36, 0.2, 58)) }) })
    const hubs = [[64, 72], [82, 56], [100, 48], [118, 56], [136, 72], [100, 70]]
    hubs.forEach(([x, y]) => { s += line(`M100 94Q${r(100 + (x - 100) * 0.4)} ${y + 18} ${x} ${y}`, 2.4) })
    hubs.forEach(([x, y], h) => { for (let i = 0; i < 9; i++) { const R = 5 * Math.sqrt(i); s += at(x + Math.cos(i * 2.4 + h) * R, y - 2 + Math.sin(i * 2.4 + h) * R * 0.7, i * 33, 1, petals(5, 6.8, 2.9, (i + h) % 3 ? C.blush : C.pink) + dot(0, 0, 1.2, '#fff')) } })
    return s
  },
  linden () {
    const br = curve(8, 34, 90, 22, 188, 60); let s = br.draw(8, 5, C.brown)
    const lp = br.at(0.24); const rp = br.at(0.84); const mp = br.at(0.5); const tp = br.at(0.62)
    const l = curve(lp.x, lp.y, lp.x - 4, lp.y + 16, 46, 66); const q = curve(rp.x, rp.y, rp.x + 6, rp.y + 14, 160, 84); const u = curve(tp.x, tp.y, 130, 32, 134, 28)
    s += l.draw(2.8, 2.6) + q.draw(2.8, 2.6) + u.draw(2.6, 2.4) + at(46, 64, 186, 1, heartLeaf(1.02, C.leaf)) + at(160, 82, 172, 1, heartLeaf(0.86, C.leaf2)) + at(134, 30, 24, 1, heartLeaf(0.36, C.leaf2))
    s += [0.1, 0.38, 0.72, 0.95].map((t) => on(br, t, -40, path('M-3 0Q-3 -7 0 -9Q3 -7 3 0Z', C.red))).join('')
    // The flower stalk is joined to the pale bract down to its middle – that is the mark of linden.
    const st = curve(mp.x, mp.y, mp.x + 6, 90, 102, 170)
    s += at(mp.x + 3, 52, -2, 1, path('M0 0C17 22 18 74 2 104C-14 74 -15 22 0 0Z', '#D9E19E') + path('M0 0C17 22 18 74 2 104Z', C.dim) + line('M0 20Q8 30 10 44M0 20Q-7 30 -9 44M1 44Q8 54 10 66M1 44Q-7 54 -9 66', 0.9, C.olive)) + st.draw(2.4, 2.4, C.olive)
    ;[[74, 190], [84, 210], [102, 216], [121, 209], [130, 189]].forEach(([x, y], i) => { const c = curve(102, 168, (102 + x) / 2, 178, x, y); s += c.draw(2.2, 1.8, C.olive) + (i === 0 ? dot(x, y, 6.5, C.lime) + dot(x - 1.5, y - 1.5, 1.8, C.cream) : at(x, y, i * 14, 1, petals(5, 12, 4.2, C.cream) + each(14, (k) => `<g transform="rotate(${r(k * 25.7)})">${line('M0 0L0 -9.5', 0.7, C.gold) + dot(0, -9.5, 1.2, C.gold)}</g>`) + dot(0, 0, 2.8, C.lime))) })
    return s
  },
  stjohn () {
    const st = curve(100, 248, 102, 160, 100, 82); let s = ''
    const lf = (L, f) => lance(L, L * 0.27, f, true) + [0.28, 0.42, 0.56, 0.7].map((k) => dot(L * 0.1, -L * k, 1, C.vein) + dot(-L * 0.1, -L * k - 3, 1, C.vein)).join('')
    const mk = (t, x, y) => { const p = st.at(t); return curve(p.x, p.y, p.x + (x - p.x) * 0.3, (p.y + y) / 2 - 2, x, y) }
    const bs = [mk(0.44, 56, 106), mk(0.5, 146, 98), mk(0.74, 76, 62), mk(0.78, 126, 58)]
    bs.forEach((b, i) => { s += b.draw(3, 2.2); [0.4, 0.66].forEach((t) => [1, -1].forEach((d) => { s += on(b, t, d * 52, lance(15, 4, i % 2 ? C.leaf : C.leaf2)) })) })
    s += st.draw(5.5, 3.4)
    ;[[0.06, 42], [0.19, 40], [0.32, 36], [0.46, 30], [0.62, 24]].forEach(([t, L], i) => { [1, -1].forEach((d) => { s += on(st, t, d * 66, lf(L, i % 2 ? C.leaf : C.leaf2)) }) })
    const fl = each(5, (i) => `<g transform="rotate(${72 * i})"><path d="M0 0C-8 -7 -10 -17 -4 -23Q4 -24 7 -15Q6 -6 0 0Z" fill="${C.yellow}"/>${dot(-5.5, -18, 0.9, '#5B3A1A')}${dot(-6.5, -13, 0.9, '#5B3A1A')}${dot(-2, -21.5, 0.9, '#5B3A1A')}</g>`) + each(20, (i) => `<g transform="rotate(${18 * i})">${line(`M0 0L0 ${i % 2 ? -13 : -10}`, 0.8, C.gold) + dot(0, i % 2 ? -13 : -10, 1.3, C.gold)}</g>`) + dot(0, 0, 3, C.lime)
    ;[[bs[0], 1], [bs[1], 1], [bs[2], 0.9], [bs[3], 0.9], [st, 1.12]].forEach(([c, k], i) => { const p = c.at(1); s += at(p.x, p.y, i * 19, k, fl) })
    return s
  },
  bilberry () {
    const main = curve(100, 250, 94, 200, 70, 150); const a = curve(70, 150, 54, 116, 60, 62); const p = main.at(0.45); const b = curve(p.x, p.y, 128, 172, 134, 60); const q = main.at(0.8); const c = curve(q.x, q.y, 104, 132, 96, 84); const w = b.at(0.42); const d = curve(w.x, w.y, 150, 146, 168, 108)
    let s = main.draw(6, 4, C.leaf); [a, b, c, d].forEach((x) => { s += x.draw(4, 2, C.leaf) })
    const put = [[a, 0.2, -1], [a, 0.45, 1], [a, 0.7, -1], [b, 0.2, 1], [b, 0.44, -1], [b, 0.62, 1], [b, 0.8, -1], [c, 0.35, 1], [c, 0.65, -1], [d, 0.4, -1], [d, 0.7, 1], [main, 0.3, -1]]
    const berry = line('M0 -9L0 1', 2) + dot(0, 8, 9.6, '#2C3767') + dot(-0.5, 7.5, 9, '#3F4D86') + `<path d="M-6 5A7 7 0 0 1 1 1" fill="none" stroke="#A9B6DC" stroke-width="2.2" stroke-linecap="round"/>` + `<path d="M-3 14.5L-1.5 12.5L0 14L1.5 12.5L3 14.5Q0 17 -3 14.5Z" fill="#1B2350"/>`
    put.forEach(([x, t, k], i) => { s += on(x, t, k * 58, toothed(30, 10, 7, i % 2 ? C.leaf : C.leaf2)) })
    ;[a, b, c, d].forEach((x, i) => { s += on(x, 1, 0, toothed(26, 9, 7, i % 2 ? C.leaf : C.leaf2)) })
    ;[[a, 0.32], [a, 0.6], [b, 0.32], [b, 0.54], [b, 0.72], [c, 0.5], [d, 0.55], [main, 0.62]].forEach(([x, t]) => { const g = x.at(t); s += at(g.x, g.y + 7, 0, 1, berry) })
    return s
  },
  juniper () {
    const st = curve(100, 250, 97, 160, 102, 52); const mk = (t, x, y) => { const p = st.at(t); return curve(p.x, p.y, p.x + (x - p.x) * 0.55, p.y - 8, x, y) }
    const tw = [[mk(0.14, 40, 158), 1], [mk(0.2, 162, 152), 1], [mk(0.36, 56, 104), 1], [mk(0.42, 148, 98), 1], [mk(0.62, 74, 66), 1], [mk(0.66, 130, 62), 1]]
    let s = ''
    const dress = (c, from, L) => { let b = ''; const n = L; for (let i = 0; i < n; i++) { const t = from + ((1 - from) * i) / n; [[52, 15], [-52, 15], [10, 14]].forEach(([a, l], k) => { b += on(c, t, a, path(`M-2 1L0 ${-l}L2 1Z`, k === 2 ? C.leaf2 : C.leaf)) }) } return b + on(c, 1, 0, path('M-2.2 1L0 -17L2.2 1Z', C.leaf2)) }
    tw.forEach(([c]) => { s += c.draw(4, 2, C.brown) + dress(c, 0.2, 9) })
    s += st.draw(9, 3, C.brown) + dress(st, 0.34, 13)
    const cone = (g) => dot(0, 0, 7.4, g ? '#7F9A5C' : '#2F3C6E') + dot(-0.6, -0.6, 6.7, g ? '#9DB776' : '#4A5A92') + line('M-2.2 1.5L0 -0.5L2.2 1.5M0 -0.5L0 -3', 1, g ? '#6F8850' : '#2F3C6E') + (g ? '' : `<path d="M-5 -2A5.4 5.4 0 0 1 -1 -5.4" fill="none" stroke="#B9C5E6" stroke-width="1.8" stroke-linecap="round"/>`)
    ;[[tw[0][0], 0.45], [tw[0][0], 0.7], [tw[1][0], 0.5], [tw[1][0], 0.76], [tw[2][0], 0.5], [tw[2][0], 0.74], [tw[3][0], 0.45], [tw[3][0], 0.72], [tw[4][0], 0.55], [tw[5][0], 0.6], [st, 0.8]].forEach(([c, t], i) => { const p = c.at(t); s += at(p.x + (i % 2 ? 4 : -4), p.y + 3, 0, 1, cone(i % 4 === 3)) })
    return s
  },
  arnica () {
    let s = ''
    ;[[-82, 0], [82, 1], [-46, 1], [48, 0]].forEach(([a, f]) => { s += at(100, 245, a, 1, arched(68, 16, 2, f ? C.leaf : C.leaf2)) })
    const st = curve(100, 244, 104, 160, 98, 84); const p = st.at(0.56); const br = curve(p.x, p.y, 142, 158, 150, 118)
    s += br.draw(4, 3.2) + st.draw(5.5, 4.2)
    s += [0.34, 0.56].map((t, i) => [1, -1].map((d) => on(st, t, d * 54, lance(40 - i * 10, 8 - i * 2, i ? C.leaf2 : C.leaf))).join('')).join('')
    s += each(12, (i) => { const q = st.at(0.62 + i * 0.03); return line(`M${r(q.x)} ${r(q.y)}l${i % 2 ? 4.5 : -4.5} -1.5`, 0.8, C.stem2) })
    const ray = each(17, (i) => `<path d="M-3 -6L-5.2 ${-34 - (i % 3) * 5}l2.6 -4l2.6 3l2.6 -3l2.6 4L3 -6Z" fill="${['#F8A51D', C.yellow, '#F2930F'][i % 3]}" transform="rotate(${r(i * 21.2 + (i % 4) * 3)})"/>`) + each(17, (i) => `<g transform="rotate(${r(i * 21.2 + (i % 4) * 3)})">${line('M0 -14L0 -30', 0.7, C.gold)}</g>`)
    const head = ray + dot(0, 0, 13.5, C.deep) + dot(0, 0, 12.2, C.gold) + each(24, (i) => dot(Math.cos(i * 2.4) * 2.1 * Math.sqrt(i), Math.sin(i * 2.4) * 2.1 * Math.sqrt(i), 1.4, i % 2 ? '#8A4A1C' : C.yellow))
    const h = st.at(1); const b = br.at(1)
    return s + at(b.x, b.y, 16, 1, cup(9, 11) + `<g transform="scale(.56)">${head}</g>`) + at(h.x, h.y - 6, 0, 1, head)
  },
  gentian () {
    const st = curve(100, 249, 100, 150, 100, 38); let s = st.draw(7.5, 5)
    const rows = [[0.07, 72, 74], [0.25, 62, 68], [0.44, 50, 62], [0.62, 41, 58], [0.78, 32, 54], [0.9, 24, 48]]
    const fl = petals(5, 14, 3, C.gold, 0, 36) + petals(5, 15, 2.8, C.yellow) + dot(0, 0, 2.4, C.gold)
    rows.forEach(([t, L, a], i) => {
      [1, -1].forEach((d) => { s += on(st, t, d * a, arched(L, L * 0.3, 3, i % 2 ? C.leaf : C.leaf2)) })
      if (i > 1) { const p = st.at(t); [-25, 25, -15, 15, -5, 5].forEach((dx, k) => { const y = p.y - 11 + Math.abs(dx) * 0.28; s += line(`M${r(p.x)} ${r(p.y)}L${r(p.x + dx * (1.1 - i * 0.07))} ${r(y)}`, 2.2) + at(p.x + dx * (1.1 - i * 0.07), y, k * 25, 1, fl) }) }
    })
    const t = st.at(1); return s + [[-9, 4], [9, 4], [0, -4]].map(([dx, dy], i) => line(`M${r(t.x)} ${r(t.y + 6)}L${r(t.x + dx)} ${r(t.y + dy)}`, 2.4) + at(t.x + dx, t.y + dy, i * 30, 1, fl)).join('')
  },
  icelandmoss () {
    // Curled ribbons that fork like antlers; the paler side shows on every other one.
    const M = ['var(--h-moss)', 'var(--h-moss2)']
    const rib = (x, y, a, L, w, d, k) => {
      const bend = (k % 2 ? 1 : -1) * 10; const c = curve(x, y, x + Math.sin((a - bend) * RAD) * L * 0.55, y - Math.cos((a - bend) * RAD) * L * 0.55, x + Math.sin(a * RAD) * L, y - Math.cos(a * RAD) * L); const e = c.at(1)
      let s = c.draw(w, w * 0.86, M[(d + k) % 2]) + each(4, (i) => { const p = c.at(0.2 + i * 0.22); const q = Math.cos(p.a * RAD) * w * 0.46; const z = Math.sin(p.a * RAD) * w * 0.46; return line(`M${r(p.x + q)} ${r(p.y + z)}l${r(q * 0.55)} ${r(z * 0.55 - 1.5)}M${r(p.x - q)} ${r(p.y - z)}l${r(-q * 0.55)} ${r(-z * 0.55 - 1.5)}`, 0.9, M[(d + k) % 2]) })
      if (d === 0) return s + [-26, 26].map((o) => at(e.x, e.y, e.a + o, 1, path(`M${-w * 0.42} 1Q${-w * 0.7} -7 -1 -12L1 -12Q${w * 0.7} -7 ${w * 0.42} 1Z`, M[(d + k) % 2]))).join('')
      const p = c.at(0.55); s += dot(p.x, p.y, w * 0.16, 'var(--h-moss3)')
      return s + rib(e.x, e.y, e.a - 25, L * 0.8, w * 0.8, d - 1, k) + rib(e.x, e.y, e.a + 27, L * 0.74, w * 0.8, d - 1, k + 1)
    }
    return path('M52 248Q56 226 100 226Q144 226 150 248Q100 257 52 248Z', M[1]) + rib(78, 240, -30, 32, 13, 2, 0) + rib(124, 240, 30, 32, 13, 2, 1) + rib(88, 238, -9, 50, 15, 2, 1) + rib(114, 238, 12, 47, 15, 2, 0) + rib(66, 243, -58, 26, 11, 1, 1) + rib(136, 243, 58, 26, 11, 1, 0) + rib(101, 243, 1, 34, 15, 2, 1)
  },
  rosehip () {
    const st = curve(26, 252, 34, 92, 164, 50); let s = ''
    const tw = [[0.38, 104, 178], [0.55, 128, 140], [0.72, 160, 124]].map(([t, x, y]) => { const p = st.at(t); return curve(p.x, p.y, (p.x + x) / 2 + 12, p.y - 2, x, y) })
    tw.forEach((c) => { s += c.draw(4, 2.6, C.brown) })
    s += st.draw(8, 4, C.brown)
    ;[[0.1, 1], [0.2, -1], [0.3, 1], [0.44, -1], [0.62, 1], [0.8, -1], [0.9, 1]].forEach(([t, d]) => { s += on(st, t, d * 90, path('M-6 1Q-1 -4 -5 -13Q4 -9 5 1Z', '#A5523F')) })
    const lf = (f) => (z) => toothed(z, z * 0.36, 7, f)
    s += on(st, 0.26, -58, pinnate(44, 2, lf(C.leaf), 25, 0.35)) + on(st, 0.52, -62, pinnate(44, 2, lf(C.leaf2), 25, 0.35)) + on(st, 0.76, -54, pinnate(40, 2, lf(C.leaf), 23, 0.35)) + on(st, 0.16, 62, pinnate(42, 2, lf(C.leaf2), 24, 0.35))
    const hip = line('M0 -10L0 3', 2.2, C.brown) + path('M0 0C11 0 13 12 9 22Q5 29 0 29Q-5 29 -9 22C-13 12 -11 0 0 0Z', C.red) + path('M0 0C11 0 13 12 9 22Q5 29 0 29Z', C.dim) + `<path d="M-5 7Q-7 13 -5 19" fill="none" stroke="#F4A0A8" stroke-width="2.4" stroke-linecap="round"/>` + line('M0 27l-6 8M0 27l-2 9M0 27l3 9M0 27l7 7', 1.7, C.brown)
    tw.forEach((c, i) => { [[0.62, 1], [1, 0]].forEach(([t]) => { const p = c.at(t); s += at(p.x, p.y + 8, (i - 1) * -5, 1, hip) }) })
    const e = st.at(1); return s + at(e.x, e.y, 0, 1, line('M0 0L6 2', 3) + heartPetals(5, 26, '#EBA0B5', 6) + heartPetals(5, 23, '#F7C6D3', 6) + each(16, (i) => `<g transform="rotate(${r(22.5 * i)})">${line('M0 0L0 -9.5', 0.8, C.gold) + dot(0, -9.5, 1.4, C.gold)}</g>`) + dot(0, 0, 3.4, C.lime))
  },
  hellebore () {
    const st = curve(100, 250, 101, 150, 100, 30); let s = ''
    const lf = (L, f) => { const h = `C${r(L * 0.44)} ${r(-L * 0.16)} ${r(L * 0.38)} ${r(-L * 0.72)} 0 ${-L}`; return path(`M-6 5L6 5${h}C${r(-L * 0.38)} ${r(-L * 0.72)} ${r(-L * 0.44)} ${r(-L * 0.16)} -6 5Z`, f) + path(`M0 5L6 5${h}Z`, C.dim) + each(7, (i) => line(`M0 -2Q${r((i - 3) * L * 0.105)} ${r(-L * 0.45)} 0 ${r(-L * 0.94)}`, 1.4, C.vein)) }
    ;[[0.93, 26, 24, 12], [0.84, -34, 34, 16], [0.76, 38, 36, 18], [0.68, -44, 40, 18], [0.6, 44, 38, 18]].forEach(([t, a, L]) => { const p = st.at(t); const e = { x: p.x + Math.sin(a * RAD) * L, y: p.y - Math.cos(a * RAD) * L }; const c = curve(p.x, p.y, p.x + Math.sin(a * 1.5 * RAD) * L * 0.5, p.y - Math.cos(a * 1.5 * RAD) * L * 0.5, e.x, e.y); s += c.draw(3, 2); [0.25, 0.45, 0.65, 0.85, 1].forEach((k, i) => { const g = c.at(k); s += at(g.x + (i % 2 ? 2 : -2), g.y, i * 31, 1, petals(6, 8.6, 2.7, '#C6D292') + petals(6, 5, 1.2, C.olive) + dot(0, 0, 2, C.olive)) }) })
    s += st.draw(8.5, 4) + [0.94, 1].map((k, i) => { const g = st.at(k); return at(g.x, g.y, i * 30, 1, petals(6, 9, 2.8, '#C6D292') + petals(6, 5, 1.2, C.olive) + dot(0, 0, 2, C.olive)) }).join('')
    ;[[0.04, 1, 78, 62], [0.13, -1, 76, 60], [0.23, 1, 66, 56], [0.33, -1, 58, 52], [0.43, 1, 48, 48], [0.52, -1, 38, 44]].forEach(([t, d, L, a], i) => { s += on(st, t, d * a, lf(L, i % 2 ? C.leaf : C.leaf2)) })
    return s
  },
  belladonna () {
    const st = curve(100, 250, 97, 200, 100, 150); const a = curve(100, 152, 70, 130, 50, 76); const b = curve(100, 152, 126, 128, 148, 62); const c = curve(100, 152, 98, 120, 102, 92)
    let s = a.draw(5, 3) + b.draw(5, 3) + c.draw(4.4, 3) + st.draw(8, 5.5)
    ;[[st, 0.2, 68, 60, 1], [st, 0.42, -68, 58, 0], [st, 0.8, 74, 40, 0], [a, 0.36, -62, 42, 1], [a, 0.66, 52, 32, 0], [b, 0.4, 60, 42, 0], [b, 0.7, -50, 30, 1], [b, 1, 14, 34, 0], [a, 1, -16, 32, 1]].forEach(([k, t, d, L, f]) => { s += on(k, t, d, stalked(5, arched(L, L * 0.3, 1, f ? C.leaf : C.leaf2))) })
    const bell = path('M-6 -1L6 -1Q12 14 11 26L6 23L0 27L-6 23L-11 26Q-12 14 -6 -1Z', C.purple) + path('M0 -1L6 -1Q12 14 11 26L6 23L0 27Z', C.dim) + line('M-5 5Q-7 13 -7 21M0 5L0 23', 1, C.plum) + path('M-9 3L-7 -4Q0 -8 7 -4L9 3L4 1L0 5L-4 1Z', C.leaf)
    const hang = (k, t, dx, dy, body) => { const p = k.at(t); const q = curve(p.x, p.y, p.x + dx, p.y - 2, p.x + dx, p.y + dy); return q.draw(2.6, 2.2) + at(p.x + dx, p.y + dy, 0, 1, body) }
    s += hang(a, 0.2, -18, 16, bell) + hang(b, 0.2, 18, 18, bell)
    const berry = petals(5, 27, 6.6, '#7DA85A', 0, 36) + each(5, (i) => `<g transform="rotate(${72 * i + 36})">${line('M0 -12L0 -24', 1, C.leaf)}</g>`) + dot(0, 0, 14, '#0F0D15') + dot(-1, -1, 12.5, '#22202C') + `<ellipse cx="-5" cy="-6" rx="4" ry="2.8" fill="#fff" opacity=".9" transform="rotate(-30 -5 -6)"/>`
    const sit = (k, t, dx, dy, z) => { const p = k.at(t); return line(`M${r(p.x)} ${r(p.y)}L${r(p.x + dx)} ${r(p.y + dy)}`, 3) + at(p.x + dx, p.y + dy, 0, z, berry) }
    return s + sit(c, 1, 0, -8, 1.1) + sit(a, 0.86, 14, -10, 0.9)
  },
  foxglove () {
    let s = ''
    ;[[-82, 0], [84, 1], [-52, 1], [54, 0]].forEach(([a, f]) => { s += at(100, 246, a, 1, lance(66, 10, f ? C.leaf : C.leaf2)) })
    const st = curve(100, 247, 102, 150, 99, 22); s += st.draw(6, 3.4, '#74496F')
    ;[[0.1, 54, 40], [0.17, -54, 40], [0.24, 50, 32], [0.3, -50, 30]].forEach(([t, a, L], i) => { s += on(st, t, a, lance(L, 6.5, i % 2 ? C.leaf : C.leaf2)) })
    const bell = path('M-3 1Q-14 -8 -12 -20Q-9 -28 0 -27Q9 -28 12 -20Q14 -8 3 1Z', '#D9C78F') + path('M0 1L3 1Q14 -8 12 -20Q9 -28 0 -27Z', C.dim) + line('M-6 -9Q-8 -15 -6 -22M0 -6L0 -23M6 -9Q8 -15 6 -22M-6 -13l5 -3M6 -13l-5 -3', 1.1, '#8C5A7E') + path('M-11 -20Q-9 -40 0 -40Q9 -40 11 -20Q0 -28 -11 -20Z', C.white) + path('M-6 2L-7 -9L-3 -4L0 -10L3 -4L7 -9L6 2Z', C.leaf)
    for (let i = 0; i < 9; i++) { const t = 0.38 + i * 0.062; const k = 1.02 - i * 0.07; const d = i % 2 ? 1 : -1; s += on(st, t, d * 104, bell, k) + on(st, t + 0.03, -d * 96, bell, k * 0.92) }
    return s + [0.94, 0.97].map((t, i) => on(st, t, i ? 46 : -46, path('M-3 1Q-6 -8 0 -13Q6 -8 3 1Z', C.leaf2))).join('') + on(st, 0.985, 0, path('M-3 1Q-5 -9 0 -15Q5 -9 3 1Z', C.leaf2))
  },
  autumncrocus () {
    const tep = (L, W, f) => path(`M0 1C${W} ${-L * 0.3} ${W} ${-L * 0.72} 0 ${-L}C${-W} ${-L * 0.72} ${-W} ${-L * 0.3} 0 1Z`, f) + line(`M0 -6L0 ${-L * 0.82}M-3 -8Q-4.5 ${-L * 0.45} -2 ${-L * 0.76}M3 -8Q4.5 ${-L * 0.45} 2 ${-L * 0.76}`, 0.8, '#A97BC0')
    const fl = (x, y, a, h, k) => { const c = curve(100 + x * 0.35, 246, 100 + x * 0.6, 220, 100 + x, 246 - h); const p = c.at(1); return c.draw(7 * k, 8 * k, '#EFE3F3') + at(p.x, p.y, a, k, [-40, 40].map((g) => at(0, 0, g, 1, tep(54, 12, '#B98BD0'))).join('') + at(0, 0, 0, 1, tep(58, 13, '#C39AD8')) + each(3, (i) => line(`M0 0L${(i - 1) * 8} -34`, 1.8, C.cream) + `<ellipse cx="${(i - 1) * 8}" cy="-36" rx="2" ry="4.4" fill="${C.gold}"/>`) + [-20, 20].map((g) => at(0, 2, g, 1, tep(52, 12, '#DDBFEA'))).join('')) }
    return fl(-44, 0, -14, 72, 0.86) + fl(46, 0, 14, 84, 0.92) + fl(0, 0, 0, 118, 1.15) + path('M58 249Q74 234 100 236Q128 233 144 249Q100 256 58 249Z', C.brown) + line('M70 246q8 -5 16 -5M108 242q12 0 20 4', 1.2, C.cream)
  },
  stardew () {
    let s = '<g class="halo"><circle cx="100" cy="96" r="78" fill="#F7E8A6" opacity=".16"/><circle cx="100" cy="96" r="54" fill="#F7E8A6" opacity=".22"/></g>'
    s += path('M38 248Q34 214 66 208Q100 192 138 208Q168 216 162 248Q100 256 38 248Z', '#5E6E82') + path('M100 200Q122 200 138 208Q168 216 162 248Q130 252 100 252Z', C.dim) + path('M66 208Q100 192 138 208Q120 218 102 216Q82 218 66 208Z', '#90A1B5') + line('M100 210L95 222L103 232L98 246', 2, '#3E4C5E')
    const st = curve(100, 212, 94, 170, 100, 108); s += st.draw(5, 4, '#8FB8BE') + on(st, 0.2, 62, lance(34, 8, '#9FC7CB')) + on(st, 0.36, -62, lance(32, 8, '#86B0B8')) + on(st, 0.55, 54, lance(22, 5, '#9FC7CB'))
    const pt = (R, f, o) => each(8, (i) => `<g transform="rotate(${45 * i + o})">${path(`M0 0C${R * 0.23} ${-R * 0.28} ${R * 0.23} ${-R * 0.7} 0 ${-R}C${-R * 0.23} ${-R * 0.7} ${-R * 0.23} ${-R * 0.28} 0 0Z`, f) + line(`M0 -10L0 ${-R * 0.8}`, 1, '#A9BBD3')}</g>`)
    return s + at(100, 96, 0, 1, pt(52, '#B9C9E2', 22.5) + pt(62, '#EDF3FB', 0) + each(12, (i) => `<g transform="rotate(${30 * i})">${line('M0 -8L0 -17', 1.2, '#F0CF62') + dot(0, -18, 1.8, '#FFE98F')}</g>`) + dot(0, 0, 11, '#FFE07A') + dot(-1, -2, 6.5, '#FFFBE2'))
  }
}

const aerial = new Set(['linden', 'rosehip'])
const cache = new Map()
export const HERB_ART_IDS = Object.keys(P)
/** The bare drawing, for use inside a scene. */
export const herbGroup = (id) => { if (!cache.has(id)) cache.set(id, P[id]()); return cache.get(id) }
export const herbSvg = (id) => `<svg viewBox="-9 0 218 262" aria-hidden="true" focusable="false">${aerial.has(id) ? '' : ground}<g class="hcut">${herbGroup(id)}</g></svg>`
