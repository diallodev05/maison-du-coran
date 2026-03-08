import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Sun, Moon, ArrowLeft, Loader2, Play, Pause, ChevronLeft, ChevronRight, Settings, X, RotateCcw } from "lucide-react";
import { getSurahByNumber } from "../data/surahs";
import { useQuranFullSurah } from "../hooks/useQuranFullSurah";
import { useGlobalAudio } from "../contexts/AudioContext";
import { getArabicFontFamily } from "../utils/arabicFont";
import { getTranslationApiId, getTranslationLabel } from "../api/config";
import { RECITERS } from "../data/reciters";
import { PAUSE_OPTIONS, ALIGN_OPTIONS } from "../data/playOptions";
import { VerseRangePicker } from "../components/quran/VerseRangePicker";
import { ReadSurahPicker } from "../components/quran/ReadSurahPicker";
import { TranslationLanguagePicker } from "../components/quran/TranslationLanguagePicker";
import {
  ARABIC_FONT_OPTIONS,
  getArabicFontClass,
  getStoredArabicFont,
  setStoredArabicFont,
} from "../utils/arabicFont";
import type { AlignId } from "../types/readingConfig";
import type { QuranVerse } from "../api/types";

type LocationState = {
  surahNumber?: number;
  fromVerse?: number;
  toVerse?: number;
  juz?: number;
} | null;

/** Arabic-Indic numerals for ayah markers (like House of Quran) */
function toArabicIndic(n: number): string {
  const digits = "٠١٢٣٤٥٦٧٨٩";
  return String(n)
    .split("")
    .map((d) => digits[Number(d)])
    .join("");
}

const STORAGE_PAUSE_KEY = "maison-coran-read-pause";
const STORAGE_ALIGN_KEY = "maison-coran-read-align";
const STORAGE_RECITER_KEY = "maison-coran-read-reciter";
const STORAGE_NIGHT_KEY = "maison-coran-read-night";
const STORAGE_TRANSLATION_KEY = "maison-coran-read-show-translation";
const STORAGE_TRANSLATION_ID_KEY = "maison-coran-read-translation-id";

function getStoredNightMode(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_NIGHT_KEY) === "1";
}

function setStoredNightMode(value: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_NIGHT_KEY, value ? "1" : "0");
}

function getStoredShowTranslation(): boolean {
  if (typeof window === "undefined") return true;
  const v = localStorage.getItem(STORAGE_TRANSLATION_KEY);
  return v === null ? true : v === "1";
}

function setStoredShowTranslation(value: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_TRANSLATION_KEY, value ? "1" : "0");
}

function getStoredTranslationId(): string {
  if (typeof window === "undefined") return "fr-hamidullah";
  const v = localStorage.getItem(STORAGE_TRANSLATION_ID_KEY);
  const valid = ["wo", "fr-hamidullah", "fr-montada", "en-sahih"];
  return v && valid.includes(v) ? v : "fr-hamidullah";
}

function setStoredTranslationId(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_TRANSLATION_ID_KEY, id);
}

function getStoredReciter(): string {
  if (typeof window === "undefined") return "abdul-rahman-al-sudais";
  const v = localStorage.getItem(STORAGE_RECITER_KEY);
  return v && RECITERS.some((r) => r.id === v) ? v : "abdul-rahman-al-sudais";
}

function setStoredReciter(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_RECITER_KEY, id);
}

function getStoredPause(): number {
  if (typeof window === "undefined") return 0;
  const v = localStorage.getItem(STORAGE_PAUSE_KEY);
  const n = v != null ? Number(v) : 0;
  return Number.isFinite(n) && PAUSE_OPTIONS.some((p) => p.value === n) ? n : 0;
}

function setStoredPause(value: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_PAUSE_KEY, String(value));
}

function getStoredAlign(): AlignId {
  if (typeof window === "undefined") return "center";
  const v = localStorage.getItem(STORAGE_ALIGN_KEY) as AlignId | null;
  return v && ALIGN_OPTIONS.some((a) => a.id === v) ? v : "center";
}

function setStoredAlign(value: AlignId): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_ALIGN_KEY, value);
}

const FALLBACK_VERSE = {
  arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  translation:
    "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.",
};

export function ReadScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  const surahNumber = state?.surahNumber ?? 1;
  const currentSurah = getSurahByNumber(surahNumber);
  const verseCount = currentSurah?.verseCount ?? 7;

  const [fromVerse, setFromVerse] = useState(() =>
    Math.min(state?.fromVerse ?? 1, verseCount),
  );
  const [toVerse, setToVerse] = useState(() =>
    Math.min(state?.toVerse ?? Math.min(7, verseCount), verseCount),
  );
  const [reciterId, setReciterId] = useState(() => getStoredReciter());
  const [translationId, setTranslationId] = useState(() => getStoredTranslationId());
  const [fontId, setFontId] = useState(() => getStoredArabicFont());
  const [pauseBetweenVerses, setPauseBetweenVerses] = useState(() =>
    getStoredPause(),
  );
  const [align, setAlign] = useState<AlignId>(() => getStoredAlign());
  const [nightMode, setNightMode] = useState(() => getStoredNightMode());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showTranslation, setShowTranslation] = useState(() => getStoredShowTranslation());
  const [hoveredVerse, setHoveredVerse] = useState<number | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const settingsRef = useRef<HTMLElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReplayOnReciterChangeRef = useRef(false);

  // Use clamped range for display and play (avoids out-of-range when surah has fewer verses)
  const clampedFrom = Math.min(fromVerse, verseCount);
  const clampedTo = Math.min(toVerse, verseCount);

  const reciter = RECITERS.find((r) => r.id === reciterId);
  const apiRecitationId = reciter?.apiRecitationId ?? 1;

  const { verses, loading, error, reload, getVerseAudioUrl } = useQuranFullSurah(
    surahNumber,
    {
      translationId: getTranslationApiId(translationId),
      audioRecitationId: apiRecitationId,
      wordByWord: true,
    },
  );

  const { playSingle, playQueue, playing, track, stop, toggle, hasActiveAudio } = useGlobalAudio();

  const bg = nightMode ? "bg-dark-bg" : "bg-cream";
  const fontFamily = getArabicFontFamily(fontId);
  const translationLabel = getTranslationLabel(translationId);

  const handlePlayVerse = (verse: QuranVerse) => {
    const url = getVerseAudioUrl(verse);
    if (url)
      playSingle(url, {
        surahName: currentSurah?.nameLatin ?? "",
        surahNumber,
        fromVerse: verse.verse_number,
        toVerse: verse.verse_number,
      });
  };

  const handlePlayRange = () => {
    const list = verses.filter(
      (v) => v.verse_number >= clampedFrom && v.verse_number <= clampedTo,
    );
    const urls = list.map((v) => getVerseAudioUrl(v)).filter(Boolean);
    if (urls.length) {
      playQueue(
        urls,
        {
          surahName: currentSurah?.nameLatin ?? "",
          surahNumber,
          fromVerse: clampedFrom,
          toVerse: clampedTo,
        },
        {
          pauseBetweenVerses: pauseBetweenVerses >= 0 ? pauseBetweenVerses : 0,
        },
      );
    }
  };

  // Tanzil-style: highlight only when track is for the current surah (strict sync)
  const currentPlayingVerse =
    track && track.surahNumber === surahNumber
      ? track.fromVerse + track.currentIndex
      : null;
  const isPlayingVerse = (verseNumber: number) =>
    currentPlayingVerse === verseNumber;

  const getVerseTranslation = (verseNumber: number) =>
    verses.find((v) => v.verse_number === verseNumber)?.translations?.[0]?.text?.trim() ?? "";

  const handleVersePointerEnter = (verseNumber: number, e: React.PointerEvent) => {
    const isTouch = e.pointerType === "touch";
    if (isTouch) {
      setHoveredVerse(verseNumber);
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      setHoverPos({ x: rect.left + rect.width / 2, y: rect.top });
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredVerse(verseNumber);
        setHoverPos({ x: e.clientX, y: e.clientY });
      }, 200);
    }
  };

  const handleVerseMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredVerse(null);
    setHoverPos(null);
  };

  const handleVersePointerMove = (e: React.PointerEvent) => {
    if (hoveredVerse != null && e.pointerType === "mouse")
      setHoverPos({ x: e.clientX, y: e.clientY });
  };

  const handleVerseFocus = (verseNumber: number, e: React.FocusEvent) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    setHoveredVerse(verseNumber);
    setHoverPos({ x: rect.left + rect.width / 2, y: rect.top });
  };

  // Replay with new reciter when reciter changes during playback
  useEffect(() => {
    if (!loading && verses.length > 0 && shouldReplayOnReciterChangeRef.current) {
      shouldReplayOnReciterChangeRef.current = false;
      const list = verses.filter(
        (v) => v.verse_number >= clampedFrom && v.verse_number <= clampedTo,
      );
      const urls = list.map((v) => getVerseAudioUrl(v)).filter(Boolean);
      if (urls.length) {
        playQueue(
          urls,
          {
            surahName: currentSurah?.nameLatin ?? "",
            surahNumber,
            fromVerse: clampedFrom,
            toVerse: clampedTo,
          },
          { pauseBetweenVerses: pauseBetweenVerses >= 0 ? pauseBetweenVerses : 0 },
        );
      }
    }
  }, [loading, verses, clampedFrom, clampedTo, getVerseAudioUrl, playQueue, surahNumber, currentSurah?.nameLatin, pauseBetweenVerses]);

  // Scroll translation and Arabic panels so the playing verse is in view (Tanzil-style)
  useEffect(() => {
    if (currentPlayingVerse == null) return;
    const sel = `[data-playing-verse="${currentPlayingVerse}"]`;
    const scrollable = (el: Element): HTMLElement | null => {
      let parent = el.parentElement;
      while (parent) {
        const { overflowY, overflow } = getComputedStyle(parent);
        const scrollableY = overflowY === "auto" || overflowY === "scroll" || overflow === "auto" || overflow === "scroll";
        if (scrollableY && parent.scrollHeight > parent.clientHeight) return parent;
        parent = parent.parentElement;
      }
      return null;
    };
    const run = () => {
      document.querySelectorAll(sel).forEach((el) => {
        const container = scrollable(el);
        if (container) {
          const elRect = (el as HTMLElement).getBoundingClientRect();
          const contRect = container.getBoundingClientRect();
          const scrollTop = container.scrollTop + (elRect.top - contRect.top) - contRect.height / 2 + elRect.height / 2;
          container.scrollTo({ top: Math.max(0, scrollTop), behavior: "smooth" });
        } else {
          (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    };
    const id = requestAnimationFrame(() => requestAnimationFrame(run));
    return () => cancelAnimationFrame(id);
  }, [currentPlayingVerse]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  // Lock body scroll when settings open
  useEffect(() => {
    if (settingsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [settingsOpen]);

  // Focus trap + Escape to close when settings open
  useEffect(() => {
    if (!settingsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSettingsOpen(false);
        return;
      }
      const el = settingsRef.current;
      if (!el || e.key !== "Tab") return;
      const focusables = el.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      const first = focusables[0] as HTMLElement | undefined;
      const last = focusables[focusables.length - 1] as HTMLElement | undefined;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const firstFocus = settingsRef.current?.querySelector('button, [href], input, select, [tabindex]:not([tabindex="-1"])') as HTMLElement | undefined;
    setTimeout(() => firstFocus?.focus(), 50);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [settingsOpen]);

  const alignClass =
    align === "center"
      ? "text-center"
      : align === "right"
        ? "text-right"
        : "text-justify";

  const selectCls = () =>
    `w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:ring-2 focus:ring-primary/30 focus:outline-none ${
      nightMode
        ? "bg-dark-surface border-dark-border text-dark-text"
        : "bg-white/80 border-sage/30 text-charcoal"
    }`;

  return (
    <div className={`min-h-screen ${bg} flex flex-col`}>
      {/* Minimal header — focus on content */}
      <header
        className={`sticky top-0 z-20 flex flex-wrap items-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 safe-top backdrop-blur-md ${
          nightMode ? "bg-dark-bg/95 border-b border-dark-border" : "bg-white/95 border-b border-sage/15"
        }`}
      >
        <button
          onClick={() => navigate("/")}
          className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl hover:bg-sage/20 transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${nightMode ? "text-dark-text" : ""}`}
          aria-label="Retour"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex items-center gap-1 min-w-0 flex-1 sm:flex-initial">
          <button
            type="button"
            onClick={() => surahNumber > 1 && navigate("/lire", { state: { surahNumber: surahNumber - 1 } })}
            disabled={surahNumber <= 1}
            className={`min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary/40 ${nightMode ? "hover:bg-dark-surface text-dark-text" : "hover:bg-sage/15 text-charcoal"}`}
            aria-label="Sourate précédente"
          >
            <ChevronLeft size={20} />
          </button>
          <ReadSurahPicker
            surahNumber={surahNumber}
            onSelect={(s) => navigate("/lire", { state: { surahNumber: s.number } })}
            nightMode={nightMode}
            className="min-w-0 flex-1 sm:flex-initial"
          />
          <button
            type="button"
            onClick={() => surahNumber < 114 && navigate("/lire", { state: { surahNumber: surahNumber + 1 } })}
            disabled={surahNumber >= 114}
            className={`min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary/40 ${nightMode ? "hover:bg-dark-surface text-dark-text" : "hover:bg-sage/15 text-charcoal"}`}
            aria-label="Sourate suivante"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <button
          type="button"
          onClick={
            hasActiveAudio && track?.surahNumber === surahNumber ? toggle : handlePlayRange
          }
          disabled={verses.length === 0}
          className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-cream active:scale-[0.98] min-h-[44px] shrink-0 ${
            playing && track?.surahNumber === surahNumber ? "" : "hover:shadow-lg hover:bg-primary/90"
          }`}
        >
          {hasActiveAudio && track?.surahNumber === surahNumber && playing ? (
            <>
              <Pause size={18} fill="currentColor" className="shrink-0" />
              <span className="hidden sm:inline">Pause</span>
            </>
          ) : (
            <>
              <Play size={18} fill="currentColor" className="shrink-0" />
              <span className="hidden sm:inline">{hasActiveAudio && track?.surahNumber === surahNumber ? "Reprendre" : "Lecture"}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${nightMode ? "hover:bg-dark-surface text-dark-text" : "hover:bg-sage/15 text-charcoal"}`}
          aria-label="Paramètres"
        >
          <Settings size={20} />
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !nightMode;
            setNightMode(next);
            setStoredNightMode(next);
          }}
          className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${nightMode ? "hover:bg-dark-surface text-dark-text" : "hover:bg-sage/15 text-charcoal"}`}
          aria-label={nightMode ? "Mode jour" : "Mode nuit"}
        >
          {nightMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {/* Settings panel */}
      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30"
            aria-hidden={false}
          >
            <div
              className="absolute inset-0 bg-dark-bg/60 backdrop-blur-sm"
              onClick={() => setSettingsOpen(false)}
              aria-hidden
            />
            <motion.aside
              ref={settingsRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className={`absolute right-0 top-0 bottom-0 w-full max-w-[100%] sm:max-w-sm flex flex-col shadow-2xl ${nightMode ? "bg-dark-bg" : "bg-cream"}`}
            >
          <div className="flex items-center justify-between p-4 border-b border-dark-border">
            <h2 className={`font-heading text-lg font-semibold ${nightMode ? "text-dark-text" : "text-charcoal"}`}>Paramètres</h2>
            <button onClick={() => setSettingsOpen(false)} className={`p-2 rounded-xl ${nightMode ? "hover:bg-dark-surface text-dark-text" : "hover:bg-sage/20 text-charcoal"}`} aria-label="Fermer">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {currentSurah && (
              <section>
                <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${nightMode ? "text-dark-muted" : "text-charcoal/50"}`}>Lecture</h3>
                <div className="space-y-3">
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { from: 1, to: 7, label: "1–7" },
                      { from: 1, to: verseCount, label: "Sourate complète" },
                    ].map(({ from, to, label }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => { setFromVerse(from); setToVerse(to); }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          clampedFrom === from && clampedTo === to ? "bg-primary text-cream" : nightMode ? "bg-dark-surface text-dark-text hover:bg-dark-surface-elevated" : "bg-white/80 text-charcoal hover:bg-sage/15"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <VerseRangePicker surah={currentSurah} from={clampedFrom} to={clampedTo} onFromChange={setFromVerse} onToChange={setToVerse} dark={nightMode} />
                </div>
              </section>
            )}
            <section>
              <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${nightMode ? "text-dark-muted" : "text-charcoal/50"}`}>Audio</h3>
              <div className="space-y-3">
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${nightMode ? "text-dark-text/90" : "text-charcoal/70"}`}>Récitateur</label>
              <select
          value={reciterId}
          onChange={(e) => {
            const id = e.target.value;
            if (hasActiveAudio && track?.surahNumber === surahNumber) {
              shouldReplayOnReciterChangeRef.current = true;
              stop();
            }
            setReciterId(id);
            setStoredReciter(id);
          }}
          aria-label="Récitateur"
          title="Choisir le récitateur pour l’audio"
          className={selectCls()}
        >
          {RECITERS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${nightMode ? "text-dark-text/90" : "text-charcoal/70"}`}>Pause entre versets</label>
              <select value={pauseBetweenVerses} onChange={(e) => { const v = Number(e.target.value); setPauseBetweenVerses(v); setStoredPause(v); }} className={selectCls()}>
                {PAUSE_OPTIONS.map((p) => <option key={p.id} value={p.value}>{p.label}</option>)}
              </select>
            </div>
              </div>
            </section>
            <section>
              <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${nightMode ? "text-dark-muted" : "text-charcoal/50"}`}>Affichage</h3>
              <div className="space-y-3">
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${nightMode ? "text-dark-text/90" : "text-charcoal/70"}`}>Traduction</label>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-2 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={showTranslation}
                    onChange={(e) => {
                      const v = e.target.checked;
                      setShowTranslation(v);
                      setStoredShowTranslation(v);
                    }}
                    className="rounded border-sage/40 text-primary focus:ring-primary/30"
                  />
                  <span className={nightMode ? "text-dark-text" : "text-charcoal/80"}>Afficher</span>
                </label>
                <TranslationLanguagePicker
                  value={translationId}
                  onChange={(id) => {
                    setTranslationId(id);
                    setStoredTranslationId(id);
                  }}
                  nightMode={nightMode}
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${nightMode ? "text-dark-text/90" : "text-charcoal/70"}`}>Police arabe</label>
              <select
          value={fontId}
          onChange={(e) => {
            const v = e.target.value;
            setFontId(v);
            setStoredArabicFont(v);
          }}
          className={selectCls()}
        >
          {ARABIC_FONT_OPTIONS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${nightMode ? "text-dark-text/90" : "text-charcoal/70"}`}>Alignement</label>
              <select
          value={align}
          onChange={(e) => {
            const v = e.target.value as AlignId;
            setAlign(v);
            setStoredAlign(v);
          }}
          className={selectCls()}
        >
          {ALIGN_OPTIONS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
            </div>
              </div>
            </section>
          </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {loading && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 py-24 px-6">
            <div className="relative">
              <div className={`w-14 h-14 rounded-full border-2 ${nightMode ? "border-dark-border" : "border-sage/40"}`} />
              <Loader2 className="absolute inset-0 m-auto animate-spin text-primary" size={28} strokeWidth={2.5} />
            </div>
            <div className="text-center space-y-1">
              <p className={`font-medium ${nightMode ? "text-dark-text" : "text-charcoal"}`}>Chargement du Coran…</p>
              <p className={`text-sm ${nightMode ? "text-dark-muted" : "text-charcoal/60"}`}>
                {currentSurah?.nameLatin ?? "Sourate"}
              </p>
            </div>
          </div>
        )}
        {error && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 py-24 px-6">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${nightMode ? "bg-dark-surface" : "bg-sage/30"}`}>
              <RotateCcw size={28} className={nightMode ? "text-dark-muted" : "text-charcoal/70"} />
            </div>
            <div className="text-center space-y-2">
              <p className={`font-medium ${nightMode ? "text-dark-text" : "text-charcoal"}`}>Texte indisponible</p>
              <p className={`text-sm max-w-xs ${nightMode ? "text-dark-muted" : "text-charcoal/60"}`}>
                Vérifiez votre connexion ou réessayez plus tard.
              </p>
              <button
                type="button"
                onClick={() => reload()}
                className={`mt-4 px-6 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                  nightMode
                    ? "bg-dark-surface text-dark-text hover:bg-dark-surface-elevated border border-dark-border"
                    : "bg-primary text-cream hover:bg-primary/90"
                }`}
              >
                Réessayer
              </button>
            </div>
          </div>
        )}
        {!loading && !error && verses.length > 0 && (
          <>
            {showTranslation && (
              <section
                className={`w-full lg:w-[42%] lg:min-w-0 shrink-0 flex flex-col overflow-hidden border-b lg:border-b-0 lg:border-r ${nightMode ? "bg-dark-surface border-dark-border/80" : "bg-cream/70 border-sage/20"}`}
                dir="ltr"
              >
                {/* Sticky header — compact language chips */}
                <div
                  className={`sticky top-0 z-10 shrink-0 flex items-center justify-between gap-2 px-4 py-3 border-b ${nightMode ? "bg-dark-surface border-dark-border" : "bg-cream/90 border-sage/20 backdrop-blur-sm"}`}
                >
                  <span className={`text-xs font-medium ${nightMode ? "text-dark-muted" : "text-charcoal/50"}`}>
                    Traduction
                  </span>
                  <TranslationLanguagePicker
                    value={translationId}
                    onChange={(id) => {
                      setTranslationId(id);
                      setStoredTranslationId(id);
                    }}
                    nightMode={nightMode}
                    compact
                  />
                </div>
                {/* Verse list — simple, scannable */}
                <div className="flex-1 overflow-y-auto overscroll-contain">
                  <div className="mx-auto max-w-xl px-4 py-4 pb-[calc(6rem+env(safe-area-inset-bottom))] space-y-1">
                    {verses.map((verse) => {
                      const translationText = verse.translations?.[0]?.text?.trim();
                      const playing = isPlayingVerse(verse.verse_number);
                      return (
                        <button
                          key={verse.verse_key}
                          type="button"
                          data-playing-verse={verse.verse_number}
                          onClick={() => handlePlayVerse(verse)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") e.preventDefault();
                          }}
                          className={`w-full text-left flex gap-3 items-start py-3 px-3 -mx-1 rounded-lg transition-colors touch-manipulation group ${
                            playing
                              ? nightMode ? "bg-primary/20" : "bg-primary/10"
                              : nightMode ? "hover:bg-dark-surface-elevated/50" : "hover:bg-sage/15"
                          }`}
                        >
                          <span
                            className={`shrink-0 w-6 text-sm font-semibold tabular-nums ${
                              playing ? "text-gold" : nightMode ? "text-dark-muted" : "text-charcoal/60"
                            }`}
                          >
                            {toArabicIndic(verse.verse_number)}
                          </span>
                          <p
                            className={`flex-1 text-[15px] leading-relaxed min-w-0 ${
                              playing ? "text-gold font-medium" : nightMode ? "text-dark-text" : "text-charcoal"
                            }`}
                          >
                            {translationText || "—"}
                          </p>
                          <Volume2
                            size={16}
                            className={`shrink-0 mt-0.5 opacity-60 group-hover:opacity-100 transition-opacity ${
                              playing ? "text-gold opacity-100" : nightMode ? "text-dark-muted" : "text-charcoal/50"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Translation tooltip — hover (desktop) or tap (mobile) */}
            {hoveredVerse != null && getVerseTranslation(hoveredVerse) && hoverPos && !showTranslation && (
              <div
                className="fixed z-50 pointer-events-none max-w-sm transition-opacity duration-200"
                style={{
                  left: Math.min(Math.max(hoverPos.x - 120, 12), window.innerWidth - 280),
                  top: Math.max(hoverPos.y - 100, 12),
                }}
              >
                <div
                  className={`rounded-xl px-4 py-3 shadow-xl border backdrop-blur-md ${
                    nightMode
                      ? "bg-dark-surface-elevated border-primary/40 text-dark-text"
                      : "bg-white/95 border-sage/30 text-charcoal"
                  }`}
                >
                  <p className="text-xs font-semibold mb-1.5 opacity-80">
                    {translationLabel} ({hoveredVerse})
                  </p>
                  <p className="text-sm leading-relaxed">
                    {getVerseTranslation(hoveredVerse)}
                  </p>
                </div>
              </div>
            )}

            {/* Arabic — centered, focus */}
            <section
              className={`flex-1 min-w-0 overflow-y-auto overflow-x-hidden overscroll-contain ${getArabicFontClass(fontId)} ${nightMode ? "bg-dark-bg" : "bg-sage/5"}`}
              dir="rtl"
            >
              <div className="mx-auto max-w-3xl px-4 sm:px-6 md:px-10 py-6 sm:py-8 md:py-12 pb-24 pb-[calc(6rem+env(safe-area-inset-bottom))]">
                <h2
                  className={`text-2xl md:text-3xl mb-8 md:mb-10 text-center ${nightMode ? "text-dark-text" : "text-primary"}`}
                  style={{ fontFamily }}
                >
                  {currentSurah?.nameArabic ?? "سورة الفاتحة"}
                </h2>
                <div
                  className={`text-2xl md:text-3xl lg:text-4xl leading-[2.2] ${alignClass} ${
                    nightMode ? "text-dark-text" : "text-primary"
                  }`}
                  style={{ fontFamily }}
                >
                  {verses.map((verse, index) => {
                    const arabicText =
                      verse.text_uthmani ?? FALLBACK_VERSE.arabic;
                    const playing = isPlayingVerse(verse.verse_number);
                    return (
                      <span
                        key={verse.verse_key}
                        data-playing-verse={verse.verse_number}
                        onClick={(e) => {
                          handlePlayVerse(verse);
                          if (!showTranslation && getVerseTranslation(verse.verse_number)) {
                            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                            setHoveredVerse(verse.verse_number);
                            setHoverPos({ x: rect.left + rect.width / 2, y: rect.top });
                          }
                        }}
                        onPointerEnter={(e) => handleVersePointerEnter(verse.verse_number, e)}
                        onMouseLeave={handleVerseMouseLeave}
                        onPointerMove={handleVersePointerMove}
                        onFocus={(e) => handleVerseFocus(verse.verse_number, e)}
                        onBlur={handleVerseMouseLeave}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handlePlayVerse(verse);
                          }
                        }}
                        className={`inline align-baseline cursor-pointer rounded-xl px-2.5 py-1.5 -mx-1 transition-all duration-200 active:scale-[0.98] relative group/verse ${
                          playing
                            ? "text-gold font-semibold"
                            : "hover:text-gold/90"
                        }`}
                      >
                        {/* Full verse in one block so the font renders with proper Arabic joining */}
                        <span className="inline" style={{ fontFamily }}>
                          {arabicText}
                        </span>
                        {index < verses.length - 1 && (
                          <span
                            className={`inline-flex items-center justify-center min-w-7 h-7 px-1 rounded-full text-[0.85em] font-semibold mx-2 select-none transition-colors ${
                              playing
                                ? "text-gold"
                                : nightMode
                                  ? "text-dark-muted group-hover/verse:text-gold/90"
                                  : "text-primary/70 group-hover/verse:text-gold/90"
                            }`}
                            style={{ fontFamily }}
                            aria-hidden
                          >
                            {toArabicIndic(verse.verse_number)}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
