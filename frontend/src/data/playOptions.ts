/**
 * Play, repeat, pause and display options — from House of Quran.
 * Source: https://www.houseofquran.com/qsys/quranteacher1.html & quransys/qsys.html
 */

/** Play mode: Word only | Verse only | Word and verse */
export const PLAY_MODES = [
  { id: 'word', label: 'Mot seulement', description: 'Chaque mot récité séparément' },
  { id: 'verse', label: 'Verset seulement', description: 'Verset entier récité' },
  { id: 'word-and-verse', label: 'Mot puis verset', description: 'Mots séparés puis verset complet' },
] as const;

/** Repeat count options (Word / Verse / Selection) — HoQ: 1 2 3 4 ... 22 40 70 100 Loop */
export const REPEAT_COUNTS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  35, 55, 85, 100,
] as const;

export const REPEAT_LOOP = 'loop' as const;

/** Pause between verses (seconds) — HoQ: Continuous, Duration of verse + 0, +0.2, ... +60, -0.1 ... -2.9, or fixed seconds */
export const PAUSE_OPTIONS = [
  { id: 'continuous', label: 'Continue', value: 0 },
  { id: 'verse-duration', label: 'Durée du verset', value: -1 },
  { id: '0.2', label: '+0.2 s', value: 0.2 },
  { id: '0.5', label: '+0.5 s', value: 0.5 },
  { id: '1', label: '+1 s', value: 1 },
  { id: '2', label: '+2 s', value: 2 },
  { id: '3', label: '+3 s', value: 3 },
  { id: '5', label: '+5 s', value: 5 },
  { id: '10', label: '+10 s', value: 10 },
  { id: '30', label: '+30 s', value: 30 },
  { id: '60', label: '+60 s', value: 60 },
] as const;

/** Practice / Learn to read levels — HoQ */
export const PRACTICE_LEVELS = [
  { id: 'normal', label: 'Lecture normale' },
  { id: 'intermediate-5', label: 'Intermédiaire 5' },
  { id: 'intermediate-4', label: 'Intermédiaire 4' },
  { id: 'intermediate-3', label: 'Intermédiaire 3' },
  { id: 'intermediate-2', label: 'Intermédiaire 2' },
  { id: 'intermediate-1', label: 'Intermédiaire 1' },
  { id: 'beginner-4', label: 'Débutant 4' },
  { id: 'beginner-3', label: 'Débutant 3' },
  { id: 'beginner-2', label: 'Débutant 2' },
  { id: 'beginner-1', label: 'Débutant 1' },
  { id: 'still-3', label: 'En apprentissage 3' },
  { id: 'still-2', label: 'En apprentissage 2' },
  { id: 'still-1', label: 'En apprentissage 1' },
] as const;

/** Text align — HoQ: center, right, justify */
export const ALIGN_OPTIONS = [
  { id: 'center', label: 'Centré' },
  { id: 'right', label: 'Droite' },
  { id: 'justify', label: 'Justifié' },
] as const;

/** Arabic font options — HoQ + Tanzil + Urdunigaar top Quranic fonts
 *  https://urdunigaar.com/download-quranic-font-quran-standard-font-islamic-fonts/ */
export const FONT_OPTIONS = [
  /* CDN fonts — work out of the box */
  { id: 'kfgqpc_hafs', label: 'KFGQPC Hafs (Roi Fahd)' },
  { id: 'kfgqpc_naskh', label: 'KFGQPC Naskh (Roi Fahd)' },
  /* Urdunigaar — top Quranic fonts (download TTF to public/fonts/) */
  { id: 'al_qalam', label: 'Al Qalam Quran Majeed' },
  { id: 'hafs_arabic', label: 'Hafs Arabic & Quran' },
  { id: 'pdms_saleem', label: 'PDMS Saleem' },
  { id: 'muhammadi', label: 'Muhammadi Quranic' },
  { id: 'al_mushaf', label: 'AL Mushaf' },
  /* Tanzil / House of Quran */
  { id: 'me_quran', label: 'Me Quran' },
  { id: 'me_quran_simplified', label: 'Me Quran Simplified' },
  /* Google Fonts */
  { id: 'scheherazade', label: 'Scheherazade' },
  { id: 'amiri', label: 'Amiri' },
  { id: 'default', label: 'Par défaut' },
] as const;

/** Verses per page — HoQ */
export const VERSES_PER_PAGE_OPTIONS = [1, 2, 3, 5, 7, 10, 15, 20] as const;
