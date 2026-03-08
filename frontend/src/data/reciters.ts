/**
 * Top Quran reciters — only those with verified API support (api.quran.com/resources/recitations).
 * Reciters without API support cause audio failures; we restrict to working recitations.
 */
export interface Reciter {
  id: string;
  name: string;
  nameArabic?: string;
  /** api.quran.com recitation id — required for audio */
  apiRecitationId: number;
}

export const RECITERS: Reciter[] = [
  { id: "abdul-rahman-al-sudais", name: "Abdul Rahman Al-Sudais", nameArabic: "عبد الرحمن السديس", apiRecitationId: 3 },
  { id: "mishary-rashid", name: "Mishary Rashid Alafasy", nameArabic: "مشاري راشد العفاسي", apiRecitationId: 7 },
  { id: "abdul-basit", name: "Abdul Basit Abdul Samad", nameArabic: "عبد الباسط عبد الصمد", apiRecitationId: 1 },
  { id: "mahmoud-khalil-al-hussary", name: "Mahmoud Khalil Al-Hussary", nameArabic: "محمود خليل الحصري", apiRecitationId: 6 },
  { id: "muhammad-siddiq-al-minshawi", name: "Muhammad Siddiq Al-Minshawi", nameArabic: "محمد صديق المنشاوي", apiRecitationId: 9 },
  { id: "saud-al-shuraim", name: "Saud Al-Shuraim", nameArabic: "سعود الشريم", apiRecitationId: 10 },
  { id: "abu-bakr-al-shatri", name: "Abu Bakr Al-Shatri", nameArabic: "أبو بكر الشاطري", apiRecitationId: 4 },
  { id: "hani-ar-rifai", name: "Hani Ar-Rifai", nameArabic: "هاني الرفاعي", apiRecitationId: 5 },
  { id: "mohamed-tablawi", name: "Mohamed Al-Tablawi", nameArabic: "محمد الطبلاوي", apiRecitationId: 11 },
];

export function getReciterById(id: string): Reciter | undefined {
  return RECITERS.find((r) => r.id === id);
}
