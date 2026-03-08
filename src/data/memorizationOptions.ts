/**
 * Memorization (Hifz) options — from House of Quran Memorization Tool.
 * Source: https://www.houseofquran.com/quransys/qsys.html
 */

/** Modes: Memorize (with Test) | Test | Review */
export const MEMORIZATION_MODES = [
  { id: 'memorize', label: 'Mémoriser', description: 'Écoute et répète pour mémoriser' },
  { id: 'test', label: 'Test', description: 'Simule un professeur : récite puis vérification' },
  { id: 'review', label: 'Réviser', description: 'Révision de ce qui est déjà mémorisé' },
] as const;

/** Stage repetitions — HoQ: 1 2 3 ... 22 35 55 85 100 Loop */
export const STAGE_REPETITION_COUNTS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  35, 55, 85, 100,
] as const;

/** Group verses: 1, 2, 3 ... 10 verses together — HoQ "Group 1 2 3 4 5 6 7 8 9 10 Verse(s) together" */
export const GROUP_VERSE_COUNTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

/** Hide text after N repeats — HoQ "Hide text after: Off, 1 Repeat, 2 Repeats, ... 15 Repeats, Loop" */
export const HIDE_TEXT_AFTER_OPTIONS = [
  { id: 'off', label: 'Désactivé', value: 0 },
  { id: '1', label: '1 répétition', value: 1 },
  { id: '2', label: '2 répétitions', value: 2 },
  { id: '3', label: '3 répétitions', value: 3 },
  { id: '5', label: '5 répétitions', value: 5 },
  { id: '7', label: '7 répétitions', value: 7 },
  { id: '10', label: '10 répétitions', value: 10 },
  { id: '15', label: '15 répétitions', value: 15 },
  { id: 'loop', label: 'Boucle', value: -1 },
] as const;

/** Pause between verses (for memorization stages) — HoQ */
export const MEMORIZATION_PAUSE_OPTIONS = [
  { id: '0', label: '0 s', value: 0 },
  { id: '0.5', label: '0.5 s', value: 0.5 },
  { id: '1', label: '1 s', value: 1 },
  { id: '2', label: '2 s', value: 2 },
  { id: '3', label: '3 s', value: 3 },
  { id: '5', label: '5 s', value: 5 },
  { id: '10', label: '10 s', value: 10 },
] as const;
