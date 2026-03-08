import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Sun, Moon, ArrowLeft, Loader2, Play, Settings, X, RotateCcw } from "lucide-react";
import { getSurahByNumber, SURAHS } from "../data/surahs";
import { useQuranFullSurah } from "../hooks/useQuranFullSurah";
import { useGlobalAudio } from "../contexts/AudioContext";
import { getArabicFontFamily } from "../utils/arabicFont";
import { TRANSLATION_IDS } from "../api/config";
import { RECITERS } from "../data/reciters";
import { PAUSE_OPTIONS, ALIGN_OPTIONS } from "../data/playOptions";
import { VerseRangePicker } from "../components/quran/VerseRangePicker";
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

function getStoredReciter(): string {
  if (typeof window === "undefined") return "abdul-basit";
  const v = localStorage.getItem(STORAGE_RECITER_KEY);
  return v && RECITERS.some((r) => r.id === v) ? v : "abdul-basit";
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

function getTranslationApiId(id: string): number {
  return id === "en-sahih" ? TRANSLATION_IDS.en : TRANSLATION_IDS.fr;
}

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
  const [translationId, setTranslationId] = useState("fr-hamidullah");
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

  const { playSingle, playQueue, playing, track } = useGlobalAudio();

  const bg = nightMode ? "bg-charcoal" : "bg-cream";
  const fontFamily = getArabicFontFamily(fontId);
  const translationLabel =
    translationId === "en-sahih" ? "Translation" : "Traduction";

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

  const handleVerseMouseEnter = (verseNumber: number, e: React.MouseEvent) => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredVerse(verseNumber);
      setHoverPos({ x: e.clientX, y: e.clientY });
    }, 200);
  };

  const handleVerseMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredVerse(null);
    setHoverPos(null);
  };

  const handleVerseMouseMove = (e: React.MouseEvent) => {
    if (hoveredVerse != null) setHoverPos({ x: e.clientX, y: e.clientY });
  };

  const handleVerseFocus = (verseNumber: number, e: React.FocusEvent) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    setHoveredVerse(verseNumber);
    setHoverPos({ x: rect.left + rect.width / 2, y: rect.top });
  };

  // Scroll translation and Arabic panels so the playing verse is in view (Tanzil-style)
  useEffect(() => {
    if (currentPlayingVerse == null) return;
    const sel = `[data-playing-verse="${currentPlayingVerse}"]`;
    document.querySelectorAll(sel).forEach((el) => {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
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
        ? "bg-charcoal/60 border-sage/30 text-cream"
        : "bg-white/80 border-sage/30 text-charcoal"
    }`;

  return (
    <div className={`min-h-screen ${bg} flex flex-col`}>
      {/* Minimal header — focus on content */}
      <header
        className={`sticky top-0 z-20 flex items-center gap-3 px-4 md:px-6 py-3 safe-top backdrop-blur-md ${
          nightMode ? "bg-charcoal/95 border-b border-sage/10" : "bg-white/95 border-b border-sage/15"
        }`}
      >
        <button
          onClick={() => navigate("/")}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl hover:bg-sage/20 transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
          aria-label="Retour"
        >
          <ArrowLeft size={20} className={nightMode ? "text-cream" : ""} />
        </button>

        <select
          value={surahNumber}
          onChange={(e) =>
            navigate("/lire", {
              state: { surahNumber: Number(e.target.value) },
            })
          }
          className={`rounded-xl border text-sm py-2 px-4 max-w-[200px] focus:ring-2 focus:ring-primary/30 focus:outline-none transition-colors ${
            nightMode
              ? "bg-charcoal/50 border-sage/30 text-cream"
              : "bg-white/90 border-sage/25 text-charcoal"
          }`}
        >
          {SURAHS.map((s) => (
            <option key={s.number} value={s.number}>
              {s.number}. {s.nameLatin}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handlePlayRange}
          disabled={verses.length === 0}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-cream active:scale-[0.98] ${
            playing ? "" : "hover:shadow-lg hover:bg-primary/90"
          }`}
        >
          <Play size={18} fill="currentColor" className="shrink-0" />
          {playing ? "En cours…" : "Lecture"}
        </button>

        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${nightMode ? "hover:bg-sage/20 text-cream" : "hover:bg-sage/15 text-charcoal"}`}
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
          className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${nightMode ? "hover:bg-sage/20 text-cream" : "hover:bg-sage/15 text-charcoal"}`}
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
              className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
              onClick={() => setSettingsOpen(false)}
              aria-hidden
            />
            <motion.aside
              ref={settingsRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className={`absolute right-0 top-0 bottom-0 w-full max-w-sm flex flex-col shadow-2xl ${nightMode ? "bg-charcoal" : "bg-cream"}`}
            >
          <div className="flex items-center justify-between p-4 border-b border-sage/20">
            <h2 className={`font-heading text-lg font-semibold ${nightMode ? "text-cream" : "text-charcoal"}`}>Paramètres</h2>
            <button onClick={() => setSettingsOpen(false)} className={`p-2 rounded-xl ${nightMode ? "hover:bg-sage/20 text-cream" : "hover:bg-sage/20 text-charcoal"}`} aria-label="Fermer">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {currentSurah && (
              <div>
                <label className={`block text-sm font-medium mb-2 ${nightMode ? "text-cream/80" : "text-charcoal/70"}`}>Plage de versets</label>
                <VerseRangePicker surah={currentSurah} from={clampedFrom} to={clampedTo} onFromChange={setFromVerse} onToChange={setToVerse} dark={nightMode} />
              </div>
            )}
            <div>
              <label className={`block text-sm font-medium mb-2 ${nightMode ? "text-cream/80" : "text-charcoal/70"}`}>Récitateur</label>
              <select
          value={reciterId}
          onChange={(e) => {
            const id = e.target.value;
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
              {r.apiRecitationId == null ? " (audio non dispo)" : ""}
            </option>
          ))}
        </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${nightMode ? "text-cream/80" : "text-charcoal/70"}`}>Pause entre versets</label>
              <select value={pauseBetweenVerses} onChange={(e) => { const v = Number(e.target.value); setPauseBetweenVerses(v); setStoredPause(v); }} className={selectCls()}>
                {PAUSE_OPTIONS.map((p) => <option key={p.id} value={p.value}>{p.label}</option>)}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${nightMode ? "text-cream/80" : "text-charcoal/70"}`}>Traduction</label>
              <div className="flex gap-3 items-center">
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
                  <span className={nightMode ? "text-cream/90" : "text-charcoal/80"}>Afficher</span>
                </label>
                <select
          value={translationId}
          onChange={(e) => setTranslationId(e.target.value)}
          className={`flex-1 ${selectCls()}`}
        >
          <option value="fr-hamidullah">Français</option>
          <option value="en-sahih">English</option>
        </select>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${nightMode ? "text-cream/80" : "text-charcoal/70"}`}>Police arabe</label>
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
              <label className={`block text-sm font-medium mb-2 ${nightMode ? "text-cream/80" : "text-charcoal/70"}`}>Alignement</label>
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
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {loading && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 py-24 px-6">
            <div className="relative">
              <div className={`w-14 h-14 rounded-full border-2 ${nightMode ? "border-sage/30" : "border-sage/40"}`} />
              <Loader2 className="absolute inset-0 m-auto animate-spin text-primary" size={28} strokeWidth={2.5} />
            </div>
            <div className="text-center space-y-1">
              <p className={`font-medium ${nightMode ? "text-cream" : "text-charcoal"}`}>Chargement du Coran…</p>
              <p className={`text-sm ${nightMode ? "text-cream/60" : "text-charcoal/60"}`}>
                {currentSurah?.nameLatin ?? "Sourate"}
              </p>
            </div>
          </div>
        )}
        {error && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 py-24 px-6">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${nightMode ? "bg-sage/20" : "bg-sage/30"}`}>
              <RotateCcw size={28} className={nightMode ? "text-cream/70" : "text-charcoal/70"} />
            </div>
            <div className="text-center space-y-2">
              <p className={`font-medium ${nightMode ? "text-cream" : "text-charcoal"}`}>Texte indisponible</p>
              <p className={`text-sm max-w-xs ${nightMode ? "text-cream/60" : "text-charcoal/60"}`}>
                Vérifiez votre connexion ou réessayez plus tard.
              </p>
              <button
                type="button"
                onClick={() => reload()}
                className={`mt-4 px-6 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                  nightMode
                    ? "bg-sage/30 text-cream hover:bg-sage/40"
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
                className={`w-full lg:w-[42%] lg:min-w-0 shrink-0 overflow-y-auto border-b lg:border-b-0 lg:border-r ${nightMode ? "bg-charcoal/50 border-sage/10" : "bg-cream/80 border-sage/15"}`}
                dir="ltr"
              >
                <div className="mx-auto max-w-xl px-6 py-8 pb-24">
                  <h2 className={`text-xs font-semibold uppercase tracking-wider mb-6 ${nightMode ? "text-cream/50" : "text-charcoal/50"}`}>
                    {translationLabel}
                  </h2>
                  <div className="space-y-5">
                    {verses.map((verse) => {
                      const translationText = verse.translations?.[0]?.text?.trim();
                      const playing = isPlayingVerse(verse.verse_number);
                      return (
                        <div
                          key={verse.verse_key}
                          data-playing-verse={verse.verse_number}
                          onClick={() => handlePlayVerse(verse)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handlePlayVerse(verse);
                            }
                          }}
                          className="flex gap-4 items-start rounded-2xl p-4 cursor-pointer transition-all duration-200 active:scale-[0.99] group"
                        >
                          <span
                            className={`text-lg font-semibold shrink-0 w-8 transition-colors ${
                              playing ? "text-gold" : nightMode ? "text-cream/60 group-hover:text-primary-light" : "text-primary/80 group-hover:text-primary-light"
                            }`}
                          >
                            {toArabicIndic(verse.verse_number)}
                          </span>
                          <p
                            className={`flex-1 text-base leading-relaxed transition-colors ${
                              playing ? "text-gold" : nightMode ? "text-cream/90 group-hover:text-primary-light" : "text-charcoal/85 group-hover:text-primary-light"
                            }`}
                          >
                            {translationText || "—"}
                          </p>
                          <Volume2
                            size={18}
                            className={`shrink-0 mt-0.5 transition-colors ${playing ? "text-gold" : nightMode ? "text-cream/50 group-hover:text-primary-light" : "text-charcoal/40 group-hover:text-primary-light"}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Translation tooltip — Tanzil-style: show on hover */}
            {hoveredVerse != null && getVerseTranslation(hoveredVerse) && hoverPos && (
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
                      ? "bg-charcoal/95 border-primary/40 text-cream"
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
              className={`flex-1 min-w-0 overflow-y-auto ${getArabicFontClass(fontId)} ${nightMode ? "bg-charcoal" : "bg-sage/5"}`}
              dir="rtl"
            >
              <div className="mx-auto max-w-3xl px-6 md:px-10 py-8 md:py-12 pb-24">
                <h2
                  className={`text-2xl md:text-3xl mb-8 md:mb-10 text-center ${nightMode ? "text-cream" : "text-primary"}`}
                  style={{ fontFamily }}
                >
                  {currentSurah?.nameArabic ?? "سورة الفاتحة"}
                </h2>
                <div
                  className={`text-2xl md:text-3xl lg:text-4xl leading-[2.2] ${alignClass} ${
                    nightMode ? "text-cream" : "text-primary"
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
                        onClick={() => handlePlayVerse(verse)}
                        onMouseEnter={(e) => handleVerseMouseEnter(verse.verse_number, e)}
                        onMouseLeave={handleVerseMouseLeave}
                        onMouseMove={handleVerseMouseMove}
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
                                  ? "text-cream/70 group-hover/verse:text-gold/90"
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
