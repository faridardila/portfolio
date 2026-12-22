import { govNew } from './gov.js'

const $ = (id) => document.getElementById(id)
const CASE = 'https://faridardila.github.io/portfolio/#case/ventanilla-social'
const CV = 'https://faridardila.github.io/portfolio/cv2.pdf'
const out = 'target="_blank" rel="noopener"'
const read = `<a class="btn" href="${CASE}" ${out}>Read case study</a>`

const OLD_SECTIONS = ['Carrusel', 'Aviso y cifras', '¿Qué es la Ventanilla Social?', '¿Qué puede hacer en el RSH?', '¿Qué es el RUI?', 'Lineamientos normativos', 'Banda de programas', '¿Qué beneficios trae el RSH?', 'Preguntas frecuentes', 'Oficinas del Sisbén', '¿Listo para consultar?']

const look = `
  <h2>People looking for a government answer landed on a fake site</h2>
  <div class="two">
    <div>
      <p>Two people searched for their social welfare group. Both opened an unofficial lookalike of the portal, and one typed in a real ID number.</p>
      <p>On the real site, neither could finish without help. So I redesigned its main page around one question: what group am I in?</p>
      ${read}
    </div>
    <div class="shot gov" role="img" aria-label="Redesigned Ventanilla Social homepage">${govNew}</div>
  </div>`

const TASKS = {
  none: { serving: 'Everyone', turn: 'One project, told from the beginning.', html: look },
  look: { serving: 'L', turn: 'Ticket L. The story, from the beginning.', title: 'Just look around', steps: [['#work', 'Start with a story'], [CASE, 'Open the full case study'], ['https://github.com/faridardila', 'Browse my GitHub']], html: look },
  design: {
    serving: 'D', turn: 'Ticket D. The research and the decision come first.', title: 'Hire a designer', steps: [['#work', 'See 11 sections become 3'], [CV, 'Open my CV'], ['mailto:faridardila22@gmail.com', 'Write to me']],
    html: `
      <h2>I cut a government homepage from 11 sections to 3</h2>
      <div class="two">
        <div>
          <p>The page mixed citizens, decrees, maps and separate portals in one scroll. I audited it, interviewed two people, and rebuilt the structure around what citizens come to do.</p>
          <ul class="facts"><li><b>23</b>usability issues found</li><li><b>0 of 2</b>finished alone before</li><li><b>14.8:1</b>menu contrast, up from 2.2</li></ul>
          ${read}
        </div>
        <div class="stacks">
          <div><h3>Before</h3><ol>${OLD_SECTIONS.map((s) => `<li>${s}</li>`).join('')}</ol></div>
          <div class="now"><h3>After</h3><ol><li>The RUI in one sentence</li><li>Look up my group</li><li>Help and offices</li></ol></div>
        </div>
      </div>`,
  },
  dev: {
    serving: 'B', turn: 'Ticket B. The working part comes first.', title: 'Hire a developer', steps: [['#work', 'Use something I built'], ['https://github.com/faridardila', 'Read my code'], [CV, 'Open my CV']],
    html: `
      <h2>Try the lookup I built, no login needed</h2>
      <div class="two">
        <div class="lookup"><header>GOV.CO</header><div id="lookup"></div></div>
        <div>
          <p>The portal hid this lookup behind a misnamed button and a login. My prototype asks for two fields, checks the number, and explains the result in words as well as color.</p>
          <p>It is plain JavaScript and Vite, with labels, error messages and keyboard focus built in.</p>
          ${read}
        </div>
      </div>`,
  },
}

/* ---------- the lookup, with the same rules as the case study demo ---------- */
const GROUPS = {
  A: ['A3', 'Extreme poverty', 'Estimated monthly income up to $260,000 COP per person.'],
  B: ['B5', 'Moderate poverty', 'Estimated income between $260,001 and $460,000 COP per person.'],
  C: ['C9', 'Vulnerability', 'Estimated income between $460,001 and $1,300,000 COP per person.'],
  D: ['D16', 'Non-vulnerable', 'Estimated income above $1,300,000 COP per person.'],
}
const classify = (n) => {
  if (n === '53467788') return 'B'
  if (n === '324324') return 'D'
  const last = Number(n.at(-1))
  return last <= 1 ? 'A' : last <= 4 ? 'B' : last <= 7 ? 'C' : 'D'
}
function lookup(focus) {
  const box = $('lookup')
  box.innerHTML = `
    <form novalidate>
      <label for="doc-type">Document type</label>
      <select id="doc-type"><option>Cédula de ciudadanía</option><option>Cédula de extranjería</option><option>Tarjeta de identidad</option></select>
      <label for="doc-num">Document number</label>
      <input id="doc-num" inputmode="numeric" autocomplete="off" placeholder="53467788" aria-describedby="doc-help">
      <small id="doc-help" role="status">Digits only, no dots or spaces (5 to 10 digits).</small>
      <button class="go">Check my group</button>
      <div class="try">Try: <button type="button" data-n="53467788">Sample B5</button><button type="button" data-n="324324">Sample D16</button><button type="button" data-n="64FF">Invalid number</button></div>
    </form>`
  const input = $('doc-num'), help = $('doc-help')
  const submit = () => {
    const n = input.value.trim()
    if (!/^\d{5,10}$/.test(n)) {
      input.setAttribute('aria-invalid', 'true')
      help.className = 'bad'
      help.textContent = 'Enter numbers only, without dots or spaces (between 5 and 10 digits).'
      input.focus()
      return
    }
    const [code, name, text] = GROUPS[classify(n)]
    box.innerHTML = `<output><span>Your group is</span><strong>${code}</strong><b>${name}</b><p>${text}</p><small>Fictitious result for this demo.</small><button type="button" class="go">Check another number</button></output>`
    const again = box.querySelector('.go')
    again.addEventListener('click', () => lookup(true))
    again.focus({ preventScroll: true })
  }
  box.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); submit() })
  box.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.n; submit() }))
  if (focus) input.focus({ preventScroll: true })
}

function serve(task) {
  const t = TASKS[task]
  document.querySelectorAll('[data-task]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.task === task)))
  $('serving').textContent = t.serving
  $('turn').textContent = t.turn
  $('change').hidden = task === 'none'
  $('project').innerHTML = t.html
  if (task === 'dev') lookup()
  const slip = $('slip')
  slip.classList.remove('print')
  slip.innerHTML = t.steps ? `<strong>${t.title}</strong>${t.steps.map(([href, label]) => `<a href="${href}" ${href.startsWith('http') ? out : ''}>${label}</a>`).join('')}` : ''
  void slip.offsetWidth
  slip.classList.add('print')
}
document.querySelectorAll('[data-task]').forEach((b) => b.addEventListener('click', () => {
  serve(b.dataset.task)
  // On a phone the booth sits below the buttons, so bring the printed ticket into view.
  if (innerWidth <= 860) $('slip').scrollIntoView({ block: 'center' })
}))
$('change').addEventListener('click', () => {
  serve('none')
  document.querySelector('.ask').scrollIntoView({ block: 'center' })
  document.querySelector('[data-task]').focus({ preventScroll: true })
})
serve('none')
