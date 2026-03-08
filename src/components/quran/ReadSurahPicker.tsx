import { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { SURAHS, getSurahByNumber, type Surah } from "../../data/surahs";

interface ReadSurahPickerProps {
  surahNumber: number;
  onSelect: (surah: Surah) => void;
  nightMode: boolean;
  className?: string;
}

export function ReadSurahPicker({
  surahNumber,
  onSelect,
  nightMode,
  className = "",
}: ReadSurahPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const currentSurah = getSurahByNumber(surahNumber);

  const filtered = useMemo(() => {
    if (!search.trim()) return SURAHS;
    const q = search.toLowerCase();
    return SURAHS.filter(
      (s) =>
        s.nameLatin.toLowerCase().includes(q) ||
        s.number.toString().includes(q) ||
        s.nameArabic.includes(search),
    );
  }, [search]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    setTimeout(() => document.addEventListener("click", onClickOutside), 0);
    return () => document.removeEventListener("click", onClickOutside);
  }, [open]);

  const btnCls = nightMode
    ? "bg-dark-surface border-dark-border text-dark-text hover:bg-dark-surface-elevated"
    : "bg-white/90 border-sage/25 text-charcoal hover:bg-white";

  const dropdownCls = nightMode
    ? "bg-dark-surface-elevated border-dark-border text-dark-text"
    : "bg-white border-sage/20 text-charcoal";

  const inputCls = nightMode
    ? "bg-dark-surface border-dark-border text-dark-text placeholder-dark-muted/60"
    : "bg-cream/50 border-sage/20 text-charcoal placeholder-charcoal/40";

  const itemCls = (selected: boolean) =>
    nightMode
      ? `hover:bg-dark-surface ${selected ? "bg-primary/25 text-gold" : ""}`
      : `hover:bg-sage/10 ${selected ? "bg-primary/10 text-primary" : ""}`;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors min-w-[120px] sm:min-w-[140px] max-w-[200px] justify-between ${btnCls}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">
          {currentSurah ? `${currentSurah.number}. ${currentSurah.nameLatin}` : "Sourate"}
        </span>
        <ChevronDown size={16} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className={`absolute top-full left-0 mt-1 rounded-xl border shadow-xl z-50 w-[calc(100vw-2rem)] min-w-[260px] max-w-[320px] max-h-[70vh] sm:max-h-[320px] flex flex-col overflow-hidden ${dropdownCls}`}
          role="listbox"
        >
          <div className={`p-2 border-b flex items-center gap-2 ${nightMode ? "border-dark-border" : "border-sage/20"}`}>
            <Search size={18} className="shrink-0 opacity-60" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher (nom, n°)..."
              className={`flex-1 min-w-0 py-2 px-3 rounded-lg border text-sm focus:ring-2 focus:ring-primary/30 focus:outline-none ${inputCls}`}
              autoFocus
            />
          </div>
          <div className="overflow-y-auto flex-1 min-h-0 max-h-[240px]">
            {filtered.map((s) => (
              <button
                key={s.number}
                type="button"
                onClick={() => {
                  onSelect(s);
                  setOpen(false);
                  setSearch("");
                }}
                className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors text-sm ${itemCls(
                  s.number === surahNumber,
                )}`}
                role="option"
                aria-selected={s.number === surahNumber}
              >
                <span className="font-arabic text-base">{s.nameArabic}</span>
                <span className="text-xs opacity-70">
                  {s.number}. {s.nameLatin} · {s.verseCount}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
