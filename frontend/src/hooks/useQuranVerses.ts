import { useState, useEffect, useCallback } from 'react';
import { fetchVerses, getAudioUrl } from '../api/quran';
import type { QuranVerse } from '../api/types';

export interface UseQuranVersesOptions {
  translationId?: number;
  audioRecitationId?: number;
  wordByWord?: boolean;
}

export function useQuranVerses(
  chapterNumber: number,
  fromVerse = 1,
  toVerse?: number,
  options: UseQuranVersesOptions = {}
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
      const apiPage = Math.floor((fromVerse - 1) / 50) + 1;
      const res = await fetchVerses(chapterNumber, {
        translations: translationId ? [translationId] : [],
        audio: audioRecitationId,
        words: wordByWord,
        page: apiPage,
        perPage: 50,
      });
      let list = res.verses ?? [];
      const to = toVerse ?? 999;
      list = list.filter((v) => v.verse_number >= fromVerse && v.verse_number <= to);
      setVerses(list);
    } catch (e) {
      setError(e instanceof Error ? e : new Error('Failed to load verses'));
      setVerses([]);
    } finally {
      setLoading(false);
    }
  }, [chapterNumber, fromVerse, toVerse, translationId, audioRecitationId, wordByWord]);

  useEffect(() => {
    load();
  }, [load]);

  const getVerseAudioUrl = useCallback((verse: QuranVerse): string => {
    const path = verse.audio?.url;
    return path ? getAudioUrl(path) : '';
  }, []);

  return { verses, loading, error, reload: load, getVerseAudioUrl };
}
