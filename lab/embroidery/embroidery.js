import { lettering, sprig, wrongSide, rgb } from './pattern.js'

const THREADS = [
  { word: 'Hola', lang: 'Español', code: 'es', color: '#cf2a2a' },
  { word: 'Hello', lang: 'English', code: 'en', color: '#1f9d90' },
  { word: 'Bonjour', lang: 'Français', code: 'fr', color: '#2f5fd0' },
  { word: 'Ciao', lang: 'Italiano', code: 'it', color: '#e79a12' },
  { word: 'Merhaba', lang: 'Türkçe', code: 'tr', color: '#7a3fb0' },
]
const FABRIC = { linen: [0.985, 0.945, 0.86], night: [0.105, 0.135, 0.27] }
const $ = (id) => document.getElementById(id)
const canvas = $('c'), cloth = $('cloth')
const still = matchMedia('(prefers-reduced-motion: reduce)')
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, premultipliedAlpha: true })

/* ---------- shaders ---------- */
const NOISE = `
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}`
const CLOTH_VS = `#version 300 es
in vec2 q;void main(){gl_Position=vec4(q.x*2.-1.,q.y,0,1);}`
const CLOTH_FS = `#version 300 es
precision highp float;uniform vec2 res;uniform float dpr;uniform vec3 base;uniform vec3 light;out vec4 o;${NOISE}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y*dpr-gl_FragCoord.y)/dpr;
  // Threads are never perfectly straight or evenly spaced.
  vec2 w=p+vec2(noise(p*.021)*2.6+noise(p.yy*.11+3.)*.7,noise(p*.019+9.)*2.6+noise(p.xx*.11)*.7);
  const float S=3.5;vec2 c=floor(w/S),f=fract(w/S)-.5;
  bool over=mod(c.x+c.y,2.)<.5;
  float along=over?f.x:f.y,across=over?f.y:f.x;
  float id=over?c.y+.5:c.x+91.5;
  float slub=noise(vec2(id*7.3,(over?w.x:w.y)*.018));
  float r=.40+.13*slub;
  float a=clamp(across/r,-1.,1.);
  vec3 n=vec3(0,0,sqrt(1.-a*a*.86));
  if(over)n.xy=vec2(along*1.05,a*.8);else n.xy=vec2(a*.8,along*1.05);
  n=normalize(n);
  float gap=smoothstep(r+.1,r-.06,abs(across));
  float fibre=noise(over?vec2(w.x*.35,w.y*2.6):vec2(w.x*2.6,w.y*.35));
  vec2 g=vec2(noise(p*.0042+vec2(.35,0))-noise(p*.0042-vec2(.35,0)),noise(p*.0042+vec2(0,.35))-noise(p*.0042-vec2(0,.35)));
  vec3 l=normalize(vec3(light.xy-p,light.z));
  float d=.47+.60*max(dot(normalize(n*vec3(.62,.62,1.)+vec3(g*.55,0)),l),0.);
  vec3 col=base*(.90+.13*hash(vec2(id,3.))+.10*(slub-.5)+.10*(fibre-.5));
  col*=d*mix(.72,1.,gap);
  o=vec4(col,1);
}`
const THREAD_VS = `#version 300 es
in vec2 q;in vec4 ab;in vec4 wc;in float seed;
uniform vec2 res,off;uniform float scale,prog,mirror,pencil,mess;
out vec2 uv;out vec3 col;out vec2 dir;flat out float L,W,sd;out vec2 px;
void main(){
  float id=float(gl_InstanceID),g=clamp(prog-id,0.,1.);
  vec2 a=ab.xy,b=ab.zw;
  if(mess>0.){float h=fract(seed*91.7);a+=(vec2(fract(seed*17.3),h)-.5)*mess;b+=(vec2(fract(seed*53.1),fract(seed*29.9))-.5)*mess;}
  b=mix(a,b,g);
  a.x*=mirror;b.x*=mirror;a=a*scale+off;b=b*scale+off;
  W=max(wc.x*scale,1.15);vec2 d=b-a;L=length(d);dir=L>.01?d/L:vec2(1,0);
  float pad=pencil>.5?1.:W*1.05;
  uv=vec2(mix(-pad,L+pad,q.x),q.y*(W*.5+pad));
  px=a+dir*uv.x+vec2(-dir.y,dir.x)*uv.y;
  col=wc.yzw;sd=seed;
  vec2 c=px/res*2.-1.;gl_Position=g<=0.?vec4(2,2,2,1):vec4(c.x,-c.y,0,1);
}`
const THREAD_FS = `#version 300 es
precision highp float;in vec2 uv;in vec3 col;in vec2 dir;flat in float L,W,sd;in vec2 px;
uniform vec3 light;uniform float pencil,dpr,dark;out vec4 o;${NOISE}
float cap(vec2 p){return length(vec2(p.x-clamp(p.x,0.,L),p.y));}
void main(){
  if(pencil>.5){float g=noise(px*1.1)*.6+.4;float a=smoothstep(W*.5+.4,W*.5-.4,abs(uv.y))*step(0.,uv.x)*step(uv.x,L)*g*.62;vec3 c=mix(vec3(.23,.30,.50),vec3(.80,.86,1.),dark);o=vec4(c*a,a);return;}
  float r=W*.5,aa=.55/dpr;
  float e=min(uv.x,L-uv.x);
  float h=r*mix(.45,1.,smoothstep(0.,r*2.2,e));
  float body=smoothstep(aa,-aa,abs(uv.y)-h)*smoothstep(-r*.5-aa,-r*.5+aa,e);
  // Shadow, cast away from the light onto whatever was sewn before.
  vec3 l=normalize(vec3(light.xy-px,light.z));
  vec2 sh=-l.xy*W*.75;vec2 sl=vec2(dot(sh,dir),dot(sh,vec2(-dir.y,dir.x)));
  float s=.36*smoothstep(r*1.9,r*.3,cap(uv-sl));
  float n=clamp(uv.y/h,-1.,1.);
  float bow=L>1.?(uv.x/L-.5)*min(1.5,14.*W/L+.35):0.;
  float ply=sin(6.283*(uv.x/(W*1.55)+uv.y/W*.85+sd*7.));
  float hair=noise(vec2(uv.x*.22+sd*90.,(uv.y+uv.x*.24)*3.2+sd*50.));
  vec3 D=vec3(dir,0),A=vec3(-dir.y,dir.x,0);
  vec3 N=normalize(A*(n*.92+(hair-.5)*.5)+D*(bow+ply*.20)+vec3(0,0,sqrt(1.-n*n*.84)));
  vec3 T=normalize(D+A*(.22*ply)-vec3(0,0,bow));
  vec3 H=normalize(l+vec3(0,0,1));
  float th=dot(T,H),tl=dot(T,l);
  float diff=.30+.52*max(dot(N,l),0.)+.30*sqrt(max(0.,1.-tl*tl));
  float sheen=pow(sqrt(max(0.,1.-th*th)),70.)*pow(max(dot(N,H),0.),5.);
  vec3 c=col*diff*(.93+.13*ply*.6+.22*(hair-.5));
  c+=mix(col,vec3(1),.42)*sheen*.36;
  c*=mix(.74,1.,smoothstep(0.,r*2.6,e+r*.4));
  float al=body+s*(1.-body);
  o=vec4(c*body,al);
}`
function program(vs, fs) {
  const p = gl.createProgram()
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(t)
    gl.shaderSource(sh, s); gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh))
    gl.attachShader(p, sh)
  }
  gl.bindAttribLocation(p, 0, 'q')
  gl.linkProgram(p)
  const u = {}
  for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n) }
  return { p, u }
}

/* ---------- stitch buffers ---------- */
let quad, clothProg, threadProg
class Layer {
  constructor(list = []) {
    this.vao = gl.createVertexArray(); this.buf = gl.createBuffer(); this.prog = 0
    gl.bindVertexArray(this.vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf)
    for (const [name, size, at] of [['ab', 4, 0], ['wc', 4, 16], ['seed', 1, 32]]) {
      const loc = gl.getAttribLocation(threadProg.p, name)
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 36, at); gl.vertexAttribDivisor(loc, 1)
    }
    this.set(list)
  }
  set(list) {
    this.list = list
    const f = new Float32Array(list.length * 9)
    list.forEach((s, i) => { f.set(s, i * 9); f[i * 9 + 8] = (i * 0.6180339) % 1 })
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.DYNAMIC_DRAW)
  }
  get n() { return this.list.length }
}
const chalk = (lines) => lines.flatMap((l) => l.slice(1).flatMap((p, i) => (i % 5 === 4 ? [] : [[...l[i], ...p, 1.5, 0, 0, 0]])))

/* ---------- state ---------- */
let W = 0, H = 0, dpr = 1, view = { s: 1, x: 0, y: 0 }, portrait = null
let now = THREADS[0], next = null, night = false, back = false
let art, artChalk, artBack, word, wordChalk, wordBack, mine
let light = [0, 0], lightTo = null, pen = null, head = null, flipping = false

function placeWord(t) {
  const L = lettering(t.word, t.color)
  const box = portrait ? 590 : 800, k = Math.min(box / L.width, portrait ? 1.6 : 1.72)
  const cx = portrait ? -28 : -85, cy = portrait ? 100 : 78
  const X = (x) => (x - L.width / 2) * k + cx, Y = (y) => y * k + cy
  // Longer words get finer thread, but never so fine that the stitches disappear.
  const st = L.stitches.map((s) => [X(s[0]), Y(s[1]), X(s[2]), Y(s[3]), s[4] * k, ...s.slice(5)])
  word.set(st); word.prog = 0
  wordChalk.set(chalk(L.outline.map((l) => l.map(([x, y]) => [X(x), Y(y)]))))
  wordBack.set(wrongSide(st, L.starts))
}
function layout() {
  W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1)
  canvas.width = W * dpr; canvas.height = H * dpr
  const tall = H > W * 1.05
  if (tall !== portrait) {
    portrait = tall
    const done = art && art.prog >= art.n
    const S = sprig(tall)
    art ??= new Layer(); artChalk ??= new Layer(); artBack ??= new Layer()
    art.set(S.stitches); artChalk.set(chalk(S.outline)); artBack.set(wrongSide(S.stitches))
    if (done) art.prog = art.n
    const sewn = word && word.prog >= word.n
    word ??= new Layer(); wordChalk ??= new Layer(); wordBack ??= new Layer(); mine ??= new Layer()
    placeWord(now)
    if (sewn) word.prog = word.n
  }
  // Room for the header and the spools.
  const [w, h] = portrait ? [780, 1000] : [1560, 690], top = portrait ? 108 : 74, bottom = 118
  const s = Math.min(W / w, (H - top - bottom) / h)
  view = { s, x: W / 2, y: top + (H - top - bottom) / 2 + (portrait ? 90 : 28) * s }
  if (!lightTo) light = [W * 0.3, H * 0.08]
  wake()
}

/* ---------- drawing ---------- */
function drawLayer(l, prog, pencil = 0, mess = 0) {
  if (!l.n || prog <= 0) return
  const u = threadProg.u
  gl.uniform1f(u.prog, prog); gl.uniform1f(u.pencil, pencil); gl.uniform1f(u.mess, mess)
  gl.bindVertexArray(l.vao)
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.min(l.n, Math.ceil(prog)))
}
function paint() {
  gl.viewport(0, 0, canvas.width, canvas.height)
  const lz = Math.max(W, H) * 0.62
  gl.disable(gl.BLEND)
  gl.useProgram(clothProg.p)
  gl.uniform2f(clothProg.u.res, W, H); gl.uniform1f(clothProg.u.dpr, dpr)
  gl.uniform3fv(clothProg.u.base, night ? FABRIC.night : FABRIC.linen); gl.uniform3f(clothProg.u.light, ...light, lz)
  gl.bindVertexArray(mine.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = threadProg.u
  gl.useProgram(threadProg.p)
  gl.uniform2f(u.res, W, H); gl.uniform2f(u.off, view.x, view.y); gl.uniform1f(u.scale, view.s)
  gl.uniform1f(u.mirror, back ? -1 : 1); gl.uniform1f(u.dpr, dpr); gl.uniform3f(u.light, ...light, lz); gl.uniform1f(u.dark, night ? 1 : 0)
  if (!back) { drawLayer(artChalk, 1e6, 1); drawLayer(wordChalk, 1e6, 1) }
  const mess = back ? 9 : 0
  drawLayer(art, art.prog, 0, mess)
  if (back) drawLayer(artBack, artBack.n * (art.prog / art.n))
  drawLayer(word, word.prog, 0, mess)
  if (back) drawLayer(wordBack, wordBack.n * (word.prog / word.n))
  drawLayer(mine, mine.n, 0, mess * 0.5)
}
const toScreen = (x, y) => [x * view.s * (back ? -1 : 1) + view.x, y * view.s + view.y]
const toCloth = (x, y) => [((x - view.x) / view.s) * (back ? -1 : 1), (y - view.y) / view.s]

function needle(tip, from, color, angle = -38) {
  const on = Boolean(tip)
  $('needle').style.display = on ? '' : 'none'
  if (!on) return
  const a = (angle * Math.PI) / 180, eye = [tip[0] + Math.cos(a) * 66, tip[1] + Math.sin(a) * 66]
  $('pin').setAttribute('transform', `translate(${tip[0]} ${tip[1]}) rotate(${angle})`)
  $('tail').setAttribute('stroke', color)
  $('tail').setAttribute('d', `M${from[0]} ${from[1]} C${from[0] - 14} ${from[1] + 46}, ${eye[0] + 34} ${eye[1] + 66}, ${eye[0]} ${eye[1]}`)
}

/* ---------- the loop runs only while something moves ---------- */
let running = false, last = 0
function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick) } }
function tick(t) {
  const dt = Math.max(0, Math.min(0.05, (t - last) / 1000))
  last = t
  let busy = false
  if (still.matches) { if (next) { now = next; next = null; placeWord(now) } word.prog = word.n; art.prog = art.n }
  if (next) { // unpick the old word, fast
    word.prog = Math.max(0, word.prog - (word.n / 0.7) * dt); busy = true
    if (word.prog === 0) { now = next; next = null; placeWord(now) }
  } else if (word.prog < word.n) {
    word.prog = Math.min(word.n, word.prog + Math.max(190, word.n / 5.2) * dt); busy = true
  } else if (art.prog < art.n) {
    art.prog = Math.min(art.n, art.prog + (art.n / 9) * dt); busy = true
  }
  if (lightTo) {
    const dx = lightTo[0] - light[0], dy = lightTo[1] - light[1]
    if (Math.abs(dx) + Math.abs(dy) > 0.5) { const k = still.matches ? 1 : 1 - Math.exp(-dt * 7); light = [light[0] + dx * k, light[1] + dy * k]; busy = true }
  }
  const active = word.prog < word.n ? word : art.prog < art.n ? art : null
  if (pen) needle(pen.at, toScreen(...pen.from), now.color)
  else if (active && busy && !back && !flipping) {
    const s = active.list[Math.min(active.n - 1, Math.floor(active.prog))], to = toScreen(s[2], s[3])
    const k = 1 - Math.exp(-dt * 16)
    head = head ? [head[0] + (to[0] - head[0]) * k, head[1] + (to[1] - head[1]) * k] : to
    needle(head, to, `rgb(${s.slice(5).map((v) => Math.round(v * 255))})`)
  } else { needle(null); head = null }
  paint()
  if (busy) requestAnimationFrame(tick); else running = false
}

/* ---------- controls ---------- */
const spools = THREADS.map((t) => {
  const b = document.createElement('button')
  b.type = 'button'; b.className = 'spool'; b.style.setProperty('--c', t.color); b.setAttribute('aria-pressed', String(t === now))
  const name = document.createElement('span')
  name.textContent = t.lang; name.lang = t.code
  b.append(document.createElement('i'), name)
  b.addEventListener('click', () => {
    spools.forEach((s) => s.setAttribute('aria-pressed', String(s === b)))
    $('word').textContent = t.word; $('word').lang = t.code
    next = t; wake()
  })
  $('spools').append(b)
  return b
})
$('fabric').addEventListener('click', () => {
  night = !night
  document.body.classList.toggle('night', night)
  $('fabric').textContent = night ? 'Light fabric' : 'Dark fabric'
  wake()
})
$('flip').addEventListener('click', () => {
  if (flipping) return
  const swap = () => { back = !back; $('flip').textContent = back ? 'See the front' : 'Turn it over'; $('flip').setAttribute('aria-pressed', String(back)); wake() }
  if (still.matches) return swap()
  flipping = true; needle(null)
  cloth.classList.add('edge')
  setTimeout(() => { swap(); cloth.style.transitionTimingFunction = 'ease-out'; cloth.classList.remove('edge') }, 450)
  setTimeout(() => { flipping = false; cloth.style.transitionTimingFunction = '' }, 920)
})
const runs = [] // how many stitches each drag added, so one press unpicks one line
$('undo').addEventListener('click', () => {
  const n = runs.pop() || 0
  mine.set(mine.list.slice(0, mine.n - n)); $('undo').disabled = !runs.length; wake()
})
canvas.addEventListener('pointerdown', (e) => {
  if (flipping || (e.pointerType === 'mouse' && e.button)) return
  canvas.setPointerCapture(e.pointerId)
  const p = toCloth(e.clientX, e.clientY)
  pen = { from: p, at: [e.clientX, e.clientY], count: 0, up: true }
  wake()
})
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse' || pen) lightTo = [e.clientX, e.clientY]
  if (pen) {
    pen.at = [e.clientX, e.clientY]
    const p = toCloth(e.clientX, e.clientY)
    // Running stitch: thread on top, then a short gap where it passes underneath.
    for (;;) {
      const d = [p[0] - pen.from[0], p[1] - pen.from[1]], len = Math.hypot(...d), step = (pen.up ? 17 : 6) / Math.max(0.5, view.s)
      if (len < step || mine.n > 6000) break
      const q = [pen.from[0] + (d[0] / len) * step, pen.from[1] + (d[1] / len) * step]
      if (pen.up) { mine.set([...mine.list, [...pen.from, ...q, 6.2 / Math.max(0.6, view.s), ...rgb(spoolColor())]]); pen.count++ }
      pen.from = q; pen.up = !pen.up
    }
  }
  wake()
})
const spoolColor = () => (next || now).color
const lift = () => {
  if (!pen) return
  if (pen.count) { runs.push(pen.count); $('undo').disabled = false }
  pen = null; wake()
}
canvas.addEventListener('pointerup', lift)
canvas.addEventListener('pointercancel', lift)

function boot() {
  quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 1, -1, 0, 1, 1, 1]), gl.STATIC_DRAW)
  clothProg = program(CLOTH_VS, CLOTH_FS); threadProg = program(THREAD_VS, THREAD_FS)
  layout()
  addEventListener('resize', layout)
  still.addEventListener('change', wake)
}
if (gl) boot()
else document.querySelector('.hint').textContent = 'This test needs WebGL, which this browser has turned off.'
if (new URLSearchParams(location.search).has('done')) { word.prog = word.n; art.prog = art.n } // finished state, for screenshots
