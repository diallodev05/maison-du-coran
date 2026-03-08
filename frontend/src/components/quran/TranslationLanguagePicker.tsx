import { READ_TRANSLATION_OPTIONS } from "../../api/config";

interface TranslationLanguagePickerProps {
  value: string;
  onChange: (id: string) => void;
  nightMode?: boolean;
  compact?: boolean;
  className?: string;
}

export function TranslationLanguagePicker({
  value,
  onChange,
  nightMode = false,
  compact = false,
  className = "",
}: TranslationLanguagePickerProps) {
  return (
    <div
      className={`flex gap-1 ${className}`}
      role="tablist"
      aria-label="Choisir la langue de traduction"
    >
      {READ_TRANSLATION_OPTIONS.map((opt) => {
        const isActive = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Traduction en ${opt.label}`}
            onClick={() => onChange(opt.id)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors touch-manipulation min-h-[32px] ${
              isActive
                ? "bg-primary text-cream"
                : nightMode
                  ? "text-dark-muted hover:bg-dark-surface hover:text-dark-text"
                  : "text-charcoal/60 hover:bg-sage/20 hover:text-charcoal"
            }`}
          >
            {compact ? opt.labelShort : opt.label}
          </button>
        );
      })}
    </div>
  );
}
