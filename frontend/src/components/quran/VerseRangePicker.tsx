import type { Surah } from '../../data/surahs';

interface VerseRangePickerProps {
  surah: Surah | null;
  from: number;
  to: number;
  onFromChange: (n: number) => void;
  onToChange: (n: number) => void;
  className?: string;
  dark?: boolean;
}

export function VerseRangePicker({
  surah,
  from,
  to,
  onFromChange,
  onToChange,
  className = '',
  dark = false,
}: VerseRangePickerProps) {
  const max = surah?.verseCount ?? 1;
  const fromValid = Math.min(Math.max(1, from), max);
  const toValid = Math.min(Math.max(fromValid, to), max);
  const labelCls = dark ? 'text-dark-muted' : 'text-charcoal/70';
  const inputCls = dark
    ? 'w-full rounded-xl border border-dark-border bg-dark-surface px-4 py-2.5 min-h-[44px] text-dark-text placeholder-dark-muted/60 focus:ring-2 focus:ring-primary/30 focus:border-primary'
    : 'w-full rounded-xl border border-sage/40 bg-white px-4 py-2.5 min-h-[44px] text-charcoal focus:ring-2 focus:ring-primary/20 focus:border-primary';
  const hintCls = dark ? 'text-dark-muted' : 'text-charcoal/60';

  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      <div>
        <label className={`block text-sm font-medium mb-1 ${labelCls}`}>De (verset)</label>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={max}
          value={fromValid}
          onChange={(e) => {
            const v = Math.min(max, Math.max(1, Number(e.target.value) || 1));
            onFromChange(v);
            if (toValid < v) onToChange(v);
          }}
          className={inputCls}
        />
      </div>
      <div>
        <label className={`block text-sm font-medium mb-1 ${labelCls}`}>À (verset)</label>
        <input
          type="number"
          inputMode="numeric"
          min={fromValid}
          max={max}
          value={toValid}
          onChange={(e) => onToChange(Math.min(max, Math.max(fromValid, Number(e.target.value) || fromValid)))}
          className={inputCls}
        />
      </div>
      {surah && (
        <p className={`col-span-2 text-xs ${hintCls}`}>
          {surah.nameLatin} : 1–{max} versets
        </p>
      )}
    </div>
  );
}
