<!--
  中野の夜空に上がる祝いの花火。
  - 文字は DOM にあり、動かない場面（一覧、次スライドのプレビュー、印刷、動きを減らす設定）では最初から読める
  - 花火は canvas。このスライドを表示している間だけ動き、離れたら止まる
  - 最初の一発の火の粉が集まって「中野.dev」の文字になる。文言を変えるときは NAME と MESSAGE を直す
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsSlideActive, useNav, useSlideContext } from '@slidev/client'

const NAME = '中野.dev'
const MESSAGE = '初イベント、おめでとうございます！'

const root = ref<HTMLElement>()
const nameEl = ref<HTMLElement>()
const msgEl = ref<HTMLElement>()
const fxEl = ref<HTMLCanvasElement>()
const bloomEl = ref<HTMLCanvasElement>()
const glowEl = ref<HTMLElement>()
const litEl = ref<SVGGElement>()
const playing = ref(false)
const stage = ref(2)

const { $renderContext } = useSlideContext()
const { isPrintMode } = useNav()
const isActive = useIsSlideActive()
const shouldPlay = computed(() =>
  isActive.value && !isPrintMode.value && ['slide', 'presenter'].includes($renderContext.value))

// ---------- 街並み（決まった乱数で毎回同じ形にする） ----------
function lcg(seed: number) {
  return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296
}
const f = (n: number) => n.toFixed(1)
const town = (() => {
  const r = lcg(11)
  let far = '', near = '', warm = '', cool = ''
  for (let x = -6; x < 980;) {
    const w = 26 + r() * 34
    const h = 30 + r() * 54
    far += `M${f(x)} 150V${f(150 - h)}h${f(w)}V150z`
    if (r() < 0.4) far += `M${f(x + 4)} ${f(150 - h)}v-5h${f(6 + r() * 8)}v5z`
    for (let wy = 150 - h + 6; wy < 130; wy += 7) {
      for (let wx = x + 4; wx < x + w - 5; wx += 6) {
        const q = r()
        if (q < 0.2) warm += `M${f(wx)} ${f(wy)}h2.4v3.2h-2.4z`
        else if (q < 0.24) cool += `M${f(wx)} ${f(wy)}h2.4v3.2h-2.4z`
      }
    }
    x += w + r() * 5
  }
  for (let x = -10; x < 980;) {
    const w = 26 + r() * 52
    const top = 132 - r() * 26
    near += `M${f(x)} 150V${f(top)}h${f(w)}V150z`
    const q = r()
    if (q < 0.3) near += `M${f(x + 5)} ${f(top)}v-4h${f(7 + r() * 9)}v4z`
    else if (q < 0.45) near += `M${f(x + w / 2)} ${f(top)}v-${f(6 + r() * 7)}h.9V${f(top)}z`
    x += w - 1
  }
  return { far, near, warm, cool }
})()
// 中野サンプラザ（三角の塔、低層部、屋上の塔屋）
const SUNPLAZA = 'M664 136L700 30h32l36 106zM648 136v-11h136v11zM708 30v-7h16v7z'
const stars = (() => {
  const r = lcg(5)
  return Array.from({ length: 70 }, () => ({ x: r() * 980, y: r() * 330, r: 0.4 + r() * 0.7, o: 0.2 + r() * 0.6, d: r() * 4 }))
})()

// ---------- 花火 ----------
type RGB = [number, number, number]
interface Shell {
  n: number, pos: Float32Array, vel: Float32Array, die: Float32Array, hist: Float32Array[]
  age: number, ttl: number, drag: number, grav: number, width: number, trail: number, tick: number
  c0: RGB, c1: RGB, twinkle: boolean, ember: boolean
}
interface Dust { x: number, y: number, vx: number, vy: number, age: number, ttl: number, grav: number, size: number }
interface Rocket { x0: number, y0: number, x1: number, y1: number, t: number, dur: number, sway: number, tail: number[], burst: () => void }
interface Glyph { x: number, y: number, vx: number, vy: number, tx: number, ty: number, delay: number, size: number }

const DPR = 2
const GOLD: RGB = [255, 196, 96]
// 紅、緑、青、金、紫、桃、橙、銀
const COLORS: RGB[] = [[255, 56, 48], [56, 232, 110], [64, 150, 255], [255, 200, 84], [172, 98, 255], [255, 84, 168], [255, 136, 44], [226, 238, 255]]
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const pick = <T,>(a: T[]) => a[(Math.random() * a.length) | 0]
const css = (c: RGB, hot = 0) => `rgb(${c.map(v => Math.round(v + (255 - v) * hot)).join(' ')})`

let W = 980
let H = 552
let ctx: CanvasRenderingContext2D
let bctx: CanvasRenderingContext2D
let raf = 0
let run = 0
let last = 0
let clock = 0
let flash = 0
let nextShow = Infinity
let nextMine = Infinity
let burstAt = 0
let shells: Shell[] = []
let dust: Dust[] = []
let rockets: Rocket[] = []
let glyphs: Glyph[] = []
let events: { t: number, fn: () => void }[] = []
const off = new Uint8Array(512)

function at(t: number, fn: () => void) {
  events.push({ t, fn })
  events.sort((a, b) => a.t - b.t)
}

function light(x: number, y: number, c: RGB, power: number) {
  flash = Math.min(1, flash + power)
  const s = root.value!.style
  s.setProperty('--fc', c.join(' '))
  s.setProperty('--fx', `${(x / W) * 100}%`)
  s.setProperty('--fy', `${(y / H) * 100}%`)
}

// 球の表面に均等に置いた点を平面に写す。円の縁が濃く、奥行きのある開き方になる
function shell(x: number, y: number, o: Partial<Shell> & { n: number, speed: number, c0: RGB, ttl: number }) {
  const n = o.n
  const pos = new Float32Array(n * 2)
  const vel = new Float32Array(n * 2)
  const die = new Float32Array(n)
  const tilt = rand(0, Math.PI)
  const spin = rand(0, Math.PI * 2)
  for (let i = 0; i < n; i++) {
    const z = 1 - (2 * (i + 0.5)) / n
    const rr = Math.sqrt(1 - z * z)
    const th = i * 2.399963 + spin
    const v = o.speed * rand(0.93, 1)
    pos[i * 2] = x
    pos[i * 2 + 1] = y
    vel[i * 2] = rr * Math.cos(th) * v
    vel[i * 2 + 1] = (rr * Math.sin(th) * Math.cos(tilt) - z * Math.sin(tilt)) * v
    die[i] = o.ttl * rand(0.78, 1)
  }
  shells.push({ age: 0, tick: 0, drag: 2.3, grav: 34, width: 1.7, trail: 12, c1: o.c0, twinkle: false, ember: false, ...o, pos, vel, die, hist: [] })
}

type Kind = 'kiku' | 'shin' | 'botan' | 'yanagi' | 'senrin'
function burst(kind: Kind, x: number, y: number, R: number, c: RGB = pick(COLORS)) {
  if (kind === 'kiku' || kind === 'shin') {
    // 菊。4 割は途中で色が変わる（変化菊）
    shell(x, y, { n: Math.round(140 + R * 1.4), speed: R * 2.3, c0: c, c1: Math.random() < 0.4 ? pick(COLORS) : c, ttl: 1.6 + R / 220, twinkle: Math.random() < 0.35 })
    // 芯入り
    if (kind === 'shin') shell(x, y, { n: 80, speed: R * 0.95, c0: c === COLORS[3] ? COLORS[0] : COLORS[3], ttl: 1.4, trail: 6 })
  }
  else if (kind === 'botan') {
    // 牡丹。尾を引かない光の点
    shell(x, y, { n: Math.round(120 + R), speed: R * 2.6, drag: 2.6, c0: c, ttl: 1.3, trail: 2, width: 2.4 })
  }
  else if (kind === 'yanagi') {
    // 枝垂れ柳。金の火の粉を残しながら長く垂れる
    c = GOLD
    shell(x, y, { n: 110, speed: R * 1.5, drag: 1.5, grav: 62, width: 1.3, trail: 10, c0: GOLD, ttl: 3.2, twinkle: true, ember: true })
  }
  else {
    // 千輪。小さな花が時間差でたくさん開く
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2)
      const d = rand(0.15, 1) * R
      const cc = pick(COLORS)
      at(clock + rand(0.05, 0.55), () => {
        shell(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, { n: 46, speed: 70, c0: cc, ttl: 0.9, trail: 4, twinkle: true })
        light(x, y, cc, 0.12)
      })
    }
    return
  }
  light(x, y, c, 0.25 + R / 260)
}

function launch(x1: number, y1: number, fn: () => void, dur = rand(0.7, 0.95), x0 = x1 + rand(-45, 45)) {
  rockets.push({ x0, y0: H - 60, x1, y1, t: 0, dur, sway: rand(-6, 6), tail: [], burst: fn })
}

function launchRandom() {
  if (shells.reduce((n, s) => n + s.n, 0) > 4200) return
  const q = Math.random()
  // 文字の真後ろを避けて、上と左右で開かせる
  const top = q < 0.45
  const x = top ? rand(100, 880) : rand(60, 170)
  const y = top ? rand(62, 112) : rand(130, 300)
  const R = top ? rand(78, 112) : rand(95, 140)
  const k = Math.random()
  const kind: Kind = k < 0.42 ? 'kiku' : k < 0.64 ? 'shin' : k < 0.8 ? 'botan' : k < 0.9 ? 'yanagi' : 'senrin'
  const c = pick(COLORS)
  // 左右は対で上げることがある
  const xs = top ? [x] : Math.random() < 0.35 ? [x, W - x] : [q < 0.725 ? x : W - x]
  for (const px of xs) launch(px, y, () => burst(kind, px, y, R, c))
}

// スターマイン：扇形の連発、文字を囲む大玉、最後に大きな柳
function starmine() {
  const c = pick(COLORS)
  for (let i = 0; i < 7; i++) {
    const x = 100 + i * 130
    const y = 122 - Math.sin((i / 6) * Math.PI) * 54
    at(clock + i * 0.12, () => launch(x, y, () => burst(i % 2 ? 'botan' : 'kiku', x, y, 78, i % 2 ? COLORS[7] : c), 0.75, 490 + (i - 3) * 34))
  }
  at(clock + 1.0, () => launch(490, 170, () => burst('shin', 490, 170, 215, c), 0.9, 490))
  at(clock + 2.3, () => launch(490, 100, () => burst('yanagi', 490, 100, 170), 0.9, 490))
}

// 「中野.dev」の文字の形に並ぶ点を、DOM の文字と同じ位置、同じ書体で作る
function nameTargets() {
  const el = nameEl.value!
  const r0 = root.value!.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  if (!r0.width || !r.width) return []
  const k = W / r0.width
  const cs = getComputedStyle(el)
  const c = document.createElement('canvas')
  c.width = Math.ceil(r.width * k)
  c.height = Math.ceil(r.height * k)
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  const m = g.measureText(NAME)
  g.fillText(NAME, 0, (c.height * m.fontBoundingBoxAscent) / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent))
  const d = g.getImageData(0, 0, c.width, c.height).data
  const x0 = (r.left - r0.left) * k
  const y0 = (r.top - r0.top) * k
  const pts: { x: number, y: number }[] = []
  for (let y = 0; y < c.height; y += 3) {
    for (let x = (y / 3) % 2; x < c.width; x += 3) {
      if (d[(y * c.width + x) * 4 + 3] > 140) pts.push({ x: x0 + x, y: y0 + y })
    }
  }
  return pts
}

function opening() {
  const pts = nameTargets()
  const cx = pts.length ? pts.reduce((s, p) => s + p.x, 0) / pts.length : W / 2
  const cy = pts.length ? pts.reduce((s, p) => s + p.y, 0) / pts.length : H * 0.4
  at(0.1, () => launch(cx, cy, () => {
    burstAt = clock
    shell(cx, cy, { n: 360, speed: 540, c0: GOLD, ttl: 1.3, twinkle: true })
    light(cx, cy, GOLD, 1)
    for (const p of pts) {
      const a = rand(0, Math.PI * 2)
      const s = rand(80, 430)
      glyphs.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.8, tx: p.x, ty: p.y, delay: rand(0.2, 0.45), size: rand(1.5, 2.3) })
    }
  }, 0.75, cx))
  // 文字に火が入る → メッセージが左から点火 → 火の粉がこぼれ落ちる
  at(1.7, () => { stage.value = 1 })
  at(1.95, () => {
    stage.value = 2
    const r0 = root.value!.getBoundingClientRect()
    const r = msgEl.value!.getBoundingClientRect()
    const k = W / (r0.width || W)
    for (let i = 0; i < 24; i++) {
      at(clock + i * 0.02, () => {
        for (let j = 0; j < 5; j++)
          dust.push({ x: (r.left - r0.left) * k + (r.width * k * i) / 23, y: (r.bottom - r0.top) * k - 6, vx: rand(-30, 30), vy: rand(-50, 20), age: 0, ttl: rand(0.3, 0.7), grav: 120, size: 1.6 })
      })
    }
  })
  at(2.1, () => {
    for (const g of glyphs)
      dust.push({ x: g.x, y: g.y, vx: rand(-22, 22), vy: rand(-18, 26), age: 0, ttl: rand(0.6, 1.7), grav: 70, size: g.size })
    glyphs = []
  })
  at(1.15, () => launch(130, 190, () => burst('shin', 130, 190, 135, COLORS[0])))
  at(1.4, () => launch(850, 170, () => burst('kiku', 850, 170, 140, COLORS[2])))
  at(1.75, () => launch(490, 78, () => burst('senrin', 490, 78, 150), 0.8, 490))
  nextShow = 2.7
  nextMine = 5.5
}

function step(dt: number) {
  clock += dt
  while (events.length && events[0].t <= clock) events.shift()!.fn()
  if (clock >= nextShow) { launchRandom(); nextShow = clock + rand(0.3, 0.7) }
  if (clock >= nextMine) { starmine(); nextMine = clock + rand(9, 12) }

  // 毎コマ消して、軌跡ごと描き直す（消し残りの残像を出さない）
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'lighter'
  ctx.lineCap = 'round'

  // 打ち上げ（昇り曲導）
  ctx.strokeStyle = 'rgb(255 232 190)'
  for (let i = rockets.length - 1; i >= 0; i--) {
    const k = rockets[i]
    k.t += dt
    const p = Math.min(1, k.t / k.dur)
    const x = k.x0 + (k.x1 - k.x0) * p + Math.sin(p * 9) * k.sway * (1 - p)
    const y = k.y0 + (k.y1 - k.y0) * (1 - (1 - p) * (1 - p))
    k.tail.push(x, y)
    if (k.tail.length > 22) k.tail.splice(0, 2)
    const m = k.tail.length / 2 - 1
    for (let j = 0; j < m; j++) {
      ctx.globalAlpha = ((j + 1) / m) * (1 - p * 0.5)
      ctx.lineWidth = 0.8 + (1.4 * (j + 1)) / m
      ctx.beginPath()
      ctx.moveTo(k.tail[j * 2], k.tail[j * 2 + 1])
      ctx.lineTo(k.tail[j * 2 + 2], k.tail[j * 2 + 3])
      ctx.stroke()
    }
    dust.push({ x, y, vx: rand(-14, 14), vy: rand(10, 60), age: 0, ttl: rand(0.2, 0.5), grav: 40, size: 1.4 })
    if (p >= 1) { rockets.splice(i, 1); k.burst() }
  }

  // 開いた花火
  for (let i = shells.length - 1; i >= 0; i--) {
    const s = shells[i]
    s.age += dt
    const u = s.age / s.ttl
    if (u >= 1) { shells.splice(i, 1); continue }
    if (s.tick++ % 3 === 0) {
      s.hist.push(s.pos.slice())
      if (s.hist.length > s.trail) s.hist.shift()
    }
    const { n, pos, vel, die } = s
    const drag = Math.exp(-s.drag * dt)
    // 消え際の点滅（そのコマだけ描かない火の粉を決める）
    const blink = s.twinkle && u > 0.5
    for (let j = 0; j < n; j++) {
      const a = j * 2
      off[j] = blink && Math.random() < 0.45 ? 1 : 0
      // 燃え尽きた火の粉は NaN にして、尾ごと描かない
      if (s.age > die[j]) { pos[a] = Number.NaN; continue }
      vel[a] *= drag
      vel[a + 1] = vel[a + 1] * drag + s.grav * dt
      pos[a] += vel[a] * dt
      pos[a + 1] += vel[a + 1] * dt
      if (s.ember && Math.random() < 0.32 && dust.length < 5000)
        dust.push({ x: pos[a], y: pos[a + 1], vx: 0, vy: rand(4, 14), age: 0, ttl: rand(0.5, 1.3), grav: 12, size: 1.4 })
    }
    const alpha = u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45
    const hot = Math.max(0, 1 - u / 0.12)
    ctx.fillStyle = ctx.strokeStyle = css(u < 0.45 ? s.c0 : s.c1, hot)
    // 尾：古い位置から今の位置へ、だんだん太く明るく
    const chain = [...s.hist, pos]
    const m = chain.length - 1
    for (let k = 0; k < m; k++) {
      const w = (k + 1) / m
      const A = chain[k]
      const B = chain[k + 1]
      ctx.globalAlpha = alpha * w ** 1.5
      ctx.lineWidth = s.width * (0.4 + 0.6 * w)
      ctx.beginPath()
      for (let a = 0; a < n * 2; a += 2) {
        if (A[a] !== A[a] || B[a] !== B[a] || off[a >> 1]) continue
        ctx.moveTo(A[a], A[a + 1])
        ctx.lineTo(B[a], B[a + 1])
      }
      ctx.stroke()
    }
    // 先端の光
    ctx.globalAlpha = alpha
    ctx.fillStyle = css(u < 0.45 ? s.c0 : s.c1, Math.max(hot, 0.25))
    ctx.beginPath()
    const h = s.width * 0.72
    for (let a = 0; a < n * 2; a += 2) {
      if (pos[a] !== pos[a] || off[a >> 1]) continue
      ctx.moveTo(pos[a] + h, pos[a + 1])
      ctx.arc(pos[a], pos[a + 1], h, 0, 6.2832)
    }
    ctx.fill()
  }

  // 金の火の粉
  ctx.fillStyle = 'rgb(255 214 140)'
  for (let i = dust.length - 1; i >= 0; i--) {
    const d = dust[i]
    d.age += dt
    if (d.age >= d.ttl) { dust[i] = dust[dust.length - 1]; dust.pop(); continue }
    d.vy += d.grav * dt
    d.x += d.vx * dt
    d.y += d.vy * dt
    ctx.globalAlpha = (1 - d.age / d.ttl) * rand(0.35, 1)
    ctx.fillRect(d.x - d.size / 2, d.y - d.size / 2, d.size, d.size)
  }

  // 文字になる火の粉。開いてから、ばねで文字の位置へ引き寄せる
  const tg = clock - burstAt
  const free = Math.exp(-3.2 * dt)
  ctx.fillStyle = 'rgb(255 226 170)'
  for (const g of glyphs) {
    if (tg < g.delay) { g.vx *= free; g.vy *= free }
    else {
      g.vx += ((g.tx - g.x) * 90 - g.vx * 17) * dt
      g.vy += ((g.ty - g.y) * 90 - g.vy * 17) * dt
    }
    g.x += g.vx * dt
    g.y += g.vy * dt
    ctx.globalAlpha = rand(0.45, 1)
    ctx.fillRect(g.x - g.size / 2, g.y - g.size / 2, g.size, g.size)
  }

  // にじみ（低解像度の写しをぼかして重ねる）と、空と街への照り返し
  bctx.globalCompositeOperation = 'copy'
  bctx.drawImage(fxEl.value!, 0, 0, bloomEl.value!.width, bloomEl.value!.height)
  flash *= Math.exp(-3.5 * dt)
  glowEl.value!.style.opacity = String(flash)
  litEl.value!.style.opacity = String(flash * 0.12)
}

function reset() {
  W = root.value!.offsetWidth || 980
  H = root.value!.offsetHeight || 552
  for (const [el, k] of [[fxEl.value!, DPR], [bloomEl.value!, 0.5]] as const) {
    el.width = W * k
    el.height = H * k
  }
  ctx = fxEl.value!.getContext('2d')!
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
  bctx = bloomEl.value!.getContext('2d')!
  shells = []; dust = []; rockets = []; glyphs = []; events = []
  clock = flash = burstAt = 0
  nextShow = nextMine = Infinity
}

// 動かない場面用の 1 コマ
function still() {
  reset()
  burst('shin', 130, 185, 135, COLORS[0])
  burst('kiku', 850, 170, 140, COLORS[2])
  burst('yanagi', 490, 90, 150)
  for (let i = 0; i < 44; i++) step(1 / 60)
  flash = 0
  glowEl.value!.style.opacity = litEl.value!.style.opacity = '0'
}

function frame(now: number) {
  raf = requestAnimationFrame(frame)
  if (!last) last = now
  // 尾の長さをコマ数で持つので、120Hz の画面でも 60 コマ/秒で進める
  if (now - last < 1000 / 75) return
  step(Math.min(0.05, (now - last) / 1000))
  last = now
}

function start() {
  reset()
  stage.value = 0
  playing.value = true
  last = 0
  const me = ++run
  // スライドが表示されてから文字の位置を測る
  raf = requestAnimationFrame(async () => {
    const cs = getComputedStyle(nameEl.value!)
    await Promise.race([
      document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, NAME),
      new Promise(r => setTimeout(r, 800)),
    ])
    if (me !== run) return
    opening()
    raf = requestAnimationFrame(frame)
  })
}

function stop() {
  run++
  cancelAnimationFrame(raf)
  playing.value = false
  stage.value = 2
  still()
}

onMounted(() => {
  // 前のスライドを映している間に書体を読み込んでおく（火の粉の形を、表示される文字と合わせるため）
  const cs = getComputedStyle(nameEl.value!)
  document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, `${NAME}さん${MESSAGE}`)
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  watch(shouldPlay, on => (on && !calm ? start() : stop()), { immediate: true })
})
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <div ref="root" class="hanabi" :class="{ 'is-playing': playing, 's1': stage >= 1, 's2': stage >= 2 }">
    <svg class="hanabi-stars" viewBox="0 0 980 552" preserveAspectRatio="none" aria-hidden="true">
      <circle v-for="(s, i) in stars" :key="i" :cx="s.x" :cy="s.y" :r="s.r" :opacity="s.o" :style="{ animationDelay: `${s.d}s` }" />
    </svg>
    <div ref="glowEl" class="hanabi-glow" />
    <canvas ref="bloomEl" class="hanabi-bloom" aria-hidden="true" />
    <canvas ref="fxEl" class="hanabi-fx" aria-hidden="true" />

    <svg class="hanabi-town" viewBox="0 0 980 150" aria-hidden="true">
      <defs>
        <clipPath id="hanabi-tower"><path d="M664 136L700 30h32l36 106z" /></clipPath>
      </defs>
      <path :d="town.far" fill="#101a30" />
      <path :d="town.warm" fill="#ffd9a0" opacity=".75" />
      <path :d="town.cool" fill="#cfe4ff" opacity=".7" />
      <path :d="SUNPLAZA" fill="#1d2a47" />
      <g clip-path="url(#hanabi-tower)" stroke="#aebfe2" stroke-opacity=".13" stroke-width="2.4">
        <path v-for="y in 13" :key="y" :d="`M650 ${32 + y * 7.5}h130`" />
      </g>
      <path d="M716 23V8" stroke="#1d2a47" stroke-width="1.2" />
      <circle class="hanabi-beacon" cx="716" cy="8" r="1.7" fill="#ff4a3d" />
      <g ref="litEl" class="hanabi-lit">
        <path :d="town.far" />
        <path :d="SUNPLAZA" />
      </g>
      <path :d="town.near" fill="#070c17" />
      <!-- 中央線 -->
      <g class="hanabi-train">
        <g v-for="i in 6" :key="i" :transform="`translate(${(i - 1) * 42} 0)`">
          <rect y="127.5" width="40" height="8.5" rx="1.5" fill="#566070" />
          <rect y="132.6" width="40" height="1.5" fill="#f47a1f" />
          <rect v-for="j in 6" :key="j" :x="3 + (j - 1) * 6" y="129.2" width="3.8" height="2.3" fill="#ffe2a0" />
        </g>
        <circle cx="251" cy="133.6" r="1.1" fill="#fff6d8" />
      </g>
      <path d="M0 136h980v14H0z" fill="#04070d" />
      <path d="M0 136h980" stroke="#1b2740" stroke-width="1" />
      <path v-for="i in 14" :key="i" :d="`M${i * 70 - 30} 136v-14`" stroke="#0e1729" stroke-width="1.3" />
      <path d="M0 122.5h980" stroke="#0e1729" stroke-width=".6" />
    </svg>

    <div class="hanabi-copy">
      <div class="hanabi-shade" />
      <div class="hanabi-title">
        <span ref="nameEl" class="hanabi-name">{{ NAME }}</span><span class="hanabi-san">さん</span>
      </div>
      <div ref="msgEl" class="hanabi-msg" :aria-label="MESSAGE">
        <span v-for="(ch, i) in [...MESSAGE]" :key="i" aria-hidden="true" :style="{ '--i': i }">{{ ch }}</span>
      </div>
      <div class="hanabi-sub">同じ地域コミュニティを運営する仲間として、心からお祝いします</div>
    </div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@800&display=swap');

/* テーマの波模様を消し、スライド全面を夜空にする */
html:is(.light, .dt-navy) .slidev-layout:has(.hanabi)::before,
html:is(.light, .dt-navy) .slidev-layout:has(.hanabi)::after { display: none; }
html .slidev-layout .hanabi {
  position: absolute; inset: 0; z-index: 0; overflow: hidden;
  background: linear-gradient(#03050c 0%, #081022 46%, #14203c 82%, #2a2a44 100%);
}
.hanabi > * { position: absolute; inset: 0; width: 100%; height: 100%; }

.hanabi-stars { fill: #dfe9ff; }
.hanabi.is-playing .hanabi-stars circle:nth-child(4n) { animation: hanabi-star 3.2s ease-in-out infinite; }
@keyframes hanabi-star { 50% { opacity: 0.1; } }

.hanabi-glow {
  opacity: 0; mix-blend-mode: screen;
  background: radial-gradient(circle at var(--fx, 50%) var(--fy, 30%), rgb(var(--fc, 255 196 96) / 0.22), rgb(var(--fc, 255 196 96) / 0) 50%);
}
.hanabi-fx, .hanabi-bloom { mix-blend-mode: screen; }
.hanabi-bloom { filter: blur(9px) brightness(1.9); }

/* 文字の後ろだけ花火を暗くして、読みやすさを守る */
.hanabi-shade {
  position: absolute; z-index: -1; left: 50%; top: 50%; width: 700px; height: 236px; transform: translate(-50%, -50%);
  border-radius: 60px; background: rgb(3 5 12 / 0.66); filter: blur(30px);
  transition: opacity 0.6s;
}
.hanabi.is-playing:not(.s1) .hanabi-shade { opacity: 0; }

.hanabi > .hanabi-town { top: auto; height: auto; }
.hanabi-lit { fill: rgb(var(--fc, 255 196 96)); opacity: 0; }
.hanabi-beacon { animation: hanabi-beacon 2.4s steps(1) infinite; }
@keyframes hanabi-beacon { 50% { opacity: 0.15; } }
.hanabi-train { transform: translateX(-270px); }
.hanabi.is-playing .hanabi-train { animation: hanabi-train 19s linear 3.5s infinite; }
@keyframes hanabi-train { 55%, 100% { transform: translateX(990px); } }

.hanabi > .hanabi-copy {
  bottom: 86px; height: auto; isolation: isolate;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center;
}
.hanabi-title, .hanabi-msg {
  font-family: 'Shippori Mincho B1', 'Hiragino Mincho ProN', 'Yu Mincho', serif;
  font-weight: 800; font-feature-settings: normal;
}
.hanabi-title { line-height: 1.15; color: #fff7e6; white-space: nowrap; }
.hanabi-name {
  font-size: 104px;
  text-shadow: 0 0 22px rgb(255 190 90 / 0.5), 0 0 3px rgb(3 5 12 / 0.9), 0 4px 34px rgb(3 5 12 / 0.95);
}
.hanabi-san { margin-left: 0.5em; font-size: 34px; text-shadow: 0 0 3px rgb(3 5 12 / 0.9), 0 2px 20px rgb(3 5 12 / 0.95); }
.hanabi-msg {
  margin-top: 10px; font-size: 36px; line-height: 1.4; letter-spacing: 0.06em; color: #f6cf78;
  text-shadow: 0 0 3px rgb(3 5 12 / 0.9), 0 2px 22px rgb(3 5 12 / 0.95);
}
.hanabi-msg span { display: inline-block; }
.hanabi-sub {
  margin-top: 18px; font-size: 15px; letter-spacing: 0.1em; color: rgb(222 232 250 / 0.82);
  text-shadow: 0 1px 12px rgb(3 5 12);
  transition: opacity 0.5s 0.65s;
}

/* 幕開けの間だけ文字を隠し、花火に合わせて火を入れる */
.hanabi.is-playing:not(.s1) :is(.hanabi-name, .hanabi-san) { opacity: 0; }
.hanabi.is-playing.s1 .hanabi-name { animation: hanabi-ignite 0.9s ease-out both; }
.hanabi.is-playing.s1 .hanabi-san { animation: hanabi-ignite 0.6s 0.25s ease-out both; }
.hanabi.is-playing:not(.s2) :is(.hanabi-msg span, .hanabi-sub) { opacity: 0; transition: none; }
.hanabi.is-playing.s2 .hanabi-msg span { animation: hanabi-ignite 0.5s ease-out both; animation-delay: calc(var(--i) * 28ms); }
@keyframes hanabi-ignite {
  from { opacity: 0; filter: brightness(3) blur(3px); }
  35% { opacity: 1; filter: brightness(2.2) blur(0); }
  to { opacity: 1; filter: none; }
}
</style>
