/**
 * Reciters — House of Quran: "More than 15 reciters to choose from."
 * List of well-known Quran reciters for Écouter / Memorization.
 * Source: https://www.houseofquran.com/
 */
export interface Reciter {
  id: string;
  name: string;
  nameArabic?: string;
  /** api.quran.com recitation id for audio (1–8 common). */
  apiRecitationId?: number;
}

export const RECITERS: Reciter[] = [
  {
    id: "abdul-basit",
    name: "Abdul Basit Abdul Samad",
    nameArabic: "عبد الباسط عبد الصمد",
    apiRecitationId: 1,
  },
  {
    id: "mishary-rashid",
    name: "Mishary Rashid Alafasy",
    nameArabic: "مشاري راشد العفاسي",
    apiRecitationId: 3,
  },
  {
    id: "saad-al-ghamdi",
    name: "Saad Al-Ghamdi",
    nameArabic: "سعد الغامدي",
    apiRecitationId: 5,
  },
  { id: "hesham-el-gamal", name: "Hesham El-Gamal", nameArabic: "هشام الجمل" },
  {
    id: "abdul-rahman-al-sudais",
    name: "Abdul Rahman Al-Sudais",
    nameArabic: "عبد الرحمن السديس",
    apiRecitationId: 7,
  },
  {
    id: "saud-al-shuraim",
    name: "Saud Al-Shuraim",
    nameArabic: "سعود الشريم",
    apiRecitationId: 8,
  },
  { id: "maher-muaiqly", name: "Maher Muaiqly", nameArabic: "ماهر المعيقلي" },
  {
    id: "muhammad-siddiq-al-minshawi",
    name: "Muhammad Siddiq Al-Minshawi",
    nameArabic: "محمد صديق المنشاوي",
  },
  {
    id: "mahmoud-khalil-al-hussary",
    name: "Mahmoud Khalil Al-Hussary",
    nameArabic: "محمود خليل الحصري",
  },
  { id: "ahmed-al-ajmy", name: "Ahmed Al-Ajmy", nameArabic: "أحمد العجمي" },
  {
    id: "yasser-al-dosari",
    name: "Yasser Al-Dosari",
    nameArabic: "ياسر الدوسري",
  },
  {
    id: "nasser-al-qatami",
    name: "Nasser Al-Qatami",
    nameArabic: "ناصر القطامي",
  },
  { id: "hani-ar-rifai", name: "Hani Ar-Rifai", nameArabic: "هاني الرفاعي" },
  { id: "hudhaify", name: "Ali Al-Hudhaify", nameArabic: "علي الحذيفي" },
  {
    id: "minshawi-murattal",
    name: "Al-Minshawi (Murattal)",
    nameArabic: "المنشاوي مرتل",
  },
  { id: "basfar", name: "Abdullah Basfar", nameArabic: "عبد الله بصفر" },
  {
    id: "abu-bakr-al-shatri",
    name: "Abu Bakr Al-Shatri",
    nameArabic: "أبو بكر الشاطري",
  },
];

export function getReciterById(id: string): Reciter | undefined {
  return RECITERS.find((r) => r.id === id);
}
