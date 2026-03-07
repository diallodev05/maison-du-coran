import { useState, useEffect, useCallback } from 'react';
import { fetchAllVersesInChapter, getAudioUrl } from '../api/quran';
import type { QuranVerse } from '../api/types';

export interface UseQuranFullSurahOptions {
  translationId?: number;
  audioRecitationId?: number;
  wordByWord?: boolean;
}

/**
 * Load all verses of a surah (full chapter) for display in one view.
 */
export function useQuranFullSurah(
  chapterNumber: number,
  options: UseQuranFullSurahOptions = {}
) {
  const [verses, setVerses] = useState<QuranVerse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const { translationId, audioRecitationId = 1, wordByWord = false } = options;

  const load = useCallback(async () => {
    if (chapterNumber < 1 || chapterNumber > 114) return;
    setLoading(true);
    setError(null);
    try {
      const { verses: list } = await fetchAllVersesInChapter(chapterNumber, {
        translations: translationId ? [translationId] : [],
        audio: audioRecitationId,
        words: wordByWord,
      });
      setVerses(list);
    } catch (e) {
      setError(e instanceof Error ? e : new Error('Failed to load verses'));
      setVerses([]);
    } finally {
      setLoading(false);
    }
  }, [chapterNumber, translationId, audioRecitationId, wordByWord]);

  useEffect(() => {
    load();
  }, [load]);

  const getVerseAudioUrl = useCallback((verse: QuranVerse): string => {
    const path = verse.audio?.url;
    return path ? getAudioUrl(path) : '';
  }, []);

  return { verses, loading, error, reload: load, getVerseAudioUrl };
}
