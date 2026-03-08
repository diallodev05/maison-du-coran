import { useRef, useCallback, useState, useEffect } from 'react';

export interface UseAudioQueueOptions {
  playbackRate?: number;
  repeat?: boolean;
  onVerseChange?: (index: number) => void;
}

/**
 * Play a list of audio URLs in sequence. Supports playback speed and repeat.
 */
export function useAudioQueue(options: UseAudioQueueOptions = {}) {
  const { playbackRate = 1, repeat = false, onVerseChange } = options;
  const playbackRateRef = useRef(playbackRate);
  const repeatRef = useRef(repeat);
  useEffect(() => {
    playbackRateRef.current = playbackRate;
    repeatRef.current = repeat;
  }, [playbackRate, repeat]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlsRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    indexRef.current = 0;
    setCurrentIndex(0);
    setPlaying(false);
  }, []);

  const play = useCallback(
    (urls: string[]) => {
      const list = urls.filter(Boolean);
      if (list.length === 0) return;

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      urlsRef.current = list;
      indexRef.current = 0;
      setCurrentIndex(0);
      setPlaying(true);
      onVerseChange?.(0);

      const playNext = () => {
        const idx = indexRef.current;
        const url = urlsRef.current[idx];
        if (!url) {
          if (repeatRef.current && urlsRef.current.length > 0) {
            indexRef.current = 0;
            setCurrentIndex(0);
            onVerseChange?.(0);
            playNext();
            return;
          }
          setPlaying(false);
          return;
        }

        const audio = new Audio(url);
        audio.playbackRate = playbackRateRef.current;
        audioRef.current = audio;
        setCurrentIndex(idx);
        onVerseChange?.(idx);

        audio.onended = () => {
          indexRef.current = idx + 1;
          if (indexRef.current >= urlsRef.current.length) {
            if (repeatRef.current) {
              indexRef.current = 0;
              playNext();
            } else {
              setPlaying(false);
              audioRef.current = null;
            }
          } else {
            playNext();
          }
        };
        audio.onerror = () => {
          indexRef.current = idx + 1;
          if (indexRef.current >= urlsRef.current.length) {
            setPlaying(false);
          } else {
            playNext();
          }
        };
        audio.play().catch(() => {
          setPlaying(false);
        });
      };

      playNext();
    },
    [onVerseChange]
  );

  return { play, stop, playing, currentIndex };
}
