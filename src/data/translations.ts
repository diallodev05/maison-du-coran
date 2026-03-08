/**
 * Quran translations — from House of Quran (quranteacher1.html / qsys.html).
 * "Quran Translation in English and other languages."
 * Format: Language: Translator name(s)
 */
export interface Translation {
  id: string;
  languageCode: string;
  languageName: string;
  translatorName: string;
}

export const TRANSLATIONS: Translation[] = [
  // Arabic (Tafsirs)
  { id: 'ar-tafsir-ibn-kathir', languageCode: 'ar', languageName: 'Arabic', translatorName: 'تفسير ابن كثير' },
  { id: 'ar-tafsir-al-muyassar', languageCode: 'ar', languageName: 'Arabic', translatorName: 'تفسير المیسر' },
  { id: 'ar-tafsir-jalalayn', languageCode: 'ar', languageName: 'Arabic', translatorName: 'تفسير الجلالين' },
  // English
  { id: 'en-sahih', languageCode: 'en', languageName: 'English', translatorName: 'Sahih International' },
  { id: 'en-muhsin-hilali', languageCode: 'en', languageName: 'English', translatorName: 'Muhsin & Hilali' },
  { id: 'en-pickthall', languageCode: 'en', languageName: 'English', translatorName: 'Pickthall' },
  { id: 'en-qaribullah', languageCode: 'en', languageName: 'English', translatorName: 'Qaribullah' },
  { id: 'en-yusuf-ali', languageCode: 'en', languageName: 'English', translatorName: 'Yusuf Ali' },
  { id: 'en-maududi', languageCode: 'en', languageName: 'English', translatorName: 'Maududi' },
  { id: 'en-shakir', languageCode: 'en', languageName: 'English', translatorName: 'Shakir' },
  { id: 'en-ahmed-ali', languageCode: 'en', languageName: 'English', translatorName: 'Ahmed Ali' },
  { id: 'en-transliteration', languageCode: 'en', languageName: 'English', translatorName: 'Transliteration' },
  // French
  { id: 'fr-hamidullah', languageCode: 'fr', languageName: 'French', translatorName: 'Hamidullah' },
  // German
  { id: 'de-abu-rida', languageCode: 'de', languageName: 'German', translatorName: 'Abu Rida' },
  { id: 'de-bubenheim-elyas', languageCode: 'de', languageName: 'German', translatorName: 'Bubenheim & Elyas' },
  { id: 'de-khoury', languageCode: 'de', languageName: 'German', translatorName: 'Khoury' },
  { id: 'de-zaidan', languageCode: 'de', languageName: 'German', translatorName: 'Zaidan' },
  // Spanish
  { id: 'es-asad', languageCode: 'es', languageName: 'Spanish', translatorName: 'Asad' },
  { id: 'es-cortes', languageCode: 'es', languageName: 'Spanish', translatorName: 'Cortes' },
  // Turkish
  { id: 'tr-diyanet-vakfi', languageCode: 'tr', languageName: 'Turkish', translatorName: 'Diyanet Vakfı' },
  { id: 'tr-elmali', languageCode: 'tr', languageName: 'Turkish', translatorName: 'Elmalılı Hamdi Yazır' },
  { id: 'tr-ozturk', languageCode: 'tr', languageName: 'Turkish', translatorName: 'Öztürk' },
  { id: 'tr-suleyman-ates', languageCode: 'tr', languageName: 'Turkish', translatorName: 'Süleyman Ateş' },
  // Indonesian
  { id: 'id-bahasa', languageCode: 'id', languageName: 'Indonesian', translatorName: 'Bahasa Indonesia' },
  // Urdu
  { id: 'ur-ahmed-raza', languageCode: 'ur', languageName: 'Urdu', translatorName: 'احمد رضا خان' },
  { id: 'ur-ahmed-ali', languageCode: 'ur', languageName: 'Urdu', translatorName: 'احمد علی' },
  { id: 'ur-jalandhari', languageCode: 'ur', languageName: 'Urdu', translatorName: 'جالندہری' },
  // Russian
  { id: 'ru-kuliev', languageCode: 'ru', languageName: 'Russian', translatorName: 'Кулиев' },
  { id: 'ru-osmanov', languageCode: 'ru', languageName: 'Russian', translatorName: 'Османов' },
  { id: 'ru-porohova', languageCode: 'ru', languageName: 'Russian', translatorName: 'Порохова' },
  // Persian
  { id: 'fa-fooladvand', languageCode: 'fa', languageName: 'Persian', translatorName: 'فولادوند' },
  { id: 'fa-makarem', languageCode: 'fa', languageName: 'Persian', translatorName: 'مکارم شیرازی' },
  // Albanian, Bosnian, Dutch, Italian, etc.
  { id: 'sq-efendi-nahi', languageCode: 'sq', languageName: 'Albanian', translatorName: 'Efendi Nahi' },
  { id: 'bs-korkut', languageCode: 'bs', languageName: 'Bosnian', translatorName: 'Korkut' },
  { id: 'nl-siregar', languageCode: 'nl', languageName: 'Dutch', translatorName: 'Siregar' },
  { id: 'it-piccardo', languageCode: 'it', languageName: 'Italian', translatorName: 'Piccardo' },
  { id: 'pt-el-hayek', languageCode: 'pt', languageName: 'Portuguese', translatorName: 'El-Hayek' },
  { id: 'sw-al-barwani', languageCode: 'sw', languageName: 'Swahili', translatorName: 'Al-Barwani' },
  { id: 'sv-bernstrom', languageCode: 'sv', languageName: 'Swedish', translatorName: 'Bernström' },
  { id: 'zh-ma-jian', languageCode: 'zh', languageName: 'Chinese', translatorName: 'Ma Jian' },
  { id: 'ja-japanese', languageCode: 'ja', languageName: 'Japanese', translatorName: 'Japanese' },
  { id: 'ko-korean', languageCode: 'ko', languageName: 'Korean', translatorName: 'Korean' },
  { id: 'bn-khan', languageCode: 'bn', languageName: 'Bengali', translatorName: 'মুহিউদ্দীন খান' },
  { id: 'hi-hindi', languageCode: 'hi', languageName: 'Hindi', translatorName: 'हिन्दी' },
  { id: 'th-thai', languageCode: 'th', languageName: 'Thai', translatorName: 'ภาษาไทย' },
  { id: 'so-abduh', languageCode: 'so', languageName: 'Somali', translatorName: 'Abduh' },
  { id: 'ha-gumi', languageCode: 'ha', languageName: 'Hausa', translatorName: 'Gumi' },
  { id: 'ro-grigore', languageCode: 'ro', languageName: 'Romanian', translatorName: 'Grigore' },
  { id: 'pl-bielawskiego', languageCode: 'pl', languageName: 'Polish', translatorName: 'Bielawskiego' },
  { id: 'no-einar-berg', languageCode: 'no', languageName: 'Norwegian', translatorName: 'Einar Berg' },
];

export function getTranslationsByLanguage(languageCode: string): Translation[] {
  return TRANSLATIONS.filter((t) => t.languageCode === languageCode);
}

export function getTranslationById(id: string): Translation | undefined {
  return TRANSLATIONS.find((t) => t.id === id);
}

/** Default French translation for Maison du Coran */
export const DEFAULT_TRANSLATION_ID = 'fr-hamidullah';
