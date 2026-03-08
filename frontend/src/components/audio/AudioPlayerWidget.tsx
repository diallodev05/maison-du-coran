import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play, Pause, Square, BookOpen } from 'lucide-react';
import { useGlobalAudio } from '../../contexts/AudioContext';

export function AudioPlayerWidget() {
  const { hasActiveAudio, playing, track, toggle, stop } = useGlobalAudio();
  const navigate = useNavigate();

  if (!hasActiveAudio) return null;

  const label = track?.surahName
    ? `${track.surahName} · ${track.fromVerse}–${track.toVerse}${track.currentIndex >= 0 ? ` · ${track.currentIndex + 1}/${(track.toVerse - track.fromVerse + 1)}` : ''}`
    : 'Lecture en cours';

  const canOpenRead = track && track.surahNumber != null;

  const handleOpenRead = () => {
    if (track && track.surahNumber != null) {
      navigate('/lire', {
        state: {
          surahNumber: track.surahNumber,
          fromVerse: track.fromVerse,
          toVerse: track.toVerse,
        },
      });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="fixed left-0 right-0 z-50 bottom-16 lg:bottom-0 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-3 mb-3 md:mx-6 md:mb-4 md:max-w-xl md:ml-auto md:mr-auto p-3 rounded-2xl bg-primary text-cream shadow-lg border border-primary/20 backdrop-blur">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              className="shrink-0 w-10 h-10 rounded-full bg-cream/20 hover:bg-cream/30 flex items-center justify-center transition-colors"
              aria-label={playing ? 'Pause' : 'Lecture'}
            >
              {playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
            </button>
            <div
              className={`flex-1 min-w-0 ${canOpenRead ? 'cursor-pointer' : ''}`}
              onClick={canOpenRead ? handleOpenRead : undefined}
              role={canOpenRead ? 'button' : undefined}
              tabIndex={canOpenRead ? 0 : undefined}
              onKeyDown={
                canOpenRead
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenRead();
                      }
                    }
                  : undefined
              }
              aria-label={canOpenRead ? 'Ouvrir la lecture et suivre le verset' : undefined}
            >
              <p className="text-sm font-medium truncate">{label}</p>
              <p className="text-xs text-cream/70">
                {canOpenRead ? 'Toucher pour ouvrir la lecture' : 'Récitation en cours'}
              </p>
            </div>
            {canOpenRead && (
              <button
                type="button"
                onClick={handleOpenRead}
                className="shrink-0 w-10 h-10 rounded-full bg-cream/20 hover:bg-cream/30 flex items-center justify-center transition-colors"
                aria-label="Ouvrir la lecture"
              >
                <BookOpen size={18} />
              </button>
            )}
            <button
              type="button"
              onClick={stop}
              className="shrink-0 w-10 h-10 rounded-full bg-cream/20 hover:bg-cream/30 flex items-center justify-center transition-colors"
              aria-label="Arrêter"
            >
              <Square size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
