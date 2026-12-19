import tokensImg from './assets/ventanilla/tokens-color.png'
import contrastImg from './assets/ventanilla/contrast-comparison.png'
import typographyImg from './assets/ventanilla/typography.png'
import buttonsImg from './assets/ventanilla/buttons.png'
import spacingImg from './assets/ventanilla/spacing-grid.png'
import sitemapCurrentImg from './assets/ventanilla/sitemap-current.png'
import sitemapProposedImg from './assets/ventanilla/sitemap-proposed.png'
import journeyMapImg from './assets/ventanilla/journey-map.png'
import wireframesMobileImg from './assets/ventanilla/wireframes-mobile.png'
import googleSearchImg from './assets/ventanilla/google-search-rui.jpg'

const CASE_HASH = '#case/ventanilla-social'

const COPY = {
  en: {
    crumb: 'Case study — Ventanilla Social',
    back: 'Close',
    copyLink: 'Copy link',
    copied: 'Copied!',
    title: 'Untangling Colombia’s Social Welfare Portal',
    lead: 'As Colombia transitions from Sisbén IV to the Registro Universal de Ingresos (RUI), millions of households needed one answer: what group are we in? Instead, they hit login detours, 2.2:1 contrast, and unofficial lookalike sites. I audited the portal, interviewed citizens, rebuilt the information architecture, and prototyped a WCAG AA lookup using GOV.CO UI Kit 9.2.',
    meta: [
      { k: 'Role', v: 'UX/UI + prototype' },
      { k: 'Context', v: 'Academic' },
      { k: 'Date', v: 'November 2026' },
      { k: 'Scope', v: 'Main page' },
    ],
    kpis: [
      { v: '23', l: 'Usability issues found', cls: '' },
      { v: '0 / 2', l: 'Completed lookup alone', cls: '' },
      { v: '11 → 3', l: 'Homepage sections', cls: 'cs-kpi-accent' },
      { v: '2.2 → 14.8:1', l: 'Menu contrast', cls: 'cs-kpi-teal' },
    ],
    hookTag: 'The problem',
    hookTitle: 'Search pushed users to a fake site',
    hookBody: 'When searching “consultar RUI” on Google, the official <code>ventanillasocial.dnp.gov.co</code> portal failed to surface. Both interview participants clicked an unofficial lookalike (<code>ventanillasocial.co</code>)—and one typed their real national ID number into it. Even after reaching the real site, neither could finish a lookup without help because the button still said “Consulta Sisbén” and another path forced a login.',
    serpCap: 'Google results for “consultar rui”: unofficial domains (sisben-gov.co, consultarui.com), Facebook, and mintrabajo.gov.co appear above the DNP — and ventanillasocial.dnp.gov.co doesn’t show up.',
    journeyCap: '5-stage citizen journey map built around persona Marleny (48, mobile-first). Lowest emotional points: understanding the RUI and hunting for the lookup behind a login prompt.',
    demo1Tag: 'Accessibility & hierarchy',
    demo1Title: 'Try the contrast & accessibility upgrade',
    demo1Lead: 'The baseline portal failed WCAG AA on navigation (2.2:1), login (3.7:1), and helper copy (3.0:1). Toggle between the original colors and GOV.CO UI Kit 9.2 tokens—or test the live font-scaling and high-contrast toolbar from the mobile prototype.',
    demo1TitleBar: 'Preview',
    beforeBtn: 'Before (Current)',
    afterBtn: 'After (GOV.CO 9.2)',
    hcBtn: 'High contrast',
    rowNav: 'Navigation menu',
    rowLogin: 'Login / secondary button',
    rowHelp: 'Support / helper copy',
    navItem1: 'Consultar mi clasificación',
    navItem2: '¿Qué es el RUI?',
    navItem3: 'Ayuda',
    loginLabel: 'Ingresar a mi cuenta',
    helpBefore: 'Pase el cursor para más información',
    helpAfter: 'Toque la tarjeta para ver más información',
    iaTag: 'Information architecture',
    iaTitle: 'From 11 stacked sections to 3 citizen tasks',
    iaLead: 'The original page mixed citizens, technical decrees, geographic viewers, and six separate portals into one endless scroll. I modeled both site maps in PlantUML and separated institutional material into “Entidades y normativa.”',
    iaCurrentLabel: 'Current',
    iaProposedLabel: 'Proposed',
    iaCapProposed: '4 task-oriented menu groups and 3 focused homepage blocks centered on consulting without login.',
    iaCapCurrent: '3 conflicting header buttons, 7 flat menu links, and 11 stacked homepage sections.',
    demo2Tag: 'Interactive prototype',
    demo2Title: 'Test the no-login RUI lookup',
    demo2Lead: 'One of the biggest fixes was replacing “Consulta Sisbén” and login walls with a plain 2-field lookup, live error prevention, and color + text coded results explaining what the group actually means. Try typing letters or sample IDs below (fictitious data).',
    demo2TitleBar: 'Mini RUI Lookup Sandbox',
    ruiTag: 'Fictitious demo data',
    ruiHeading: 'Consulte su clasificación',
    ruiSub: 'Enter your document details. No account or login required.',
    ruiTypeLabel: 'Document type',
    ruiNumLabel: 'Document number',
    ruiPlaceholder: 'e.g. 53467788',
    ruiHelper: 'Digits only, no dots or spaces (5 to 10 digits).',
    ruiErrText: 'Enter numbers only, without dots or spaces (between 5 and 10 digits).',
    ruiSubmit: 'Check classification',
    ruiReset: 'Reset',
    ruiTryLabel: 'Try:',
    ruiTryB5: 'Sample B5',
    ruiTryD16: 'Sample D16',
    ruiTryInvalid: 'Invalid input',
    ruiResultHeading: 'Your lookup result',
    ruiConsulted: 'Demo lookup · fictitious record · November 2026',
    ruiNext: '<strong>Need context?</strong> Sign in only if you want to inspect the data used to calculate this group—or visit <strong>Ayuda &amp; Sisbén offices</strong> if your information does not match.',
    ruiAgain: 'Check another ID',
    dsTag: 'Design system & wireframes',
    dsTitle: 'Specs grounded in GOV.CO UI Kit 9.2',
    dsLead: 'Every token, typographic step, button state, and spacing rule was documented for handoff. Click any sheet to inspect it at full size.',
    gallery: [
      { img: tokensImg, alt: 'Color tokens sheet for Ventanilla Social', cap: 'Semantic color tokens separating Action (Cobalt), decorative Identity colors, Text, Surfaces, and States.' },
      { img: typographyImg, alt: 'Typography scale using Nunito Sans and Verdana', cap: 'Typography scale: Nunito Sans for headings/CTAs and Verdana (14 px minimum) for body legibility.' },
      { img: buttonsImg, alt: 'Primary and secondary button states and anatomy', cap: 'Button anatomy & states (Normal, Hover, Focus, Disabled): 48 px height (≥ 44×44 px target) and 3 px focus ring.' },
      { img: spacingImg, alt: '8px spacing scale and responsive grid', cap: '8 px spacing scale with a 12-column desktop grid (24 px gutter) and 1-column mobile layout (16 px margin).' },
      { img: contrastImg, alt: 'Before and after WCAG contrast comparison', cap: 'Measured before/after WCAG AA contrast upgrades across menu, login button, and support copy.' },
      { img: wireframesMobileImg, alt: 'Low-fidelity mobile wireframes', cap: 'Low-fidelity mobile wireframes covering home, drawer navigation, RUI guide, FAQs, and help hub.' },
    ],
    outTag: 'Outcomes & next steps',
    outTitle: 'What’s verified vs. what still needs testing',
    outLead: 'Because this is an academic UX/UI overhaul (no production repo shipped), I separate baseline measurements, verified design upgrades, and unvalidated assumptions clearly.',
    outcomes: [
      {
        title: 'Live site audit',
        items: [
          'Lighthouse mobile: 63/100 Performance, 79/100 Accessibility, 5.7 s LCP.',
          '23 Nielsen heuristic findings, 3 h1 tags, auto-carousel without pause.',
          '0 / 2 participants finished lookup alone; both hit ventanillasocial.co.',
        ],
      },
      {
        title: 'Redesign upgrades',
        items: [
          'Contrast raised: 2.2→14.8:1 (menu), 3.7→8.5:1 (login), 3.0→4.8:1 (helper).',
          'Homepage cut 11 → 3 blocks (−73%); menu links 7 → 4 (−43%).',
          '100% of button specs hit ≥ 44×44 px targets with explicit focus rings.',
        ],
      },
      {
        title: 'Recommendations',
        items: [
          'Moderated usability test with 5–8 citizens measuring time-on-task.',
          'SEO indexing & reporting unofficial lookalike domains.',
          'Design authenticated dashboard & full desktop a11y parity.',
        ],
      },
    ],
    zoomLabel: 'Zoom ↗',
    lightboxClose: 'Close ✕',
    groups: {
      a: { code: 'Grupo A3', pill: 'Grupo A: extreme poverty (A1–A5)', desc: 'Households with estimated monthly income up to $260,000 COP per person.' },
      b: { code: 'Grupo B5', pill: 'Grupo B: moderate poverty (B1–B7)', desc: 'Estimated income between $260,001 and $460,000 COP per person. Priority in housing, scholarships, and skills programs.' },
      c: { code: 'Grupo C9', pill: 'Grupo C: vulnerability (C1–C18)', desc: 'Estimated income between $460,001 and $1,300,000 COP per person.' },
      d: { code: 'Grupo D16', pill: 'Grupo D: non-vulnerable (D1–D21)', desc: 'Estimated income above $1,300,000 COP per person. Higher self-sufficiency above poverty thresholds.' },
    },
  },
  es: {
    crumb: 'Caso de estudio — Ventanilla Social',
    back: 'Cerrar',
    copyLink: 'Copiar enlace',
    copied: '¡Copiado!',
    title: 'Rediseño de la Ventanilla Social del DNP',
    lead: 'En plena transición del Sisbén IV al Registro Universal de Ingresos (RUI), millones de hogares necesitaban saber en qué grupo quedaron. En lugar de eso, encontraban muros de inicio de sesión, contraste de 2,2:1 y sitios no oficiales. Audité el portal, entrevisté ciudadanos, reestructuré la arquitectura y prototipé una consulta WCAG AA basada en el Kit UI 9.2 de GOV.CO.',
    meta: [
      { k: 'Rol', v: 'UX/UI + prototipo' },
      { k: 'Contexto', v: 'Académico' },
      { k: 'Fecha', v: 'Noviembre 2026' },
      { k: 'Alcance', v: 'Página principal' },
    ],
    kpis: [
      { v: '23', l: 'Problemas de usabilidad', cls: '' },
      { v: '0 / 2', l: 'Lograron consultar sin ayuda', cls: '' },
      { v: '11 → 3', l: 'Secciones en la portada', cls: 'cs-kpi-accent' },
      { v: '2,2 → 14,8:1', l: 'Contraste del menú', cls: 'cs-kpi-teal' },
    ],
    hookTag: 'El problema',
    hookTitle: 'La búsqueda llevaba a un sitio falso',
    hookBody: 'Al buscar “consultar RUI” en Google, el sitio oficial <code>ventanillasocial.dnp.gov.co</code> no aparecía. Las dos personas entrevistadas abrieron una página no oficial (<code>ventanillasocial.co</code>) y una incluso escribió allí su número de documento. Ya en el portal real, ninguna logró consultar sola porque el botón decía “Consulta Sisbén” y otro acceso exigía iniciar sesión.',
    serpCap: 'Resultados en Google al buscar “consultar rui”: aparecen sitios no oficiales (sisben-gov.co, consultarui.com), Facebook y mintrabajo.gov.co, y ventanillasocial.dnp.gov.co ni siquiera figura.',
    journeyCap: 'Mapa de recorrido de 5 etapas basado en Marleny (48 años, uso móvil). Los puntos más bajos: entender el RUI y buscar la consulta detrás de un inicio de sesión.',
    demo1Tag: 'Accesibilidad y jerarquía',
    demo1Title: 'Prueba la mejora de contraste y accesibilidad',
    demo1Lead: 'El sitio actual no cumplía WCAG AA en el menú (2,2:1), el botón de ingreso (3,7:1) ni el texto de apoyo (3,0:1). Alterna entre los colores originales y los tokens del Kit UI 9.2 de GOV.CO, o prueba la barra de tamaño de letra y alto contraste del prototipo móvil.',
    demo1TitleBar: 'Vista previa',
    beforeBtn: 'Antes (Actual)',
    afterBtn: 'Después (GOV.CO 9.2)',
    hcBtn: 'Alto contraste',
    rowNav: 'Menú de navegación',
    rowLogin: 'Botón de ingreso / secundario',
    rowHelp: 'Texto de apoyo',
    navItem1: 'Consultar mi clasificación',
    navItem2: '¿Qué es el RUI?',
    navItem3: 'Ayuda',
    loginLabel: 'Ingresar a mi cuenta',
    helpBefore: 'Pase el cursor para más información',
    helpAfter: 'Toque la tarjeta para ver más información',
    iaTag: 'Arquitectura de información',
    iaTitle: 'De 11 secciones apiladas a 3 tareas ciudadanas',
    iaLead: 'La página original mezclaba ciudadanía, decretos, visor geográfico y seis portales distintos en un solo scroll largo. Modelé ambos mapas en PlantUML y moví lo técnico a “Entidades y normativa”.',
    iaCurrentLabel: 'Actual',
    iaProposedLabel: 'Propuesta',
    iaCapProposed: 'Menú de 4 grupos por tarea y portada de 3 bloques centrada en consultar sin login.',
    iaCapCurrent: '3 botones confusos en el encabezado, 7 enlaces planos y 11 secciones mezcladas.',
    demo2Tag: 'Prototipo interactivo',
    demo2Title: 'Prueba la consulta sin iniciar sesión',
    demo2Lead: 'El cambio clave fue reemplazar “Consulta Sisbén” y los desvíos de login por un formulario de 2 campos, validación en vivo y resultados con color + texto que explican el grupo. Prueba escribir letras o ejemplos ficticios.',
    demo2TitleBar: 'Mini simulador de consulta RUI',
    ruiTag: 'Datos ficticios de demo',
    ruiHeading: 'Consulte su clasificación',
    ruiSub: 'Escriba los datos de su documento. No necesita iniciar sesión.',
    ruiTypeLabel: 'Tipo de documento',
    ruiNumLabel: 'Número de documento',
    ruiPlaceholder: 'ej. 53467788',
    ruiHelper: 'Escríbalo sin puntos ni espacios (entre 5 y 10 dígitos).',
    ruiErrText: 'Escriba solo números, sin puntos ni espacios (entre 5 y 10 dígitos).',
    ruiSubmit: 'Consultar',
    ruiReset: 'Limpiar',
    ruiTryLabel: 'Probar:',
    ruiTryB5: 'Ejemplo B5',
    ruiTryD16: 'Ejemplo D16',
    ruiTryInvalid: 'Dato inválido',
    ruiResultHeading: 'Resultado de su consulta',
    ruiConsulted: 'Demo · registro ficticio · noviembre de 2026',
    ruiNext: '<strong>¿Quiere saber por qué?</strong> Ingrese a su cuenta solo si desea revisar la información del cálculo, o vaya a <strong>Ayuda y oficinas del Sisbén</strong> si sus datos no coinciden.',
    ruiAgain: 'Hacer otra consulta',
    dsTag: 'Sistema de diseño y wireframes',
    dsTitle: 'Especificaciones basadas en el Kit UI 9.2 de GOV.CO',
    dsLead: 'Documenté tokens de color, escala tipográfica, estados de botones y cuadrícula para facilitar el handoff. Haz clic en cualquier lámina para verla en grande.',
    gallery: [
      { img: tokensImg, alt: 'Tokens de color de Ventanilla Social', cap: 'Tokens semánticos: Acción (cobalto), Identidad decorativa, Texto, Superficies y Estados.' },
      { img: typographyImg, alt: 'Escala tipográfica con Nunito Sans y Verdana', cap: 'Escala tipográfica: Nunito Sans para títulos/botones y Verdana (mínimo 14 px) para lectura.' },
      { img: buttonsImg, alt: 'Estados y anatomía de botones', cap: 'Anatomía y estados (Normal, Hover, Foco, Deshabilitado): 48 px de alto (mín. 44×44 px) y foco de 3 px.' },
      { img: spacingImg, alt: 'Espaciado de 8 px y cuadrícula responsiva', cap: 'Escala de 8 px con cuadrícula de 12 columnas en escritorio y 1 columna con margen de 16 px en móvil.' },
      { img: contrastImg, alt: 'Comparación de contraste antes y después', cap: 'Mejoras de contraste medidas frente al mínimo 4,5:1 del Kit UI 9.2 de GOV.CO.' },
      { img: wireframesMobileImg, alt: 'Wireframes de baja fidelidad en celular', cap: 'Wireframes móviles de baja fidelidad: inicio, menú, guía del RUI, preguntas frecuentes y ayuda.' },
    ],
    outTag: 'Resultados y siguientes pasos',
    outTitle: 'Qué está verificado y qué falta validar',
    outLead: 'Al tratarse de una propuesta académica (sin código en producción), separo con claridad el diagnóstico real, las mejoras verificadas y las pruebas pendientes.',
    outcomes: [
      {
        title: 'Auditoría del sitio real',
        items: [
          'Lighthouse móvil: 63/100 rendimiento, 79/100 accesibilidad, 5,7 s LCP.',
          '23 hallazgos de Nielsen, 3 títulos h1 y carrusel sin pausa.',
          '0 / 2 personas completaron la tarea solas; ambas cayeron en ventanillasocial.co.',
        ],
      },
      {
        title: 'Mejoras aplicadas',
        items: [
          'Contraste: 2,2→14,8:1 (menú), 3,7→8,5:1 (ingreso), 3,0→4,8:1 (apoyo).',
          'Portada reducida 11 → 3 bloques (−73 %); menú 7 → 4 (−43 %).',
          '100 % de botones cumplen mínimo 44×44 px con anillo de foco.',
        ],
      },
      {
        title: 'Recomendaciones',
        items: [
          'Probar el mockup con 5 a 8 ciudadanos midiendo tiempos.',
          'Indexar el sitio oficial en Google y reportar clones.',
          'Diseñar el panel con sesión iniciada y paridad total de accesibilidad.',
        ],
      },
    ],
    zoomLabel: 'Ampliar ↗',
    lightboxClose: 'Cerrar ✕',
    groups: {
      a: { code: 'Grupo A3', pill: 'Grupo A: pobreza extrema (A1 a A5)', desc: 'Hogares con ingresos estimados de hasta $260.000 COP al mes por persona.' },
      b: { code: 'Grupo B5', pill: 'Grupo B: pobreza moderada (B1 a B7)', desc: 'Ingresos entre $260.001 y $460.000 COP por integrante. Prioridad en subsidios habitacionales, becas y competencias.' },
      c: { code: 'Grupo C9', pill: 'Grupo C: vulnerabilidad (C1 a C18)', desc: 'Ingresos estimados entre $460.001 y $1.300.000 COP por persona.' },
      d: { code: 'Grupo D16', pill: 'Grupo D: no vulnerable (D1 a D21)', desc: 'Ingresos superiores a $1.300.000 COP por persona. Familias que superan los umbrales de pobreza.' },
    },
  },
}

function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;')
}

export function initCaseStudy(lenis) {
  const root = document.getElementById('dossier-root')
  if (!root) return { syncSiteLang() {} }

  const state = {
    isOpen: false,
    lang: document.documentElement.lang === 'es' ? 'es' : 'en',
    contrastMode: 'after',
    fontScale: 1,
    highContrast: false,
    ruiResult: null,
    ruiError: '',
    ruiDocType: 'Cédula de ciudadanía',
    ruiDocNum: '',
    lastFocus: null,
  }

  root.innerHTML = `
    <div class="dossier-backdrop" id="dossier-backdrop" aria-hidden="true">
      <div class="dossier-sheet" role="dialog" aria-modal="true" aria-labelledby="dossier-heading">
        <div class="dossier-topbar" id="dossier-topbar"></div>
        <div class="dossier-scroll" id="dossier-scroll" data-lenis-prevent>
          <div class="dossier-inner" id="dossier-inner"></div>
        </div>
      </div>
    </div>
    <div class="cs-lightbox" id="cs-lightbox" aria-hidden="true" role="dialog" aria-modal="true">
      <button type="button" class="cs-lightbox-close" id="cs-lightbox-close">Close ✕</button>
      <img id="cs-lightbox-img" src="" alt="" />
      <p class="cs-lightbox-cap" id="cs-lightbox-cap"></p>
    </div>
  `

  const backdrop = document.getElementById('dossier-backdrop')
  const topbar = document.getElementById('dossier-topbar')
  const scrollEl = document.getElementById('dossier-scroll')
  const inner = document.getElementById('dossier-inner')
  const lightbox = document.getElementById('cs-lightbox')
  const lightboxImg = document.getElementById('cs-lightbox-img')
  const lightboxCap = document.getElementById('cs-lightbox-cap')
  const lightboxClose = document.getElementById('cs-lightbox-close')

  function openLightbox(src, alt, cap) {
    lightboxImg.src = src
    lightboxImg.alt = alt || cap || ''
    lightboxCap.textContent = cap || ''
    lightboxClose.textContent = COPY[state.lang].lightboxClose
    lightbox.classList.add('is-open')
    lightbox.setAttribute('aria-hidden', 'false')
    lightboxClose.focus()
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open')
    lightbox.setAttribute('aria-hidden', 'true')
  }

  lightboxClose.addEventListener('click', closeLightbox)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox()
  })

  function renderTopbar() {
    const t = COPY[state.lang]
    topbar.innerHTML = `
      <div class="dossier-topbar-left">
        <button type="button" class="dossier-close-btn" id="dossier-close"><span class="dossier-back-arrow" aria-hidden="true">←</span><span>${t.back}</span></button>
        <span class="dossier-crumb">${t.crumb}</span>
      </div>
      <div class="dossier-topbar-right">
        <button type="button" class="dossier-copy-btn" id="dossier-copy">${t.copyLink}</button>
        <div class="dossier-lang" role="group" aria-label="Case study language">
          <button type="button" data-cs-lang="en" aria-pressed="${state.lang === 'en'}">EN</button>
          <button type="button" data-cs-lang="es" aria-pressed="${state.lang === 'es'}">ES</button>
        </div>
      </div>
      <div class="dossier-progress" id="dossier-progress"></div>
    `

    document.getElementById('dossier-close').addEventListener('click', () => closeDossier(true))

    const copyBtn = document.getElementById('dossier-copy')
    copyBtn.addEventListener('click', async () => {
      const url = `${window.location.origin}${window.location.pathname}${CASE_HASH}`
      try {
        await navigator.clipboard.writeText(url)
      } catch {
        // Fallback silently if clipboard API is unavailable
      }
      copyBtn.textContent = t.copied
      copyBtn.classList.add('is-copied')
      setTimeout(() => {
        if (!copyBtn.isConnected) return
        copyBtn.textContent = COPY[state.lang].copyLink
        copyBtn.classList.remove('is-copied')
      }, 1600)
    })

    topbar.querySelectorAll('[data-cs-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.csLang
        renderAll()
      })
    })
  }

  function renderContrastRatios() {
    const isBefore = state.contrastMode === 'before'
    const isHc = state.highContrast
    if (isHc) {
      return [
        { cls: 'is-pass', txt: '21:1 — AAA' },
        { cls: 'is-pass', txt: '14.5:1 — AAA' },
        { cls: 'is-pass', txt: '21:1 — AAA' },
      ]
    }
    if (isBefore) {
      return [
        { cls: 'is-fail', txt: '2.2:1 — Fail' },
        { cls: 'is-fail', txt: '3.7:1 — Fail' },
        { cls: 'is-fail', txt: '3.0:1 — Fail' },
      ]
    }
    return [
      { cls: 'is-pass', txt: '14.8:1 — AA+' },
      { cls: 'is-pass', txt: '8.5:1 — AA+' },
      { cls: 'is-pass', txt: '4.8:1 — AA' },
    ]
  }

  function renderRuiContent() {
    const t = COPY[state.lang]
    if (state.ruiResult) {
      const g = t.groups[state.ruiResult]
      return `
        <div class="rui-content">
          <h3>${t.ruiResultHeading}</h3>
          <div class="rui-result-card group-${state.ruiResult}">
            <div class="rui-result-code">${g.code}</div>
            <span class="rui-result-pill">${g.pill}</span>
            <p class="rui-result-text">${g.desc}</p>
            <span class="rui-result-date">${t.ruiConsulted}</span>
          </div>
          <div class="rui-next-steps">${t.ruiNext}</div>
          <div class="rui-actions">
            <button type="button" class="rui-btn-primary" id="rui-again">${t.ruiAgain}</button>
          </div>
        </div>
      `
    }

    return `
      <form class="rui-content" id="rui-form" novalidate>
        <h3>${t.ruiHeading}</h3>
        <p class="rui-subtitle">${t.ruiSub}</p>
        <div class="rui-field">
          <label for="rui-doc-type">${t.ruiTypeLabel}</label>
          <select id="rui-doc-type">
            <option ${state.ruiDocType === 'Cédula de ciudadanía' ? 'selected' : ''}>Cédula de ciudadanía</option>
            <option ${state.ruiDocType === 'Cédula de extranjería' ? 'selected' : ''}>Cédula de extranjería</option>
            <option ${state.ruiDocType === 'Tarjeta de identidad' ? 'selected' : ''}>Tarjeta de identidad</option>
          </select>
        </div>
        <div class="rui-field">
          <label for="rui-doc-num">${t.ruiNumLabel}</label>
          <input
            id="rui-doc-num"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            value="${escapeAttr(state.ruiDocNum)}"
            placeholder="${t.ruiPlaceholder}"
            class="${state.ruiError ? 'is-invalid' : ''}"
            aria-invalid="${state.ruiError ? 'true' : 'false'}"
            aria-describedby="rui-helper rui-error"
          />
          <span class="rui-helper" id="rui-helper">${t.ruiHelper}</span>
          <span class="rui-error" id="rui-error" role="alert">${state.ruiError}</span>
        </div>
        <div class="rui-samples">
          <span>${t.ruiTryLabel}</span>
          <button type="button" data-sample="53467788">${t.ruiTryB5}</button>
          <button type="button" data-sample="324324">${t.ruiTryD16}</button>
          <button type="button" data-sample="64FF">${t.ruiTryInvalid}</button>
        </div>
        <div class="rui-actions">
          <button type="submit" class="rui-btn-primary">${t.ruiSubmit}</button>
          <button type="button" class="rui-btn-secondary" id="rui-reset">${t.ruiReset}</button>
        </div>
      </form>
    `
  }

  function classifyDocNumber(num) {
    if (num === '53467788') return 'b'
    if (num === '324324') return 'd'
    const last = Number(num[num.length - 1])
    if (last <= 1) return 'a'
    if (last <= 4) return 'b'
    if (last <= 7) return 'c'
    return 'd'
  }

  function validateAndSubmit(rawVal) {
    const t = COPY[state.lang]
    const trimmed = rawVal.trim()
    state.ruiDocNum = rawVal
    if (!/^\d{5,10}$/.test(trimmed)) {
      state.ruiError = t.ruiErrText
      state.ruiResult = null
      refreshRuiBox()
      const inp = document.getElementById('rui-doc-num')
      if (inp) inp.focus()
      return
    }
    state.ruiError = ''
    state.ruiResult = classifyDocNumber(trimmed)
    refreshRuiBox()
  }

  function refreshRuiBox() {
    const box = document.getElementById('rui-box')
    if (!box) return
    box.innerHTML = renderRuiContent()
    bindRuiHandlers()
  }

  function bindRuiHandlers() {
    const form = document.getElementById('rui-form')
    if (form) {
      const sel = document.getElementById('rui-doc-type')
      const inp = document.getElementById('rui-doc-num')
      sel.addEventListener('change', () => { state.ruiDocType = sel.value })
      inp.addEventListener('input', () => {
        state.ruiDocNum = inp.value
        if (state.ruiError && /^\d{5,10}$/.test(inp.value.trim())) {
          state.ruiError = ''
          inp.classList.remove('is-invalid')
          inp.setAttribute('aria-invalid', 'false')
          const err = document.getElementById('rui-error')
          if (err) err.textContent = ''
        }
      })
      form.addEventListener('submit', (e) => {
        e.preventDefault()
        validateAndSubmit(inp.value)
      })
      form.querySelectorAll('[data-sample]').forEach((btn) => {
        btn.addEventListener('click', () => {
          validateAndSubmit(btn.dataset.sample)
        })
      })
      document.getElementById('rui-reset').addEventListener('click', () => {
        state.ruiDocNum = ''
        state.ruiError = ''
        state.ruiResult = null
        refreshRuiBox()
      })
    }

    const again = document.getElementById('rui-again')
    if (again) {
      again.addEventListener('click', () => {
        state.ruiResult = null
        state.ruiError = ''
        refreshRuiBox()
      })
    }
  }

  function renderBody() {
    const t = COPY[state.lang]
    const ratios = renderContrastRatios()

    inner.innerHTML = `
      <header>
        <h1 class="cs-title" id="dossier-heading">${t.title}</h1>
        <dl class="cs-meta-grid">
          ${t.meta.map((m) => `<div class="cs-meta-item"><dt>${m.k}</dt><dd>${m.v}</dd></div>`).join('')}
        </dl>
        <p class="cs-lead">${t.lead}</p>
      </header>

      <div class="cs-kpi-row">
        ${t.kpis.map((k) => `<div class="cs-kpi ${k.cls}"><strong>${k.v}</strong><span class="cs-kpi-label">${k.l}</span></div>`).join('')}
      </div>

      <section class="cs-section">
        <div class="cs-problem-grid">
          <div class="cs-problem-copy">
            <span class="cs-section-tag">${t.hookTag}</span>
            <h2>${t.hookTitle}</h2>
            <p>${t.hookBody}</p>
          </div>
          <figure class="cs-figure cs-serp-figure">
            <button type="button" class="cs-zoom-btn" data-zoom-src="${googleSearchImg}" data-zoom-cap="${escapeAttr(t.serpCap)}">
              <img src="${googleSearchImg}" alt="Google search results for consultar rui" loading="lazy" />
              <span class="cs-zoom-hint">${t.zoomLabel}</span>
            </button>
            <figcaption>${t.serpCap}</figcaption>
          </figure>
        </div>
        <figure class="cs-figure">
          <button type="button" class="cs-zoom-btn" data-zoom-src="${journeyMapImg}" data-zoom-cap="${escapeAttr(t.journeyCap)}">
            <img src="${journeyMapImg}" alt="User journey map for consulting the RUI" loading="lazy" />
            <span class="cs-zoom-hint">${t.zoomLabel}</span>
          </button>
          <figcaption>${t.journeyCap}</figcaption>
        </figure>
      </section>

      <section class="cs-section">
        <span class="cs-section-tag">${t.demo1Tag}</span>
        <h2>${t.demo1Title}</h2>
        <p>${t.demo1Lead}</p>
        <div class="cs-demo">
          <div class="cs-demo-header">
            <span class="cs-demo-title">${t.demo1TitleBar}</span>
            <div class="cs-seg" role="group" aria-label="Contrast comparison mode">
              <button type="button" class="is-bad" data-contrast-mode="before" aria-pressed="${state.contrastMode === 'before'}">${t.beforeBtn}</button>
              <button type="button" class="is-good" data-contrast-mode="after" aria-pressed="${state.contrastMode === 'after'}">${t.afterBtn}</button>
            </div>
          </div>
          <div class="cs-demo-body contrast-stage ${state.highContrast ? 'is-hc' : ''}" id="contrast-stage">
            <div class="a11y-toolbar-sim">
              <div class="a11y-btns">
                <button type="button" id="sim-font-up">A+</button>
                <button type="button" id="sim-font-down">A−</button>
                <button type="button" id="sim-hc-toggle" aria-pressed="${state.highContrast}">${t.hcBtn}</button>
              </div>
            </div>
            <div class="contrast-rows" id="contrast-rows" data-mode="${state.contrastMode}" style="--sim-scale:${state.fontScale}">
              <div class="contrast-row">
                <span class="contrast-row-label">${t.rowNav}</span>
                <div class="contrast-sample-nav">
                  <span class="nav-active">${t.navItem1}</span>
                  <span>${t.navItem2}</span>
                  <span>${t.navItem3}</span>
                </div>
                <span class="contrast-ratio-badge ${ratios[0].cls}">${ratios[0].txt}</span>
              </div>
              <div class="contrast-row">
                <span class="contrast-row-label">${t.rowLogin}</span>
                <div><span class="contrast-sample-btn">${t.loginLabel}</span></div>
                <span class="contrast-ratio-badge ${ratios[1].cls}">${ratios[1].txt}</span>
              </div>
              <div class="contrast-row">
                <span class="contrast-row-label">${t.rowHelp}</span>
                <div class="contrast-sample-help">${state.contrastMode === 'before' && !state.highContrast ? t.helpBefore : t.helpAfter}</div>
                <span class="contrast-ratio-badge ${ratios[2].cls}">${ratios[2].txt}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="cs-section">
        <span class="cs-section-tag">${t.iaTag}</span>
        <h2>${t.iaTitle}</h2>
        <p>${t.iaLead}</p>
        <div class="ia-compare">
          <div class="ia-col">
            <span class="ia-col-label">${t.iaCurrentLabel}</span>
            <figure class="cs-figure">
              <button type="button" class="cs-zoom-btn" data-zoom-src="${sitemapCurrentImg}" data-zoom-cap="${escapeAttr(t.iaCapCurrent)}">
                <img src="${sitemapCurrentImg}" alt="Current site map for Ventanilla Social" loading="lazy" />
                <span class="cs-zoom-hint">${t.zoomLabel}</span>
              </button>
              <figcaption>${t.iaCapCurrent}</figcaption>
            </figure>
          </div>
          <div class="ia-col">
            <span class="ia-col-label">${t.iaProposedLabel}</span>
            <figure class="cs-figure">
              <button type="button" class="cs-zoom-btn" data-zoom-src="${sitemapProposedImg}" data-zoom-cap="${escapeAttr(t.iaCapProposed)}">
                <img src="${sitemapProposedImg}" alt="Proposed site map for Ventanilla Social" loading="lazy" />
                <span class="cs-zoom-hint">${t.zoomLabel}</span>
              </button>
              <figcaption>${t.iaCapProposed}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="cs-section">
        <span class="cs-section-tag">${t.demo2Tag}</span>
        <h2>${t.demo2Title}</h2>
        <p>${t.demo2Lead}</p>
        <div class="rui-frame">
          <div class="rui-govbar"><span>GOV.CO</span><span>Ventanilla Social</span></div>
          <div id="rui-box">${renderRuiContent()}</div>
        </div>
      </section>

      <section class="cs-section">
        <span class="cs-section-tag">${t.dsTag}</span>
        <h2>${t.dsTitle}</h2>
        <p>${t.dsLead}</p>
        <div class="cs-gallery">
          ${t.gallery.map((g) => `
            <figure class="cs-figure">
              <button type="button" class="cs-zoom-btn" data-zoom-src="${g.img}" data-zoom-cap="${escapeAttr(g.cap)}">
                <img src="${g.img}" alt="${escapeAttr(g.alt)}" loading="lazy" />
                <span class="cs-zoom-hint">${t.zoomLabel}</span>
              </button>
              <figcaption>${g.cap}</figcaption>
            </figure>
          `).join('')}
        </div>
      </section>

      <section class="cs-section">
        <span class="cs-section-tag">${t.outTag}</span>
        <h2>${t.outTitle}</h2>
        <p>${t.outLead}</p>
        <div class="cs-outcomes">
          ${t.outcomes.map((o) => `
            <article class="cs-outcome-col">
              <h3>${o.title}</h3>
              <ul>${o.items.map((item) => `<li>${item}</li>`).join('')}</ul>
            </article>
          `).join('')}
        </div>
      </section>
    `

    // Contrast toggle bindings
    inner.querySelectorAll('[data-contrast-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.contrastMode = btn.dataset.contrastMode
        renderBody()
      })
    })
    document.getElementById('sim-font-up').addEventListener('click', () => {
      state.fontScale = Math.min(1.28, Number((state.fontScale + 0.14).toFixed(2)))
      const rows = document.getElementById('contrast-rows')
      if (rows) rows.style.setProperty('--sim-scale', String(state.fontScale))
    })
    document.getElementById('sim-font-down').addEventListener('click', () => {
      state.fontScale = Math.max(0.92, Number((state.fontScale - 0.14).toFixed(2)))
      const rows = document.getElementById('contrast-rows')
      if (rows) rows.style.setProperty('--sim-scale', String(state.fontScale))
    })
    document.getElementById('sim-hc-toggle').addEventListener('click', () => {
      state.highContrast = !state.highContrast
      renderBody()
    })

    // Lightbox bindings
    inner.querySelectorAll('[data-zoom-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = btn.querySelector('img')
        openLightbox(btn.dataset.zoomSrc, img ? img.alt : '', btn.dataset.zoomCap)
      })
    })

    // Mini RUI lookup sandbox
    bindRuiHandlers()
  }

  function renderAll() {
    renderTopbar()
    renderBody()
    updateProgress()
  }

  function updateProgress() {
    const bar = document.getElementById('dossier-progress')
    if (!bar) return
    const max = scrollEl.scrollHeight - scrollEl.clientHeight
    const pct = max > 0 ? (scrollEl.scrollTop / max) * 100 : 0
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`
  }

  scrollEl.addEventListener('scroll', updateProgress, { passive: true })

  function openDossier(pushHash = true) {
    if (state.isOpen) return
    state.lastFocus = document.activeElement
    state.isOpen = true
    renderAll()
    scrollEl.scrollTop = 0
    backdrop.classList.add('is-open')
    backdrop.setAttribute('aria-hidden', 'false')
    document.body.classList.add('dossier-open')
    if (lenis) lenis.stop()
    if (pushHash && window.location.hash !== CASE_HASH) {
      history.pushState(null, '', CASE_HASH)
    }
    requestAnimationFrame(() => {
      const closeBtn = document.getElementById('dossier-close')
      if (closeBtn) closeBtn.focus()
    })
  }

  function closeDossier(updateHash = true) {
    if (!state.isOpen) return
    closeLightbox()
    state.isOpen = false
    backdrop.classList.remove('is-open')
    backdrop.setAttribute('aria-hidden', 'true')
    document.body.classList.remove('dossier-open')
    if (lenis) lenis.start()
    if (updateHash && window.location.hash === CASE_HASH) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus()
    }
  }

  // Trigger card(s)
  document.querySelectorAll('[data-open-case="ventanilla-social"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault()
      openDossier(true)
    })
  })

  // Backdrop click closes dossier
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDossier(true)
  })

  // Escape key closes lightbox first, then dossier
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    if (lightbox.classList.contains('is-open')) {
      closeLightbox()
    } else if (state.isOpen) {
      closeDossier(true)
    }
  })

  // Browser back/forward + direct shareable URL support
  window.addEventListener('hashchange', () => {
    if (window.location.hash === CASE_HASH) {
      openDossier(false)
    } else if (state.isOpen) {
      closeDossier(false)
    }
  })

  if (window.location.hash === CASE_HASH) {
    openDossier(false)
  }

  return {
    syncSiteLang(lang) {
      const next = lang === 'es' ? 'es' : 'en'
      state.lang = next
      if (state.isOpen) renderAll()
    },
  }
}
