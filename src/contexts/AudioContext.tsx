import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export interface AudioTrackInfo {
  surahName: string;
  surahNumber?: number;
  fromVerse: number;
  toVerse: number;
  currentIndex: number;
}

export interface PlayQueueOptions {
  /** Pause in seconds before next verse (HoQ-style). 0 = continuous, -1 = verse duration (treated as 0). */
  pauseBetweenVerses?: number;
}

interface AudioContextValue {
  playing: boolean;
  paused: boolean;
  hasActiveAudio: boolean;
  track: AudioTrackInfo | null;
  playSingle: (url: string, meta?: Partial<AudioTrackInfo>) => void;
  playQueue: (urls: string[], meta: Omit<AudioTrackInfo, 'currentIndex'>, options?: PlayQueueOptions) => void;
  stop: () => void;
  toggle: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlsRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const metaRef = useRef<AudioTrackInfo | null>(null);
  const pauseBetweenVersesRef = useRef<number>(0);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [track, setTrack] = useState<AudioTrackInfo | null>(null);

  const stopAll = useCallback(() => {
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    urlsRef.current = [];
    indexRef.current = 0;
    metaRef.current = null;
    setPlaying(false);
    setPaused(false);
    setTrack(null);
  }, []);

  const playNext = useCallback(() => {
    const idx = indexRef.current;
    const urls = urlsRef.current;
    const meta = metaRef.current;
    if (idx >= urls.length || !meta) {
      setPlaying(false);
      setTrack(null);
      return;
    }

    const url = urls[idx];
    if (!url) {
      indexRef.current = idx + 1;
      playNext();
      return;
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    setTrack({ ...meta, currentIndex: idx });

    const goNext = () => {
      indexRef.current = idx + 1;
      if (indexRef.current >= urls.length) {
        stopAll();
      } else {
        const pauseSec = pauseBetweenVersesRef.current;
        if (pauseSec > 0) {
          setPlaying(false);
          pauseTimeoutRef.current = setTimeout(() => {
            pauseTimeoutRef.current = null;
            playNext();
          }, pauseSec * 1000);
        } else {
          playNext();
        }
      }
    };

    audio.onended = goNext;
    audio.onerror = () => {
      indexRef.current = idx + 1;
      if (indexRef.current >= urls.length) stopAll();
      else playNext();
    };
    audio.play().then(() => setPlaying(true)).catch(() => stopAll());
  }, [stopAll]);

  const playQueue = useCallback(
    (urls: string[], meta: Omit<AudioTrackInfo, 'currentIndex'>, options?: PlayQueueOptions) => {
      const list = urls.filter(Boolean);
      if (list.length === 0) return;
      stopAll();
      pauseBetweenVersesRef.current = options?.pauseBetweenVerses ?? 0;
      if (pauseBetweenVersesRef.current === -1) {
        pauseBetweenVersesRef.current = 0;
      }
      urlsRef.current = list;
      indexRef.current = 0;
      metaRef.current = { ...meta, currentIndex: 0 };
      playNext();
    },
    [stopAll, playNext]
  );

  const playSingle = useCallback(
    (url: string, meta?: Partial<AudioTrackInfo>) => {
      stopAll();
      if (!url) return;
      const audio = new Audio(url);
      audioRef.current = audio;
      setTrack(meta ? { surahName: meta.surahName ?? '', surahNumber: meta.surahNumber, fromVerse: meta.fromVerse ?? 0, toVerse: meta.toVerse ?? 0, currentIndex: meta.currentIndex ?? 0 } : null);
      setPlaying(true);
      setPaused(false);
      audio.onended = stopAll;
      audio.onerror = stopAll;
      audio.play().catch(stopAll);
    },
    [stopAll]
  );

  const stop = useCallback(() => stopAll(), [stopAll]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPaused(false)).catch(() => {});
    } else {
      audio.pause();
      setPaused(true);
    }
  }, []);

  const value: AudioContextValue = {
    playing: playing && !paused,
    paused,
    hasActiveAudio: playing || paused,
    track,
    playSingle,
    playQueue,
    stop,
    toggle,
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useGlobalAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useGlobalAudio must be used within AudioProvider');
  return ctx;
}
