/**
 * Arabic font mapping — House of Quran + Tanzil (tanzil.net).
 * Me Quran: place me_quranR3HOQ.ttf in public/fonts/ (or from tanzil.net docs)
 * PDMS Saleem: place pdms_saleem.ttf in public/fonts/
 * KFGQPC Hafs/Naskh: loaded via CDN (same as Tanzil).
 */

import { FONT_OPTIONS } from "../data/playOptions";

const FONT_ID_TO_CLASS: Record<string, string> = {
  me_quran: "font-arabic-me-quran",
  me_quran_simplified: "font-arabic-me-quran-simplified",
  kfgqpc_hafs: "font-arabic-kfgqpc-hafs",
  kfgqpc_naskh: "font-arabic-kfgqpc-naskh",
  pdms_saleem: "font-arabic-pdms-saleem",
  al_qalam: "font-arabic-al-qalam",
  hafs_arabic: "font-arabic-hafs",
  muhammadi: "font-arabic-muhammadi",
  al_mushaf: "font-arabic-mushaf",
  scheherazade: "font-arabic-scheherazade",
  amiri: "font-arabic-amiri",
  default: "font-arabic-default",
  noto_naskh: "font-arabic-noto",
};

export type ArabicFontId = (typeof FONT_OPTIONS)[number]["id"];

export function getArabicFontClass(fontId: string): string {
  return FONT_ID_TO_CLASS[fontId] ?? "font-arabic-kfgqpc-hafs";
}

/** Font-family value for inline style — Tanzil + Urdunigaar */
export function getArabicFontFamily(fontId: string): string {
  const families: Record<string, string> = {
    me_quran: "'me_quranR3HOQ', 'Me Quran', 'Amiri', serif",
    me_quran_simplified: "'me_quranR3HOQ', 'Me Quran', 'Amiri', serif",
    kfgqpc_hafs: "'KFGQPC Uthmanic Script HAFS', 'Amiri', serif",
    kfgqpc_naskh: "'KFGQPC Uthman Taha Naskh', 'Amiri', serif",
    pdms_saleem: "'PDMS Saleem', 'Amiri', serif",
    al_qalam: "'Al Qalam Quran Majeed', 'Amiri', serif",
    hafs_arabic: "'Hafs Arabic', 'Amiri', serif",
    muhammadi: "'Muhammadi Quranic', 'Amiri', serif",
    al_mushaf: "'AL Mushaf', 'Amiri', serif",
    scheherazade: "'Scheherazade New', 'Amiri', serif",
    amiri: "'Amiri', serif",
    default: "'KFGQPC Uthmanic Script HAFS', 'Amiri', 'Noto Naskh Arabic', serif",
    noto_naskh: "'Noto Naskh Arabic', serif",
  };
  return families[fontId] ?? families.kfgqpc_hafs;
}

/** Same list as House of Quran — Me Quran, Me Quran Simplified, PDMS Saleem, Amiri, Par défaut */
export const ARABIC_FONT_OPTIONS = FONT_OPTIONS.map((f) => ({
  id: f.id,
  label: f.label,
}));

const STORAGE_KEY = "maison-coran-arabic-font";

export function getStoredArabicFont(): string {
  if (typeof window === "undefined") return "kfgqpc_hafs";
  return localStorage.getItem(STORAGE_KEY) ?? "kfgqpc_hafs";
}

export function setStoredArabicFont(fontId: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, fontId);
}
