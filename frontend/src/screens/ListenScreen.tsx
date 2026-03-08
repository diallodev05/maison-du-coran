import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Pause, User, Mic2, BookOpen } from 'lucide-react';
import { SurahSelector } from '../components/quran/SurahSelector';
import { VerseRangePicker } from '../components/quran/VerseRangePicker';
import { getSurahByNumber } from '../data/surahs';
import { RECITERS } from '../data/reciters';
import { useQuranVerses } from '../hooks/useQuranVerses';
import { useGlobalAudio } from '../contexts/AudioContext';
import type { Surah } from '../data/surahs';

export function ListenScreen() {
  const [surah, setSurah] = useState<Surah | null>(getSurahByNumber(1) ?? null);
  const [fromVerse, setFromVerse] = useState(1);
  const [toVerse, setToVerse] = useState(7);
  const [reciter, setReciter] = useState(RECITERS[0]);
  const [wordByWord, setWordByWord] = useState(false);
  const shouldReplayOnReciterChangeRef = useRef(false);

  useEffect(() => {
    if (surah) {
      setToVerse((prev) => Math.min(prev, surah.verseCount));
      setFromVerse((prev) => Math.min(prev, surah.verseCount));
    }
  }, [surah]);

  const apiRecitationId = reciter?.apiRecitationId ?? 1;
  const { verses, loading, getVerseAudioUrl } = useQuranVerses(
    surah?.number ?? 1,
    fromVerse,
    toVerse,
    { audioRecitationId: apiRecitationId }
  );

  const { playQueue, stop, playing } = useGlobalAudio();

  // Replay with new reciter when reciter changes during playback
  useEffect(() => {
    if (!loading && verses.length > 0 && shouldReplayOnReciterChangeRef.current && surah) {
      shouldReplayOnReciterChangeRef.current = false;
      const urls = verses.map((v) => getVerseAudioUrl(v)).filter(Boolean);
      if (urls.length > 0) {
        playQueue(urls, {
          surahName: surah.nameLatin,
          surahNumber: surah.number,
          fromVerse,
          toVerse,
        });
      }
    }
  }, [loading, verses, getVerseAudioUrl, playQueue, surah, fromVerse, toVerse]);

  const handlePlayPause = useCallback(() => {
    if (playing) {
      stop();
      return;
    }
    const urls = verses.map((v) => getVerseAudioUrl(v)).filter(Boolean);
    if (urls.length > 0 && surah) {
      playQueue(urls, {
        surahName: surah.nameLatin,
        surahNumber: surah.number,
        fromVerse,
        toVerse,
      });
    }
  }, [playing, verses, getVerseAudioUrl, playQueue, stop, surah, fromVerse, toVerse]);

  const navigate = useNavigate();
  const handleOpenRead = () => {
    if (surah) {
      navigate('/lire', { state: { surahNumber: surah.number, fromVerse, toVerse } });
    }
  };

  return (
    <div className="min-h-screen bg-cream bg-pattern">
      <div className="px-4 sm:px-5 md:px-8 lg:px-10 xl:px-12 pt-6 md:pt-8 lg:pt-10 pb-8 md:pb-10 safe-top max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 md:mb-8"
        >
          <h1 className="font-heading text-xl md:text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight">Écouter</h1>
          <p className="text-sm text-charcoal/60 mt-0.5">
            Sourate · De–À versets · Récitateur — comme House of Quran.
          </p>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="space-y-4 mb-8"
        >
          <label className="block text-sm font-medium text-charcoal/80">Sourate</label>
          <SurahSelector value={surah} onSelect={setSurah} placeholder="Choisir une sourate (114)" />

          {surah && (
            <VerseRangePicker
              surah={surah}
              from={fromVerse}
              to={toVerse}
              onFromChange={setFromVerse}
              onToChange={setToVerse}
            />
          )}

          <div>
            <label className="block text-sm font-medium text-charcoal/80 mb-2">Récitateur</label>
            <div className="flex flex-wrap gap-2">
              {RECITERS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    if (playing && r.id !== reciter.id) {
                      shouldReplayOnReciterChangeRef.current = true;
                      stop();
                    }
                    setReciter(r);
                  }}
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 min-h-[44px] border-2 transition-colors ${
                    reciter.id === r.id ? 'border-primary bg-primary/10 text-primary' : 'border-sage/30'
                  }`}
                >
                  <span className="w-8 h-8 rounded-full bg-sage/30 flex items-center justify-center">
                    <User size={16} />
                  </span>
                  <span className="text-sm font-medium">{r.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-sage/30 bg-white/80 px-4 py-3">
            <span className="flex items-center gap-2 text-sm text-charcoal/80">
              <Mic2 size={18} />
              Récitation mot à mot
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={wordByWord}
              onClick={() => setWordByWord(!wordByWord)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                wordByWord ? 'bg-primary' : 'bg-sage/40'
              }`}
            >
              <motion.span
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                animate={{ left: wordByWord ? 22 : 4 }}
                transition={{ type: 'spring', stiffness: 400 }}
                style={{ left: 4 }}
              />
            </button>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center py-6 md:py-10 lg:py-12"
        >
          <motion.div
            className="w-44 h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full bg-primary/10 flex items-center justify-center mb-6 md:mb-8"
            animate={{ scale: playing ? [1, 1.02, 1] : 1 }}
            transition={{ repeat: playing ? Infinity : 0, duration: 2 }}
          >
            <button
              type="button"
              onClick={handlePlayPause}
              className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-primary text-cream flex items-center justify-center shadow-soft active:scale-95 transition-transform"
            >
              {playing ? <Pause size={36} /> : <Play size={36} className="ml-1" />}
            </button>
          </motion.div>
          {surah && (
            <div className="flex flex-col items-center gap-2 mb-6">
              <p className="text-sm text-charcoal/60">
                {surah.nameLatin} · versets {fromVerse}–{toVerse}
              </p>
              <button
                type="button"
                onClick={handleOpenRead}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
              >
                <BookOpen size={18} />
                Ouvrir la lecture
              </button>
            </div>
          )}

          <div className="h-12 w-48 flex items-end justify-center gap-1 mb-8">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 rounded-full bg-sage"
                animate={{ height: playing ? [12, 24, 12, 18, 12] : 12 }}
                transition={{
                  repeat: playing ? Infinity : 0,
                  duration: 0.8,
                  delay: i * 0.05,
                }}
                style={{ height: 12 }}
              />
            ))}
          </div>

          <p className="text-xs text-charcoal/50">Le lecteur audio s'affiche en bas lors de la lecture</p>
        </motion.section>
      </div>
    </div>
  );
}
