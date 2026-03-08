import { JUZ_LIST } from '../../data/juz';
import { getSurahByNumber } from '../../data/surahs';

interface JuzSelectorProps {
  value: number | null;
  onSelect: (juzNumber: number) => void;
  className?: string;
}

export function JuzSelector({ value, onSelect, className = '' }: JuzSelectorProps) {
  return (
    <div className={className}>
      <p className="text-sm font-medium text-charcoal/70 mb-2">Parcourir par Juz (1–30)</p>
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
        {JUZ_LIST.map((juz) => {
          const firstSurah = getSurahByNumber(juz.surahNumbers[0]);
          const label = firstSurah ? firstSurah.nameLatin : `Juz ${juz.number}`;
          const isSelected = value === juz.number;
          return (
            <button
              key={juz.number}
              type="button"
              onClick={() => onSelect(juz.number)}
              className={`rounded-xl border-2 py-2.5 px-2 text-center text-sm font-medium transition-colors ${
                isSelected
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-sage/30 hover:border-sage/50 text-charcoal'
              }`}
              title={`Juz ${juz.number} · ${label}`}
            >
              <span className="block font-arabic text-xs text-primary/80">{juz.labelArabic}</span>
              <span className="block mt-0.5">{juz.number}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
