import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { SURAHS, type Surah } from '../../data/surahs';

interface SurahSelectorProps {
  value: Surah | null;
  onSelect: (surah: Surah) => void;
  placeholder?: string;
  className?: string;
}

export function SurahSelector({ value, onSelect, placeholder = 'Choisir une sourate', className = '' }: SurahSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return SURAHS;
    const q = search.toLowerCase();
    return SURAHS.filter(
      (s) =>
        s.nameLatin.toLowerCase().includes(q) ||
        s.number.toString().includes(q) ||
        s.nameArabic.includes(search)
    );
  }, [search]);

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full rounded-xl border border-sage/40 bg-white px-4 py-3 min-h-[44px] text-left text-charcoal flex items-center justify-between gap-2 hover:border-sage/60 transition-colors"
      >
        <span className={value ? 'font-medium' : 'text-charcoal/50'}>
          {value ? `${value.number}. ${value.nameLatin} (${value.verseCount} versets)` : placeholder}
        </span>
        <span className="text-sage text-sm">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <>
          <div className="absolute top-full left-0 right-0 mt-1 rounded-xl border border-sage/30 bg-white shadow-card z-50 max-h-[min(70vh,280px)] flex flex-col overflow-hidden">
            <div className="p-2 border-b border-sage/20 flex items-center gap-2">
              <Search size={18} className="text-charcoal/50 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="flex-1 min-w-0 py-2 px-2 rounded-lg border-0 bg-cream/50 text-charcoal placeholder:text-charcoal/40 focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="overflow-y-auto flex-1 min-h-0">
              {filtered.map((s) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => {
                    onSelect(s);
                    setOpen(false);
                    setSearch('');
                  }}
                  className={`w-full px-4 py-3 text-left flex items-center justify-between gap-2 hover:bg-sage/10 transition-colors ${
                    value?.number === s.number ? 'bg-primary/10 text-primary' : ''
                  }`}
                >
                  <span className="font-arabic text-primary/80">{s.nameArabic}</span>
                  <span className="text-sm text-charcoal/70">
                    {s.number}. {s.nameLatin} · {s.verseCount}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div
            className="fixed inset-0 z-40"
            aria-hidden
            onClick={() => setOpen(false)}
          />
        </>
      )}
    </div>
  );
}
