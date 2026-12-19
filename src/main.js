import './style.css'
import './case-study.css'
import 'lenis/dist/lenis.css'
import Lenis from 'lenis'
import cvPdf from './assets/cv2.pdf'
import { initCaseStudy } from './case-study.js'

// Enlace al CV empaquetado por Vite
const cvLink = document.querySelector('.cv-link');
if (cvLink) {
  cvLink.href = cvPdf;
}

// Configuración de Lenis: Scroll con inercia y desaceleración suave (Momentum)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Navegación suave con Lenis al hacer clic en enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const hash = anchor.getAttribute('href');
    if (!hash || hash.startsWith('#case/')) return;
    if (hash === '#' || hash === '#top') {
      e.preventDefault();
      lenis.scrollTo(0);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      lenis.scrollTo(target, { offset: -90 });
    }
  });
});

/* ==========================================================================
   SELECTOR DE IDIOMA: traduce los titulares marcados con data-i18n
   ========================================================================== */
// `sub` lleva <strong> para resaltar lo importante; se inserta con innerHTML (texto propio, estático)
const I18N = {
  en: {
    hi: 'Hello!', name: 'I’m Farid',
    sub: 'I’m a <strong>UI/UX designer and developer</strong> studying Systems &amp; Computing Engineering at Universidad Nacional de Colombia. I turn complex problems, from newborn health monitoring to water conservation, into <strong>clear, usable interfaces</strong>, and I build them myself. <strong>2nd place worldwide</strong> at the 2024 Professionals Championship and <strong>1st place at the Innova-TIC Hackathon</strong>.',
    work: 'Selected work', wins: 'Wins', talk: 'Got an idea? Let’s talk.', see: 'See my work', cv: 'Download CV',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Rebuilding Colombia’s social welfare lookup to remove login walls, fix 2.2:1 contrast, and protect citizens from lookalike sites.',
    vs_cta: 'Read case study →',
    vs_stamp: 'no login wall!',
    gh_cta: 'View on GitHub ↗',
    sl_desc: 'Real-time heart and respiratory rate monitoring for critically ill newborns.',
    aq_desc: 'Digital twin platform for water conservation, with interactive maps and geospatial analytics.',
    py_desc: 'Point of sale for small Colombian businesses: sales, inventory and electronic invoicing.',
    more_title: 'More experiments',
    more_desc: 'Code, side projects and prototypes on GitHub',
  },
  es: {
    hi: '¡Hola!', name: 'Soy Farid',
    sub: 'Soy <strong>diseñador UI/UX y desarrollador</strong>, estudiante de Ingeniería de Sistemas y Computación en la Universidad Nacional de Colombia. Convierto problemas complejos, desde el monitoreo de recién nacidos hasta la conservación del agua, en <strong>interfaces claras y fáciles de usar</strong>, y las construyo yo mismo. <strong>2.º lugar mundial</strong> en el Professionals Championship 2024 y <strong>1.er lugar en el Hackathon Innova-TIC</strong>.',
    work: 'Trabajo seleccionado', wins: 'Logros', talk: '¿Tienes una idea? Hablemos.', see: 'Ver mi trabajo', cv: 'Descargar CV',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Rediseño del portal del DNP para consultar el RUI sin iniciar sesión, corregir el contraste 2,2:1 y evitar sitios falsos.',
    vs_cta: 'Ver caso de estudio →',
    vs_stamp: '¡sin login!',
    gh_cta: 'Ver en GitHub ↗',
    sl_desc: 'Monitoreo en tiempo real de frecuencia cardíaca y respiratoria para recién nacidos críticos.',
    aq_desc: 'Gemelo digital para la conservación del agua, con mapas interactivos y analítica geoespacial.',
    py_desc: 'Punto de venta para pequeños negocios colombianos: ventas, inventario y facturación electrónica.',
    more_title: 'Más experimentos',
    more_desc: 'Código, proyectos paralelos y prototipos en GitHub',
  },
  it: {
    hi: 'Ciao!', name: 'Sono Farid',
    sub: 'Sono un <strong>UI/UX designer e sviluppatore</strong> e studio Ingegneria dei Sistemi e Informatica all’Universidad Nacional de Colombia. Trasformo problemi complessi, dal monitoraggio dei neonati alla tutela dell’acqua, in <strong>interfacce chiare e facili da usare</strong>, e le sviluppo io stesso. <strong>2° posto mondiale</strong> al Professionals Championship 2024 e <strong>1° posto all’Hackathon Innova-TIC</strong>.',
    work: 'Lavori selezionati', wins: 'Traguardi', talk: 'Hai un’idea? Parliamone.', see: 'Guarda i miei lavori', cv: 'Scarica il CV',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Ripensare il portale del welfare colombiano per eliminare il login obbligatorio, correggere il contrasto 2,2:1 ed evitare siti falsi.',
    vs_cta: 'Leggi il caso studio →',
    vs_stamp: 'zero login!',
    gh_cta: 'Vedi su GitHub ↗',
    sl_desc: 'Monitoraggio in tempo reale di frequenza cardiaca e respiratoria per neonati critici.',
    aq_desc: 'Gemello digitale per la tutela dell’acqua, con mappe interattive e analisi geospaziale.',
    py_desc: 'Punto vendita per piccole attività colombiane: vendite, inventario e fatturazione elettronica.',
    more_title: 'Altri esperimenti',
    more_desc: 'Codice, progetti paralleli e prototipi su GitHub',
  },
  fr: {
    hi: 'Bonjour !', name: 'Je suis Farid',
    sub: 'Je suis <strong>designer UI/UX et développeur</strong>, étudiant en ingénierie des systèmes et informatique à l’Universidad Nacional de Colombia. Je transforme des problèmes complexes, du suivi des nouveau-nés à la préservation de l’eau, en <strong>interfaces claires et faciles à utiliser</strong>, que je développe moi-même. <strong>2e place mondiale</strong> au Professionals Championship 2024 et <strong>1re place au Hackathon Innova-TIC</strong>.',
    work: 'Projets choisis', wins: 'Distinctions', talk: 'Une idée ? Parlons-en.', see: 'Voir mes projets', cv: 'Télécharger le CV',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Refonte du portail social colombien : consultation sans connexion, contraste corrigé (2,2:1 → 14,8:1) et protection contre les faux sites.',
    vs_cta: 'Lire l’étude de cas →',
    vs_stamp: 'sans login !',
    gh_cta: 'Voir sur GitHub ↗',
    sl_desc: 'Suivi en temps réel des fréquences cardiaque et respiratoire pour nouveau-nés critiques.',
    aq_desc: 'Jumeau numérique pour la préservation de l’eau, avec cartes interactives et analyse géospatiale.',
    py_desc: 'Point de vente pour petits commerces colombiens : ventes, stock et facturation électronique.',
    more_title: 'Autres expériences',
    more_desc: 'Code, projets annexes et prototypes sur GitHub',
  },
  tr: {
    hi: 'Merhaba!', name: 'Ben Farid',
    sub: 'Universidad Nacional de Colombia’da Sistem ve Bilgisayar Mühendisliği okuyan bir <strong>UI/UX tasarımcısı ve geliştiricisiyim</strong>. Yenidoğan sağlık takibinden su korumaya kadar karmaşık problemleri <strong>net ve kullanışlı arayüzlere</strong> dönüştürüyor, onları kendim geliştiriyorum. 2024 Professionals Championship’te <strong>dünya ikincisi</strong> ve <strong>Innova-TIC Hackathon’da 1.lik</strong>.',
    work: 'Seçilmiş işler', wins: 'Başarılar', talk: 'Bir fikrin mi var? Konuşalım.', see: 'İşlerimi gör', cv: 'CV’yi indir',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Kolombiya sosyal yardım portalında giriş duvarını kaldırmak, 2,2:1 kontrastı düzeltmek ve sahte sitelerden korumak için yeniden tasarım.',
    vs_cta: 'Vaka analizini oku →',
    vs_stamp: 'giriş yok!',
    gh_cta: 'GitHub’da gör ↗',
    sl_desc: 'Kritik durumdaki yenidoğanlar için gerçek zamanlı kalp ve solunum hızı takibi.',
    aq_desc: 'Etkileşimli haritalar ve coğrafi analizlerle su koruma için dijital ikiz platformu.',
    py_desc: 'Küçük Kolombiyalı işletmeler için satış noktası: satış, stok ve elektronik faturalama.',
    more_title: 'Diğer deneyler',
    more_desc: 'GitHub’daki kodlar, yan projeler ve prototipler',
  },
};

const caseStudyApi = initCaseStudy(lenis);

const langButtons = document.querySelectorAll('.lang-switch button');
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const dict = I18N[btn.dataset.lang];
    if (!dict) return;
    langButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = dict[el.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = dict[el.dataset.i18nHtml];
    });
    document.documentElement.lang = btn.dataset.lang;
    caseStudyApi.syncSiteLang(btn.dataset.lang);
  });
});
