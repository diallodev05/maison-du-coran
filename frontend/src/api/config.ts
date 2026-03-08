/**
 * Quran API config — Quran.com / Quran Foundation API v4.
 * Audio: verses.quran.com (official CDN for verse & word-by-word audio).
 */

export const QURAN_API_BASE = "https://api.quran.com/api/v4";
export const QURAN_AUDIO_BASE = "https://verses.quran.com";

/** Translation resource IDs (api.quran.com): 20 = Sahih International, 131 = French Hamidullah, etc. */
export const TRANSLATION_IDS = {
  en: 20, // Sahih International
  fr: 131, // French Hamidullah
  ar: 149, // Arabic tafsir
} as const;

/** Translation options for ReadScreen — Wolof, French, English. */
export const READ_TRANSLATION_OPTIONS = [
  { id: "wo", label: "Wolof", labelShort: "WO" },
  { id: "fr-hamidullah", label: "FR Hamidullah", labelShort: "FR-H" },
  { id: "fr-montada", label: "FR Montada", labelShort: "FR-M" },
  { id: "en-sahih", label: "English", labelShort: "EN" },
] as const;

/** Map our translation ids (from TRANSLATIONS data) to API resource ids for verses. Fallback: 131 (French). */
export const TRANSLATION_ID_TO_API: Record<string, number> = {
  wo: 131, // Wolof: use French as fallback until Wolof source available
  "en-sahih": 20,
  "en-muhsin-hilali": 19,
  "en-pickthall": 21,
  "en-yusuf-ali": 22,
  "en-transliteration": 57,
  "fr-hamidullah": 131,
  "fr-montada": 136, // Islamic Foundation / Montada
  "ar-tafsir-ibn-kathir": 169,
  "ar-tafsir-al-muyassar": 168,
  "ar-tafsir-jalalayn": 149,
  "de-abu-rida": 27,
  "de-bubenheim-elyas": 28,
  "de-khoury": 29,
  "de-zaidan": 30,
  "es-asad": 42,
  "es-cortes": 43,
};

export function getTranslationApiId(translationId: string): number {
  return TRANSLATION_ID_TO_API[translationId] ?? TRANSLATION_IDS.fr;
}

export function getTranslationLabel(id: string): string {
  return READ_TRANSLATION_OPTIONS.find((o) => o.id === id)?.label ?? "Traduction";
}
