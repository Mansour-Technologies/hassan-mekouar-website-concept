/**
 * Central configuration. Every fact below comes from his public YouTube presence (accessed 27 Nov 2026):
 * - channel « Mekouar Maths » (@Mekouarmaths): About text, banner, video 5KxpXeZQ6rA;
 * - four 2020 lessons published by Groupe Scolaire Les Cracks (@gs.lescracks5192), titled « Pr: Mekouar Hassan ».
 * Nothing here is invented: no prices, no city, no phone, no testimonials.
 */

export const notice = {
  text: 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.',
};

export const identity = {
  name: 'Hassan Mekouar',
  first: 'Hassan',
  last: 'Mekouar',
  title: 'Professeur Hassan Mekouar', // exact line on his YouTube banner
  brand: 'Mekouar Maths',
  subject: 'Mathématiques',
  levels: ['2 BAC', '1 BAC SM'],
  motto: 'Comprendre, s’entraîner, réussir.', // channel description signature
};

export const links = {
  youtube: 'https://www.youtube.com/@Mekouarmaths',
  subscribe: 'https://www.youtube.com/@Mekouarmaths?sub_confirmation=1',
  latest: 'https://www.youtube.com/watch?v=5KxpXeZQ6rA',
  /** To be filled ONLY with the teacher's approval. When null, the button is not rendered. */
  whatsapp: null as string | null,
  instagram: null as string | null,
  email: null as string | null,
};

export const channels = {
  own: 'Mekouar Maths',
  school: 'GS. LESCRACKS',
};

// maxresdefault is served as YouTube's own WebP (about half the bytes); the small auto-frames stay JPEG.
const yt = (id: string, frame = 'maxresdefault') =>
  frame === 'maxresdefault' ? `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp` : `https://i.ytimg.com/vi/${id}/${frame}.jpg`;

export interface Video {
  id: string;
  title: string; // official YouTube title
  topic: string; // what is on the board (observed)
  date: string; // ISO publish date
  dateLabel: string;
  duration: string;
  channel: string;
  level: string;
  img: string;
  position?: string;
}

/** His own channel — the newest lesson. */
export const latest: Video = {
  id: '5KxpXeZQ6rA',
  title: '2 BAC : Limites et continuité — Partie 1 | Prépare ton 1er contrôle !',
  topic: 'Limites et continuité — Partie 1',
  date: '2026-10-10',
  dateLabel: '10 octobre 2026',
  duration: '8 min 41',
  channel: channels.own,
  level: '2 BAC',
  img: yt('5KxpXeZQ6rA'),
};

/** 2020 lessons filmed for Groupe Scolaire Les Cracks (school channel). */
export const archive: Video[] = [
  { id: '0w7WeQKGW5Y', title: 'Cours - Applications/Exercices -MATHS 2A Bac option SVT présenté par Pr: Mekouar Hassan - Partie 1', topic: 'Intégrales — intégration par parties', date: '2020-03-19', dateLabel: '19 mars 2020', duration: '0 min 37', channel: channels.school, level: '2e Bac SVT', img: yt('0w7WeQKGW5Y'), position: '20% 40%' },
  { id: 'CxW6YSooijs', title: 'Cours - Applications/Exercices -MATHS 2A Bac option SVT présenté par Pr: Mekouar Hassan - Partie 2', topic: 'Intégrales — intégration par parties (suite)', date: '2020-03-19', dateLabel: '19 mars 2020', duration: '2 min 58', channel: channels.school, level: '2e Bac SVT', img: yt('CxW6YSooijs', 'hq2'), position: '30% 50%' },
  { id: 'P5v2loUyHUM', title: 'Cours - Applications/Exercices -MATHS 2A Bac option SVT présenté par Pr: Mekouar Hassan - Partie 1-2', topic: 'Nombres complexes — Exercice 6', date: '2020-03-28', dateLabel: '28 mars 2020', duration: '5 min 54', channel: channels.school, level: '2e Bac SVT', img: yt('P5v2loUyHUM', 'hq3'), position: '45% 50%' },
  { id: 'I8Z7RKH6Z7s', title: 'Cours - Applications/Exercices -MATHS 2A Bac option SVT présenté par Pr: Mekouar Hassan - Partie 2-2', topic: 'Nombres complexes — Exercice 6 (suite)', date: '2020-03-28', dateLabel: '28 mars 2020', duration: '4 min 14', channel: channels.school, level: '2e Bac SVT', img: yt('I8Z7RKH6Z7s'), position: '40% 50%' },
];

/** Placement of official posters — a different image in every section. */
export const posters = {
  hero: { id: latest.id, title: latest.title, img: yt(latest.id, 'maxresdefault'), channel: channels.own },
  professeur: { id: 'P5v2loUyHUM', title: archive[2].title, img: yt('P5v2loUyHUM', 'maxresdefault'), channel: channels.school },
  methode: { id: latest.id, title: latest.title, img: yt(latest.id, 'hq1'), channel: channels.own },
  programme: { id: 'CxW6YSooijs', title: archive[1].title, img: yt('CxW6YSooijs', 'maxresdefault'), channel: channels.school },
  latestRow: { id: latest.id, title: latest.title, img: yt(latest.id, 'hq2'), channel: channels.own },
};

/** His own words — each with its source. */
export const voice = {
  motto: { text: 'Comprendre, s’entraîner, réussir.', source: 'Description de la chaîne Mekouar Maths' },
  method: { text: 'Suis les explications, prends des notes et refais les exemples pour vérifier que tu as bien compris.', source: 'Description de « Limites et continuité — Partie 1 », 10 oct. 2026' },
  questions: { text: 'Pose tes questions en commentaire et indique les passages que tu souhaites revoir.', source: 'Même vidéo' },
  pitch: { text: 'Tu es en 2 BAC et tu prépares ton premier contrôle de maths ?', source: 'Même vidéo' },
  channel: { text: 'Des cours expliqués pas à pas, des exercices corrigés et des révisions pour préparer l’examen national.', source: 'Description de la chaîne' },
};

export const nav = [
  { id: 'professeur', label: 'Le professeur' },
  { id: 'methode', label: 'Au tableau' },
  { id: 'programme', label: 'Programme' },
  { id: 'videos', label: 'Vidéos' },
  { id: 'etudier', label: 'Étudier avec lui' },
  { id: 'contact', label: 'Contact' },
];

export const theme = {
  board: '#F3F2EC',
  ink: '#12151F',
};
