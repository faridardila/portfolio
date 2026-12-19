import professionalsImg from './assets/1cchampionship.jpg'
import contest1cImg from './assets/second_championship.png'
import hackathonImg from './assets/hackathon.png'

const WINS_DATA = {
  professionals: {
    img: professionalsImg,
    alt: 'Farid competing at the 2024 Professionals Championship finals in St. Petersburg',
    pos: 'center 70%',
    en: {
      back: 'Close',
      title: '2nd Place Worldwide — Professionals Championship',
      meta: [
        { k: 'Event', v: '2024 Finals' },
        { k: 'Location', v: 'St. Petersburg, Russia' },
      ],
      bullets: [
        'Represented Colombia in an international competition featuring top talent across Russia, Belarus, Kazakhstan, Colombia, and the Philippines.',
        'Engineered a secure RESTful API bridge connecting local 1C Enterprise ERP systems with GitLab, automating sync protocols, webhooks, and token authentication.',
        'Built and delivered end-to-end enterprise automation workflows under strict timed evaluations.',
      ],
    },
    es: {
      back: 'Cerrar',
      title: '2.º Lugar Mundial — Professionals Championship',
      meta: [
        { k: 'Evento', v: 'Finales 2024' },
        { k: 'Lugar', v: 'San Petersburgo, Rusia' },
      ],
      bullets: [
        'Representé a Colombia frente a talento internacional de Rusia, Bielorrusia, Kazajistán, Colombia y Filipinas.',
        'Desarrollé un puente REST API seguro entre sistemas ERP 1C Enterprise locales y GitLab, automatizando sincronización, webhooks y autenticación por tokens.',
        'Implementé flujos completos de automatización empresarial bajo evaluaciones cronometradas de alta exigencia.',
      ],
    },
  },
  contest1c: {
    img: contest1cImg,
    alt: 'Farid with teammates in front of the 1C International Programming Contest wall',
    pos: 'center 38%',
    en: {
      back: 'Close',
      title: 'Top 230 Finalist — 1C International Programming Contest',
      meta: [
        { k: 'Event', v: '1C International Contest' },
        { k: 'Location', v: 'Moscow, Russia' },
      ],
      bullets: [
        'Selected among the top 230 international finalists out of more than 5,000 participating students worldwide.',
        'Authored and optimized complex multi-table relational SQL queries to solve real enterprise data problems under timed conditions.',
        'Competed alongside international peers solving algorithmic and database architecture challenges in the 1C Enterprise ecosystem.',
      ],
    },
    es: {
      back: 'Cerrar',
      title: 'Top 230 Finalista — 1C International Programming Contest',
      meta: [
        { k: 'Evento', v: '1C International Contest' },
        { k: 'Lugar', v: 'Moscú, Rusia' },
      ],
      bullets: [
        'Seleccionado entre los 230 finalistas internacionales de más de 5.000 estudiantes participantes en todo el mundo.',
        'Escribí y optimicé consultas SQL relacionales complejas de múltiples tablas bajo condiciones estrictas de tiempo.',
        'Competí junto a estudiantes internacionales resolviendo retos de algoritmos y arquitectura de datos en el ecosistema 1C Enterprise.',
      ],
    },
  },
  hackathon: {
    img: hackathonImg,
    alt: 'Farid and team holding the $5,000 USD winning check at the Innova-TIC Hackathon',
    pos: 'center 25%',
    en: {
      back: 'Close',
      title: '1st Place — Innova-TIC Water & Sanitation Hackathon',
      meta: [
        { k: 'Date', v: 'August 2025' },
        { k: 'Location', v: 'Bogotá, Colombia' },
        { k: 'Organizers', v: 'Cewas, YWS & IDB (EAAB)' },
        { k: 'Prize', v: '$5,000 USD seed funding' },
      ],
      bullets: [
        'Co-designed and prototyped one of the 3 winning end-to-end ICT solutions tackling critical water access and sanitation challenges in Bogotá.',
        'Awarded $5,000 USD in seed funding and selected for the incubation program to pilot the solution with Bogotá’s Water Company (EAAB).',
        'Scaled the hackathon prototype into the Agua Avanza Digital initiative through field research and iterative testing with local communities.',
      ],
    },
    es: {
      back: 'Cerrar',
      title: '1.er Lugar — Hackathon Innova-TIC Agua y Saneamiento',
      meta: [
        { k: 'Fecha', v: 'Agosto 2025' },
        { k: 'Lugar', v: 'Bogotá, Colombia' },
        { k: 'Organizan', v: 'Cewas, YWS y BID (EAAB)' },
        { k: 'Premio', v: '$5.000 USD capital semilla' },
      ],
      bullets: [
        'Codiseñé y prototipé una de las 3 soluciones TIC ganadoras para atender retos críticos de acceso a agua potable y saneamiento en Bogotá.',
        'Obtuvimos $5.000 USD de capital semilla y acceso al programa de incubación para un piloto junto a la Empresa de Acueducto y Alcantarillado de Bogotá (EAAB).',
        'Escalamos el prototipo hacia la iniciativa Agua Avanza Digital mediante investigación de campo y pruebas iterativas con comunidades locales.',
      ],
    },
  },
}

export function initWinsModal(lenis) {
  const root = document.getElementById('wins-modal-root')
  if (!root) return { syncSiteLang() {} }

  const state = {
    isOpen: false,
    activeKey: null,
    lang: document.documentElement.lang === 'es' ? 'es' : 'en',
    lastFocus: null,
  }

  root.innerHTML = `
    <div class="win-backdrop" id="win-backdrop" aria-hidden="true">
      <div class="win-sheet" role="dialog" aria-modal="true" aria-labelledby="win-heading">
        <div class="dossier-topbar" id="win-topbar"></div>
        <div class="win-scroll" data-lenis-prevent>
          <div class="win-inner" id="win-inner"></div>
        </div>
      </div>
    </div>
  `

  const backdrop = document.getElementById('win-backdrop')
  const topbar = document.getElementById('win-topbar')
  const inner = document.getElementById('win-inner')

  function render() {
    if (!state.activeKey || !WINS_DATA[state.activeKey]) return
    const item = WINS_DATA[state.activeKey]
    const t = item[state.lang]

    topbar.innerHTML = `
      <div class="dossier-topbar-left">
        <button type="button" class="win-close-btn" id="win-close">
          <span class="dossier-back-arrow" aria-hidden="true">←</span>
          <span>${t.back}</span>
        </button>
      </div>
      <div class="dossier-topbar-right">
        <div class="dossier-lang" role="group" aria-label="Achievement language">
          <button type="button" data-win-lang="en" aria-pressed="${state.lang === 'en'}">EN</button>
          <button type="button" data-win-lang="es" aria-pressed="${state.lang === 'es'}">ES</button>
        </div>
      </div>
    `

    inner.innerHTML = `
      <figure class="win-figure">
        <img src="${item.img}" alt="${item.alt}" style="object-position:${item.pos || 'center'};" />
      </figure>
      <div class="win-copy">
        <h2 class="win-title" id="win-heading">${t.title}</h2>
        <dl class="cs-meta-grid win-meta">
          ${t.meta.map((m) => `<div class="cs-meta-item"><dt>${m.k}</dt><dd>${m.v}</dd></div>`).join('')}
        </dl>
        <ul class="win-bullets">
          ${t.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `

    document.getElementById('win-close').addEventListener('click', close)
    topbar.querySelectorAll('[data-win-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.winLang
        render()
      })
    })
  }

  function open(key) {
    if (!WINS_DATA[key]) return
    state.lastFocus = document.activeElement
    state.activeKey = key
    state.isOpen = true
    render()
    backdrop.classList.add('is-open')
    backdrop.setAttribute('aria-hidden', 'false')
    document.body.classList.add('dossier-open')
    if (lenis) lenis.stop()
    requestAnimationFrame(() => {
      const btn = document.getElementById('win-close')
      if (btn) btn.focus()
    })
  }

  function close() {
    if (!state.isOpen) return
    state.isOpen = false
    backdrop.classList.remove('is-open')
    backdrop.setAttribute('aria-hidden', 'true')
    document.body.classList.remove('dossier-open')
    if (lenis) lenis.start()
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus()
    }
  }

  document.querySelectorAll('[data-open-win]').forEach((el) => {
    el.addEventListener('click', () => open(el.dataset.openWin))
  })

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isOpen) close()
  })

  return {
    syncSiteLang(lang) {
      state.lang = lang === 'es' ? 'es' : 'en'
      if (state.isOpen) render()
    },
  }
}
