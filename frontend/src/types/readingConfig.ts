/**
 * Free configuration for reading modes (word-by-word, memorization) — inspired by House of Quran.
 */

export type PlayModeId = "word" | "verse" | "word-and-verse";
export type MemorizationModeId = "memorize" | "test" | "review";
export type AlignId = "center" | "right" | "justify";

export interface ReadingConfig {
  // Reciter & translation
  reciterId: string;
  translationId: string; // API resource id or our id
  // Play options
  playMode: PlayModeId;
  repeatWord: number;
  repeatVerse: number;
  repeatSelection: number;
  pauseBetweenVerses: number; // seconds, or -1 for verse duration
  practiceLevelId: string;
  autoPlayNextSurah: boolean;
  // Display
  showTranslation: boolean;
  showQuran: boolean;
  align: AlignId;
  fontId: string;
  versesPerPage: number;
  // Memorization tool
  memorizationToolEnabled: boolean;
  memorizationMode: MemorizationModeId;
  repeatTestReview: number;
  fromVerse: number;
  toVerse: number;
  autoPlayNextRange: boolean;
  stageRepeatVerse: number;
  stageRepeatActiveRange: number;
  hideTextAfterRepeats: number; // 0 = off
}

export const DEFAULT_READING_CONFIG: ReadingConfig = {
  reciterId: "abdul-rahman-al-sudais",
  translationId: "fr-hamidullah",
  playMode: "word-and-verse",
  repeatWord: 1,
  repeatVerse: 1,
  repeatSelection: 1,
  pauseBetweenVerses: 0,
  practiceLevelId: "normal",
  autoPlayNextSurah: false,
  showTranslation: true,
  showQuran: true,
  align: "center",
  fontId: "kfgqpc_hafs",
  versesPerPage: 10,
  memorizationToolEnabled: false,
  memorizationMode: "memorize",
  repeatTestReview: 2,
  fromVerse: 1,
  toVerse: 7,
  autoPlayNextRange: false,
  stageRepeatVerse: 10,
  stageRepeatActiveRange: 4,
  hideTextAfterRepeats: 0,
};
