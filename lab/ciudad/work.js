// The workshop: design thinking told with one real case, Aquanova. A rack of six tools, one for each step.
import { BLUE, CLAY, DEEP, EARTH, INK, MIST, NAVY, RED, STONE, TEAL, WHITE, YELLOW, poly, rect, roof, surround, wall } from '../rejas/houses.js'

const dot = (c, x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`
export const WORK = {
  name: 'How I work', scene: 'taller', design: 'panels', version: 2, bars: WHITE, glass: INK, y: 288, picture: 'work-walk.webp',
  // Three basic shapes on the sign, a window with bars and a bench.
  art: () => wall(BLUE, 176, NAVY) + rect(WHITE, 84, 208, 172, 52) + dot(RED, 118, 234, 16) + rect(YELLOW, 155, 219, 30, 30, .8) + poly(EARTH, [[222, 217], [240, 250], [204, 250]], .8)
    + surround(WHITE, 288) + rect(CLAY, 78, 548, 184, 15) + rect(CLAY, 96, 560, 14, 40) + rect(CLAY, 230, 560, 14, 40) + roof(84, 180, WHITE),
}

// The canvas of the hackathon: a column for each question, filled with paper notes.
const canvas = () => {
  const notes = [[YELLOW, 3], [MIST, 2], [WHITE, 3], [YELLOW, 4], [MIST, 2]]
  return `<svg viewBox="0 0 270 210" preserveAspectRatio="xMidYMid slice">${rect(CLAY, -4, -4, 278, 218)}${rect(WHITE, 14, 16, 242, 178)}${notes.map(([c, n], i) => {
    const x = 19 + i * 47
    return rect([RED, BLUE, DEEP, TEAL, EARTH][i], x, 22, 44, 14, .4) + Array.from({ length: n }, (_, k) => {
      const y = 42 + k * 37
      return `<g transform="rotate(${(i * 7 + k * 5) % 9 - 4} ${x + 22} ${y + 16})">${rect(c === WHITE ? STONE : c, x + 5, y, 34, 32, .8)}${line(INK, 2, `M${x + 11} ${y + 11}h22M${x + 11} ${y + 19}h${12 + (i + k) % 3 * 4}`)}</g>`
    }).join('')
  }).join('')}</svg>`
}
// What the window shows at each step, and its tool on the rack (60 x 60).
export const STEPS = [
  { photo: 'work-walk', tool: line(INK, 6, 'M37 37L52 52') + dot(INK, 25, 25, 18) + dot(MIST, 25, 25, 12) },
  { photo: 'work-define', tool: dot(RED, 30, 30, 24) + dot(WHITE, 30, 30, 16) + dot(RED, 30, 30, 8) },
  { picture: canvas, tool: rect(YELLOW, 8, 8, 30, 30, .6) + rect(MIST, 23, 23, 30, 30, .6) + line(INK, 3, 'M30 34h16M30 42h10') },
  { photo: 'aquanova', kind: 'aquanova', tool: poly(CLAY, [[12, 40], [40, 12], [49, 21], [21, 49]], .4) + poly(STONE, [[12, 40], [21, 49], [6, 55]], .3) + poly(RED, [[40, 12], [46, 6], [55, 15], [49, 21]], .4) },
  { photo: 'work-test', tool: `<path fill="${TEAL}" d="M5 9h50v34H30L18 55V43H5z"/>` + line(WHITE, 6, 'M19 26l8 8 15-16') },
  { photo: 'work-build', tool: poly(EARTH, [[26, 24], [34, 24], [35, 56], [25, 56]], .4) + poly(INK, [[10, 8], [44, 8], [53, 18], [44, 25], [10, 25]], .4) },
]
export const view = (i, alt) => STEPS[i].picture ? `<div class="lienzo" role="img" aria-label="${alt}">${STEPS[i].picture()}</div>` : `<img src="${STEPS[i].photo}.webp" alt="${alt}" class="${STEPS[i].kind ?? ''}">`
export const rack = (t) => `<div class="tablero" role="group" aria-label="${t.steps}">${t.phases.map(([name], i) => `<button type="button" data-step="${i}" aria-label="${i + 1}. ${name}"><svg viewBox="0 0 60 60" aria-hidden="true">${STEPS[i].tool}</svg><span aria-hidden="true">${name}</span></button>`).join('')}</div>`
export const words = (t, i) => {
  const [name, text] = t.phases[i], next = t.phases[i + 1]
  return `<h3>${i + 1}. ${name}</h3><p>${text}</p><div class="acciones">${next ? `<button class="boton" type="button" data-step="${i + 1}">${t.next}: ${next[0]}</button>` : `<button class="boton" type="button" data-go="aquanova">${t.visit}</button>`}</div>`
}

/* Each step: its name, what happened, and what the picture shows. */
export const WORK_TEXTS = {
  en: { method: 'Design thinking, step by step, in a real project: Aquanova.', steps: 'Steps', next: 'Next', visit: 'Visit Aquanova’s house', phases: [
    ['Empathize', 'We walked the neighborhood with the team from Bogotá’s water company, to understand the problem <b>where it happens</b>.', 'The team walking down an unpaved street with water company jackets'],
    ['Define', 'The challenge of the hackathon, in one question: <b>how can technology help find and keep track of homes in informal settlements?</b>', 'Two members of the team in a meeting; one of them is explaining something'],
    ['Ideate', 'We put the problem, the user, the goal, the solution and its future on <b>a single canvas</b>. Out of it came a digital twin of the neighborhood.', 'A paper canvas with five columns full of notes'],
    ['Prototype', 'I led the <b>interface design</b>: a map where every home has a color. Registered, surveyed, or no information yet.', 'The Aquanova map, with the homes of a neighborhood in blue, green and grey'],
    ['Test', 'We took it to the <b>local communities</b>. I tested the flows and refined them with what people told us.', 'Two team members look at a paper and a tablet with two people from the water company'],
    ['Build', 'We won the hackathon, and I led the <b>frontend</b> that turned the prototype into Aquanova.', 'Three members of the team working around a laptop'],
  ] },
  es: { method: 'Design thinking, paso a paso, en un proyecto real: Aquanova.', steps: 'Pasos', next: 'Sigue', visit: 'Visitar la casa de Aquanova', phases: [
    ['Empatizar', 'Recorrimos el barrio con el equipo del Acueducto de Bogotá para entender el problema <b>donde ocurre</b>.', 'El equipo camina por una calle sin pavimentar con chaquetas del Acueducto'],
    ['Definir', 'El reto de la hackathon, en una pregunta: <b>¿cómo puede la tecnología ayudar a identificar y seguir los predios de asentamientos informales?</b>', 'Dos integrantes del equipo en una reunión; uno de ellos explica algo'],
    ['Idear', 'Pusimos el problema, el usuario, el objetivo, la solución y su futuro en <b>un solo lienzo</b>. De ahí salió un gemelo digital del barrio.', 'Un lienzo de papel con cinco columnas llenas de notas'],
    ['Prototipar', 'Lideré el <b>diseño de la interfaz</b>: un mapa donde cada predio tiene un color. Registrado, censado o sin información.', 'El mapa de Aquanova, con los predios de un barrio en azul, verde y gris'],
    ['Validar', 'Lo llevamos a las <b>comunidades locales</b>. Probé los flujos y los refiné con lo que nos dijeron.', 'Dos integrantes del equipo miran un papel y una tableta con dos personas del Acueducto'],
    ['Construir', 'Ganamos la hackathon, y lideré el <b>frontend</b> que convirtió el prototipo en Aquanova.', 'Tres integrantes del equipo trabajan alrededor de un portátil'],
  ] },
  fr: { method: 'Le design thinking, étape par étape, dans un vrai projet : Aquanova.', steps: 'Étapes', next: 'Ensuite', visit: 'Visiter la maison d’Aquanova', phases: [
    ['Empathie', 'Nous avons parcouru le quartier avec l’équipe de la compagnie des eaux de Bogotá, pour comprendre le problème <b>là où il existe</b>.', 'L’équipe marche dans une rue non goudronnée avec des vestes de la compagnie des eaux'],
    ['Définition', 'Le défi du hackathon, en une question : <b>comment la technologie peut-elle aider à repérer et suivre les logements des quartiers informels ?</b>', 'Deux membres de l’équipe en réunion ; l’un d’eux explique quelque chose'],
    ['Idées', 'Nous avons réuni le problème, l’utilisateur, l’objectif, la solution et son avenir sur <b>un seul canevas</b>. Il en est sorti un jumeau numérique du quartier.', 'Un canevas en papier avec cinq colonnes pleines de notes'],
    ['Prototype', 'J’ai dirigé le <b>design de l’interface</b> : une carte où chaque logement a une couleur. Enregistré, recensé ou sans information.', 'La carte d’Aquanova, avec les logements d’un quartier en bleu, vert et gris'],
    ['Test', 'Nous l’avons présenté aux <b>communautés locales</b>. J’ai testé les parcours et je les ai améliorés grâce à leurs retours.', 'Deux membres de l’équipe regardent un papier et une tablette avec deux personnes de la compagnie des eaux'],
    ['Réalisation', 'Nous avons gagné le hackathon, et j’ai dirigé le <b>frontend</b> qui a transformé le prototype en Aquanova.', 'Trois membres de l’équipe travaillent autour d’un ordinateur portable'],
  ] },
  it: { method: 'Il design thinking, passo dopo passo, in un progetto reale: Aquanova.', steps: 'Passi', next: 'Poi', visit: 'Visita la casa di Aquanova', phases: [
    ['Empatia', 'Abbiamo percorso il quartiere con il team dell’azienda idrica di Bogotá, per capire il problema <b>dove succede</b>.', 'Il team cammina in una strada non asfaltata con le giacche dell’azienda idrica'],
    ['Definizione', 'La sfida dell’hackathon, in una domanda: <b>come può la tecnologia aiutare a individuare e seguire le case degli insediamenti informali?</b>', 'Due membri del team in riunione; uno di loro spiega qualcosa'],
    ['Idee', 'Abbiamo messo il problema, l’utente, l’obiettivo, la soluzione e il suo futuro su <b>un’unica tela</b>. Ne è uscito un gemello digitale del quartiere.', 'Una tela di carta con cinque colonne piene di note'],
    ['Prototipo', 'Ho guidato il <b>design dell’interfaccia</b>: una mappa dove ogni casa ha un colore. Registrata, censita o senza informazioni.', 'La mappa di Aquanova, con le case di un quartiere in blu, verde e grigio'],
    ['Test', 'L’abbiamo portato alle <b>comunità locali</b>. Ho testato i flussi e li ho affinati con quello che ci hanno detto.', 'Due membri del team guardano un foglio e un tablet con due persone dell’azienda idrica'],
    ['Sviluppo', 'Abbiamo vinto l’hackathon, e ho guidato il <b>frontend</b> che ha trasformato il prototipo in Aquanova.', 'Tre membri del team lavorano intorno a un portatile'],
  ] },
  tr: { method: 'Gerçek bir projede adım adım design thinking: Aquanova.', steps: 'Adımlar', next: 'Sırada', visit: 'Aquanova’nın evine git', phases: [
    ['Empati', 'Sorunu <b>yaşandığı yerde</b> anlamak için Bogotá su şirketinin ekibiyle mahalleyi gezdik.', 'Ekip, su şirketinin ceketleriyle asfaltsız bir sokakta yürüyor'],
    ['Tanımlama', 'Hackathonun sorusu: <b>teknoloji, gayriresmî yerleşimlerdeki evleri belirlemeye ve takip etmeye nasıl yardım edebilir?</b>', 'Toplantıda iki ekip üyesi; biri bir şey anlatıyor'],
    ['Fikir', 'Sorunu, kullanıcıyı, hedefi, çözümü ve geleceğini <b>tek bir tuvalde</b> topladık. Ortaya mahallenin dijital ikizi çıktı.', 'Notlarla dolu beş sütunlu kâğıt bir tuval'],
    ['Prototip', '<b>Arayüz tasarımını</b> ben yönettim: her evin bir renginin olduğu bir harita. Kayıtlı, sayılmış ya da bilgi yok.', 'Mavi, yeşil ve gri evleriyle Aquanova haritası'],
    ['Test', 'Çözümü <b>yerel topluluklara</b> götürdük. Akışları test ettim ve söyledikleriyle iyileştirdim.', 'İki ekip üyesi, su şirketinden iki kişiyle bir kâğıda ve tablete bakıyor'],
    ['Geliştirme', 'Hackathonu kazandık; prototipi Aquanova’ya dönüştüren <b>frontend</b> geliştirmesini ben yönettim.', 'Üç ekip üyesi bir dizüstü bilgisayarın etrafında çalışıyor'],
  ] },
}
