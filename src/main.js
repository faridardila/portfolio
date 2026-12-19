import './style.css'
import './case-study.css'
import 'lenis/dist/lenis.css'
import Lenis from 'lenis'
import cvPdf from './assets/cv2.pdf'
import { initCaseStudy } from './case-study.js'
import { initWinsModal } from './wins-modal.js'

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
    nav_work: 'Work', nav_exp: 'Experience', nav_wins: 'Wins', nav_contact: 'Contact',
    exp_title: 'Experience',
    exp1_date: 'Nov 2026 — Present', exp1_loc: 'Bogotá — On-site',
    exp1_role: 'Full Stack Developer', exp1_org: 'Unidad de Informática FCE — UIFCE',
    exp1_b1: 'Build web application features based on requirements agreed with end-user departments, including pre-delivery testing.',
    exp1_b2: 'Follow team best practices for version control and technical documentation.',
    exp2_date: 'Aug 2025 — Jul 2026', exp2_loc: 'Bogotá, Colombia',
    exp2_role: 'Frontend Developer', exp2_org: 'Cewas Latinoamérica',
    exp2_b1: 'Co-designed and built one of the 3 winning solutions at the Innova-TIC Water & Sanitation Hackathon, then scaled it into the Agua Avanza Digital initiative with EAAB.',
    exp2_b2: 'Conducted on-site field research with local communities, iteratively testing and refining workflows based on real feedback.',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Rebuilding Colombia’s social welfare lookup to remove login walls, fix accessibility, and protect citizens from lookalike sites.',
    vs_cta: 'Read case study',
    gh_cta: 'View on GitHub',
    win_more: 'See details',
    win1_sub: 'Worldwide, Business Process Automation',
    win2_sub: 'Finalists out of 5,000+ students',
    win3_sub: 'Water & Sanitation, Bogotá',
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
    nav_work: 'Proyectos', nav_exp: 'Experiencia', nav_wins: 'Logros', nav_contact: 'Contacto',
    exp_title: 'Experiencia',
    exp1_date: 'Nov 2026 — Actualidad', exp1_loc: 'Bogotá — Presencial',
    exp1_role: 'Full Stack Developer', exp1_org: 'Unidad de Informática FCE — UIFCE',
    exp1_b1: 'Desarrollo de funcionalidades web a partir de requerimientos acordados con las áreas usuarias, incluyendo pruebas previas a la entrega.',
    exp1_b2: 'Aplicación de buenas prácticas del equipo en control de versiones y documentación técnica.',
    exp2_date: 'Ago 2025 — Jul 2026', exp2_loc: 'Bogotá, Colombia',
    exp2_role: 'Frontend Developer', exp2_org: 'Cewas Latinoamérica',
    exp2_b1: 'Codiseñé y desarrollé una de las 3 soluciones ganadoras del Hackathon Innova-TIC de Agua y Saneamiento, escalándola luego a Agua Avanza Digital junto a la EAAB.',
    exp2_b2: 'Investigación de campo en territorio con comunidades locales para validar y refinar los flujos de la aplicación con retroalimentación real.',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Rediseño del portal del DNP para consultar el RUI sin iniciar sesión, mejorar la accesibilidad y evitar sitios falsos.',
    vs_cta: 'Ver caso de estudio',
    gh_cta: 'Ver en GitHub',
    win_more: 'Ver detalles',
    win1_sub: 'Mundial, automatización de procesos',
    win2_sub: 'Finalistas entre más de 5.000 estudiantes',
    win3_sub: 'Agua y saneamiento, Bogotá',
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
    nav_work: 'Lavori', nav_exp: 'Esperienza', nav_wins: 'Traguardi', nav_contact: 'Contatti',
    exp_title: 'Esperienza',
    exp1_date: 'Nov 2026 — Presente', exp1_loc: 'Bogotá — In sede',
    exp1_role: 'Full Stack Developer', exp1_org: 'Unidad de Informática FCE — UIFCE',
    exp1_b1: 'Sviluppo di funzionalità web basate sui requisiti concordati con i dipartimenti utenti, inclusi i test pre-consegna.',
    exp1_b2: 'Adozione delle best practice del team per il controllo versione e la documentazione tecnica.',
    exp2_date: 'Ago 2025 — Lug 2026', exp2_loc: 'Bogotá, Colombia',
    exp2_role: 'Frontend Developer', exp2_org: 'Cewas Latinoamérica',
    exp2_b1: 'Ho co-progettato e sviluppato una delle 3 soluzioni vincitrici dell’Hackathon Innova-TIC Acqua e Servizi Igienici, poi scalata in Agua Avanza Digital con EAAB.',
    exp2_b2: 'Ricerca sul campo con le comunità locali per validare e affinare i flussi dell’app sulla base di feedback reali.',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Ripensare il portale del welfare colombiano per eliminare il login obbligatorio, migliorare l’accessibilità ed evitare siti falsi.',
    vs_cta: 'Leggi il caso studio',
    gh_cta: 'Vedi su GitHub',
    win_more: 'Vedi dettagli',
    win1_sub: 'Mondiale, automazione dei processi',
    win2_sub: 'Finalisti su oltre 5.000 studenti',
    win3_sub: 'Acqua e servizi igienici, Bogotá',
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
    nav_work: 'Projets', nav_exp: 'Expérience', nav_wins: 'Distinctions', nav_contact: 'Contact',
    exp_title: 'Expérience',
    exp1_date: 'Nov. 2026 — Présent', exp1_loc: 'Bogotá — Sur site',
    exp1_role: 'Full Stack Developer', exp1_org: 'Unidad de Informática FCE — UIFCE',
    exp1_b1: 'Développement de fonctionnalités web selon les besoins définis avec les services utilisateurs, incluant les tests avant livraison.',
    exp1_b2: 'Respect des bonnes pratiques de l’équipe en gestion de versions et documentation technique.',
    exp2_date: 'Août 2025 — Juil. 2026', exp2_loc: 'Bogotá, Colombie',
    exp2_role: 'Frontend Developer', exp2_org: 'Cewas Latinoamérica',
    exp2_b1: 'Co-conception et développement d’une des 3 solutions lauréates du Hackathon Innova-TIC Eau & Assainissement, puis déploiement vers Agua Avanza Digital avec l’EAAB.',
    exp2_b2: 'Enquêtes de terrain auprès des communautés locales pour valider et améliorer les parcours applicatifs à partir des retours réels.',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Refonte du portail social colombien : consultation sans connexion, meilleure accessibilité et protection contre les faux sites.',
    vs_cta: 'Lire l’étude de cas',
    gh_cta: 'Voir sur GitHub',
    win_more: 'Voir les détails',
    win1_sub: 'Mondial, automatisation des processus',
    win2_sub: 'Finalistes parmi plus de 5 000 étudiants',
    win3_sub: 'Eau et assainissement, Bogotá',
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
    nav_work: 'İşler', nav_exp: 'Deneyim', nav_wins: 'Başarılar', nav_contact: 'İletişim',
    exp_title: 'Deneyim',
    exp1_date: 'Kas 2026 — Günümüz', exp1_loc: 'Bogotá — Ofisten',
    exp1_role: 'Full Stack Developer', exp1_org: 'Unidad de Informática FCE — UIFCE',
    exp1_b1: 'Son kullanıcı birimleriyle kararlaştırılan gereksinimlere göre web uygulaması özellikleri geliştirme ve teslim öncesi testler yapma.',
    exp1_b2: 'Sürüm kontrolü ve teknik dokümantasyonda ekip içi en iyi uygulamaları takip etme.',
    exp2_date: 'Ağu 2025 — Tem 2026', exp2_loc: 'Bogotá, Kolombiya',
    exp2_role: 'Frontend Developer', exp2_org: 'Cewas Latinoamérica',
    exp2_b1: 'Innova-TIC Su ve Sanitasyon Hackathonu’nun 3 kazanan çözümünden birini birlikte tasarlayıp geliştirdim ve EAAB ile Agua Avanza Digital girişimine ölçekledim.',
    exp2_b2: 'Yerel topluluklarla saha araştırması yaparak gerçek geri bildirimlerle uygulama akışlarını yinelemeli olarak iyileştirdim.',
    vs_title: 'Ventanilla Social (DNP)',
    vs_desc: 'Kolombiya sosyal yardım portalında giriş duvarını kaldırmak, erişilebilirliği iyileştirmek ve sahte sitelerden korumak için yeniden tasarım.',
    vs_cta: 'Vaka analizini oku',
    gh_cta: 'GitHub’da gör',
    win_more: 'Detayları gör',
    win1_sub: 'Dünya çapında, İş Süreçleri Otomasyonu',
    win2_sub: '5.000+ öğrenci arasından finalist',
    win3_sub: 'Su ve sanitasyon, Bogotá',
    sl_desc: 'Kritik durumdaki yenidoğanlar için gerçek zamanlı kalp ve solunum hızı takibi.',
    aq_desc: 'Etkileşimli haritalar ve coğrafi analizlerle su koruma için dijital ikiz platformu.',
    py_desc: 'Küçük Kolombiyalı işletmeler için satış noktası: satış, stok ve elektronik faturalama.',
    more_title: 'Diğer deneyler',
    more_desc: 'GitHub’daki kodlar, yan projeler ve prototipler',
  },
};

const caseStudyApi = initCaseStudy(lenis);
const winsModalApi = initWinsModal(lenis);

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
    winsModalApi.syncSiteLang(btn.dataset.lang);
  });
});
