import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Play, Pause, Award, BookOpen, ClipboardCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SurahSelector } from '../components/quran/SurahSelector';
import { VerseRangePicker } from '../components/quran/VerseRangePicker';
import { getSurahByNumber } from '../data/surahs';
import { useQuranVerses } from '../hooks/useQuranVerses';
import { useGlobalAudio } from '../contexts/AudioContext';
import type { Surah } from '../data/surahs';

type Step = 'choose' | 'options' | 'listen' | 'record' | 'feedback';
type Mode = 'revise' | 'test';

const repetitionOptions = [2, 3, 5, 7];

export function MemorizeScreen() {
  const [step, setStep] = useState<Step>('choose');
  const [surah, setSurah] = useState<Surah | null>(getSurahByNumber(1) ?? null);
  const [fromVerse, setFromVerse] = useState(1);
  const [toVerse, setToVerse] = useState(7);
  const [mode, setMode] = useState<Mode>('revise');
  const [connectVerses, setConnectVerses] = useState(true);
  const [repetitions, setRepetitions] = useState(3);
  const [recording, setRecording] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(3);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    if (surah) {
      setToVerse((prev) => Math.min(prev, surah.verseCount));
      setFromVerse((prev) => Math.min(prev, surah.verseCount));
    }
  }, [surah]);

  const handleStart = () => {
    if (step === 'choose' && surah) setStep('options');
    else if (step === 'options') setStep('listen');
    else if (step === 'listen') setStep('record');
  };

  const handleRecordToggle = () => {
    if (recording) {
      setRecording(false);
      setScore(85);
      setStep('feedback');
      if (streak === 4) setShowBadge(true);
      else setStreak((s) => s + 1);
    } else {
      setRecording(true);
    }
  };

  const reset = () => {
    setStep('choose');
    setScore(0);
    setShowBadge(false);
    stopListen();
  };

  const { verses, getVerseAudioUrl } = useQuranVerses(
    surah?.number ?? 1,
    fromVerse,
    toVerse,
    { audioRecitationId: 1 }
  );
  const { playQueue, stop: stopListen, playing: listenPlaying } = useGlobalAudio();

  const handlePlayListen = useCallback(() => {
    if (listenPlaying) {
      stopListen();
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
  }, [listenPlaying, verses, getVerseAudioUrl, playQueue, stopListen, surah, fromVerse, toVerse]);

  const navigate = useNavigate();
  const handleOpenRead = () => {
    if (surah) {
      navigate('/lire', { state: { surahNumber: surah.number, fromVerse, toVerse } });
    }
  };

  useEffect(() => {
    if (step !== 'listen') stopListen();
  }, [step, stopListen]);

  const stepProgress =
    step === 'choose' ? 20 : step === 'options' ? 40 : step === 'listen' ? 60 : step === 'record' ? 80 : 100;

  return (
    <div className="min-h-screen bg-cream bg-pattern">
      <div className="px-4 sm:px-5 md:px-8 lg:px-10 xl:px-12 pt-6 md:pt-8 lg:pt-10 pb-8 md:pb-10 safe-top max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 md:mb-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold text-charcoal">Mémorisation (Hifz)</h1>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold/15">
            <span className="text-lg">🔥</span>
            <span className="font-semibold text-charcoal">{streak}</span>
            <span className="text-xs text-charcoal/70">jours</span>
          </div>
        </div>

        <div className="h-1.5 rounded-full bg-sage/30 mb-8 overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${stepProgress}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>

        <AnimatePresence mode="wait">
          {step === 'choose' && (
            <motion.div
              key="choose"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-5"
            >
              <p className="text-charcoal/70">Choisis une sourate et les versets à mémoriser (De–À).</p>
              <SurahSelector value={surah} onSelect={setSurah} placeholder="Sourate (114)" />
              {surah && (
                <VerseRangePicker
                  surah={surah}
                  from={fromVerse}
                  to={toVerse}
                  onFromChange={setFromVerse}
                  onToChange={setToVerse}
                />
              )}
              <Button fullWidth size="lg" onClick={handleStart} disabled={!surah}>
                Continuer
              </Button>
            </motion.div>
          )}

          {step === 'options' && surah && (
            <motion.div
              key="options"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-5"
            >
              <p className="text-charcoal/70">
                <strong>{surah.nameLatin}</strong> (versets {fromVerse}–{toVerse}) — Personnalise.
              </p>

              <div className="space-y-3">
                <p className="text-sm font-medium text-charcoal/80">Mode</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setMode('revise')}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-xl border-2 py-3 min-h-[44px] transition-colors ${
                      mode === 'revise' ? 'border-primary bg-primary/10 text-primary' : 'border-sage/30'
                    }`}
                  >
                    <BookOpen size={20} />
                    <span className="font-medium">Réviser</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('test')}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-xl border-2 py-3 min-h-[44px] transition-colors ${
                      mode === 'test' ? 'border-primary bg-primary/10 text-primary' : 'border-sage/30'
                    }`}
                  >
                    <ClipboardCheck size={20} />
                    <span className="font-medium">Test</span>
                  </button>
                </div>
                <p className="text-xs text-charcoal/60">
                  {mode === 'test'
                    ? 'Le mode Test simule un professeur : récitation puis vérification.'
                    : 'Écoute, répète, puis enregistre-toi.'}
                </p>
              </div>

              <Card variant="default" className="space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm font-medium text-charcoal">Enchaîner les versets</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={connectVerses}
                    onClick={() => setConnectVerses(!connectVerses)}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      connectVerses ? 'bg-primary' : 'bg-sage/40'
                    }`}
                  >
                    <motion.span
                      className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
                      animate={{ left: connectVerses ? 22 : 4 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                      style={{ left: 4 }}
                    />
                  </button>
                </label>
                <p className="text-xs text-charcoal/60">
                  1 → 2 → 1,2 → 3 → 1,2,3… pour ancrer la mémorisation.
                </p>
              </Card>

              <div className="space-y-2">
                <p className="text-sm font-medium text-charcoal/80">Répétitions avant masquage</p>
                <div className="flex gap-2">
                  {repetitionOptions.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRepetitions(r)}
                      className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                        repetitions === r ? 'bg-primary text-cream' : 'bg-sage/20 text-charcoal'
                      }`}
                    >
                      {r}×
                    </button>
                  ))}
                </div>
              </div>

              <Button fullWidth size="lg" onClick={handleStart}>
                Démarrer
              </Button>
            </motion.div>
          )}

          {step === 'listen' && surah && (
            <motion.div
              key="listen"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-center py-6"
            >
              <p className="text-charcoal/70 mb-6">
                {connectVerses ? 'Écoute la récitation enchaînée (1, 2, 1-2…).' : 'Écoute la récitation.'}
              </p>
              <p className="text-sm text-primary font-medium mb-4">
                {surah.nameLatin} · versets {fromVerse}–{toVerse}
              </p>
              <button
                type="button"
                onClick={handlePlayListen}
                className="w-32 h-32 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center mx-auto mb-6 transition-colors"
              >
                {listenPlaying ? (
                  <Pause size={48} className="text-primary" />
                ) : (
                  <Play size={48} className="text-primary ml-1" />
                )}
              </button>
              <p className="text-xs text-charcoal/60 mb-4">
                {listenPlaying ? 'Lecture en boucle · Clique pour arrêter' : 'Clique pour écouter'}
              </p>
              <button
                type="button"
                onClick={handleOpenRead}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium text-primary hover:bg-primary/10 transition-colors mb-4"
              >
                <BookOpen size={18} />
                Ouvrir la lecture (suivi des versets)
              </button>
              <Button fullWidth size="lg" onClick={handleStart}>
                J'ai écouté, je récite
              </Button>
            </motion.div>
          )}

          {step === 'record' && (
            <motion.div
              key="record"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-center py-8"
            >
              <p className="text-charcoal/70 mb-8">
                {mode === 'test' ? 'Récite : le programme vérifiera ta récitation.' : 'Récite à voix haute.'}
              </p>
              <motion.button
                type="button"
                onClick={handleRecordToggle}
                className={`w-28 h-28 rounded-full flex items-center justify-center mx-auto shadow-card transition-colors ${
                  recording ? 'bg-red-500/20 text-red-600' : 'bg-primary text-cream'
                }`}
                animate={{ scale: recording ? [1, 1.05, 1] : 1 }}
                transition={{ repeat: recording ? Infinity : 0, duration: 1.5 }}
              >
                {recording ? <MicOff size={40} /> : <Mic size={40} />}
              </motion.button>
              <p className="mt-4 text-sm text-charcoal/60">
                {recording ? 'Enregistrement…' : 'Appuie pour enregistrer'}
              </p>
              <div className="flex justify-center gap-1 mt-6 h-8 items-end">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 rounded-full bg-sage"
                    animate={{ height: recording ? [8, 24, 8, 16, 8] : 8 }}
                    transition={{ repeat: recording ? Infinity : 0, duration: 0.6, delay: i * 0.04 }}
                    style={{ height: 8 }}
                  />
                ))}
              </div>
              <Button fullWidth size="lg" className="mt-8" onClick={handleRecordToggle}>
                {recording ? 'Arrêter et voir le score' : "Commencer l'enregistrement"}
              </Button>
            </motion.div>
          )}

          {step === 'feedback' && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {showBadge && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex flex-col items-center py-4 rounded-2xl bg-gold/20 border border-gold/40"
                >
                  <Award className="text-gold mb-2" size={40} />
                  <span className="font-semibold text-charcoal">Bravo ! Série de 4 jours</span>
                </motion.div>
              )}
              <Card variant="elevated" className="text-center py-6">
                <p className="text-4xl font-bold text-primary mb-1">{score}%</p>
                <p className="text-charcoal/70">Très bien. Continue comme ça.</p>
              </Card>
              <Button fullWidth size="lg" onClick={reset}>
                Nouvelle session
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
