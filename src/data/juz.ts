/**
 * Quran: 30 Juz (Ajza') — used for browsing and progress like House of Quran.
 */
import { getSurahsInJuz } from './surahs';

export interface JuzInfo {
  number: number;
  label: string;
  labelArabic: string;
  surahNumbers: number[];
}

const JUZ_LABELS_AR: Record<number, string> = {
  1: 'الجزء ١',
  2: 'الجزء ٢',
  3: 'الجزء ٣',
  4: 'الجزء ٤',
  5: 'الجزء ٥',
  6: 'الجزء ٦',
  7: 'الجزء ٧',
  8: 'الجزء ٨',
  9: 'الجزء ٩',
  10: 'الجزء ١٠',
  11: 'الجزء ١١',
  12: 'الجزء ١٢',
  13: 'الجزء ١٣',
  14: 'الجزء ١٤',
  15: 'الجزء ١٥',
  16: 'الجزء ١٦',
  17: 'الجزء ١٧',
  18: 'الجزء ١٨',
  19: 'الجزء ١٩',
  20: 'الجزء ٢٠',
  21: 'الجزء ٢١',
  22: 'الجزء ٢٢',
  23: 'الجزء ٢٣',
  24: 'الجزء ٢٤',
  25: 'الجزء ٢٥',
  26: 'الجزء ٢٦',
  27: 'الجزء ٢٧',
  28: 'الجزء ٢٨',
  29: 'الجزء ٢٩',
  30: 'الجزء ٣٠ (عم)',
};

export function getJuzList(): JuzInfo[] {
  return Array.from({ length: 30 }, (_, i) => {
    const num = i + 1;
    const surahs = getSurahsInJuz(num);
    return {
      number: num,
      label: `Juz ${num}`,
      labelArabic: JUZ_LABELS_AR[num] ?? `الجزء ${num}`,
      surahNumbers: surahs.map((s) => s.number),
    };
  });
}

export const JUZ_LIST = getJuzList();
