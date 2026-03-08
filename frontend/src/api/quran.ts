/**
 * Quran API client — text & audio from api.quran.com (Quran Foundation API v4).
 * Audio base: verses.quran.com (official CDN).
 */

import { QURAN_API_BASE, QURAN_AUDIO_BASE, TRANSLATION_IDS } from './config';
import type { VersesResponse, Recitation, QuranVerse } from './types';

export interface FetchVersesOptions {
  translations?: number[];
  audio?: number; // recitation id (1 = Abdul Basit etc.)
  words?: boolean;
  page?: number;
  perPage?: number;
}

/**
 * Fetch verses for a chapter (surah).
 * Uses text_uthmani for Arabic, optional translations and audio.
 */
export async function fetchVerses(
  chapterNumber: number,
  options: FetchVersesOptions = {}
): Promise<VersesResponse> {
  const { translations = [TRANSLATION_IDS.fr], audio = 1, words = false, page = 1, perPage = 50 } = options;
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(Math.min(perPage, 50)),
    fields: 'text_uthmani,verse_key,verse_number,juz_number,page_number',
  });
  if (translations.length) params.set('translations', translations.join(','));
  if (audio) params.set('audio', String(audio));
  if (words) params.set('words', 'true');

  const res = await fetch(
    `${QURAN_API_BASE}/verses/by_chapter/${chapterNumber}?${params}`
  );
  if (!res.ok) throw new Error(`Quran API error: ${res.status}`);
  return res.json();
}

/**
 * Fetch all verses of a chapter (all pages). Use for full surah display.
 */
export async function fetchAllVersesInChapter(
  chapterNumber: number,
  options: Omit<FetchVersesOptions, 'page' | 'perPage'> & { perPage?: number } = {}
): Promise<{ verses: QuranVerse[] }> {
  const { perPage = 50, ...rest } = options;
  const all: QuranVerse[] = [];
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const res = await fetchVerses(chapterNumber, { ...rest, page, perPage });
    const list = res.verses ?? [];
    all.push(...list);
    hasMore = res.pagination.next_page != null && list.length === perPage;
    page = res.pagination.next_page ?? page + 1;
  }
  return { verses: all };
}

/**
 * Full URL for verse or word-by-word audio.
 * API returns: relative path (e.g. Sudais/mp3/001001.mp3) or protocol-relative
 * (e.g. //mirrors.quranicaudio.com/...) for some reciters (Al-Hussary, Al-Tablawi).
 */
export function getAudioUrl(relativePath: string): string {
  if (!relativePath) return '';
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://'))
    return relativePath;
  if (relativePath.startsWith('//'))
    return `https:${relativePath}`;
  return `${QURAN_AUDIO_BASE}/${relativePath}`;
}

/**
 * Recitations list (reciter IDs for audio parameter).
 * Fallback list if API /recitations is unavailable.
 */
export const RECITATION_IDS = [
  { id: 1, name: 'Abdul Basit Abdul Samad', style: 'Mujawwad' },
  { id: 2, name: 'Abdul Basit Abdul Samad', style: 'Murattal' },
  { id: 3, name: 'Mishary Rashid Alafasy', style: 'Murattal' },
  { id: 4, name: 'Mishary Rashid Alafasy', style: 'Mujawwad' },
  { id: 5, name: 'Saad Al-Ghamdi', style: 'Murattal' },
  { id: 7, name: 'Abdul Rahman Al-Sudais', style: 'Murattal' },
  { id: 8, name: 'Saud Al-Shuraim', style: 'Murattal' },
] as const;

export async function fetchRecitations(language = 'en'): Promise<Recitation[]> {
  try {
    const res = await fetch(
      `${QURAN_API_BASE}/recitations?language=${language}`
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.recitations ?? [];
  } catch {
    return [];
  }
}
