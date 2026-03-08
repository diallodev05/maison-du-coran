import { useState } from 'react';
import { ChevronDown, ChevronRight, Settings2, BookOpen, GraduationCap, Type } from 'lucide-react';
import {
  PLAY_MODES,
  PAUSE_OPTIONS,
  PRACTICE_LEVELS,
  ALIGN_OPTIONS,
  REPEAT_COUNTS,
  VERSES_PER_PAGE_OPTIONS,
} from '../../data/playOptions';
import {
  MEMORIZATION_MODES,
  STAGE_REPETITION_COUNTS,
  HIDE_TEXT_AFTER_OPTIONS,
} from '../../data/memorizationOptions';
import { RECITERS } from '../../data/reciters';
import { TRANSLATIONS } from '../../data/translations';
import { ARABIC_FONT_OPTIONS } from '../../utils/arabicFont';
import type { ReadingConfig } from '../../types/readingConfig';

interface ReadingOptionsPanelProps {
  config: ReadingConfig;
  onChange: (config: ReadingConfig) => void;
  surahVerseCount: number;
  dark?: boolean;
  className?: string;
}

function Section({
  title,
  icon: Icon,
  children,
  defaultOpen = true,
  dark,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  defaultOpen?: boolean;
  dark?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
      <div className={`border-b last:border-0 ${dark ? 'border-dark-border' : 'border-sage/20'}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-2 py-3 px-3 text-left font-medium text-sm ${
          dark ? 'text-dark-text' : 'text-charcoal'
        }`}
      >
        {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        {Icon && <Icon size={16} className="opacity-70" />}
        <span>{title}</span>
      </button>
      {open && <div className="pb-3 px-3 space-y-3">{children}</div>}
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
  dark,
  valueLabel,
  numeric,
}: {
  label: string;
  value: string | number;
  options: { id: string; label: string }[] | readonly number[];
  onChange: (v: string | number) => void;
  dark?: boolean;
  valueLabel?: (v: string) => string;
  numeric?: boolean;
}) {
  const opts = typeof options[0] === 'number' ? (options as number[]).map((n) => ({ id: String(n), label: String(n) })) : (options as { id: string; label: string }[]);
  return (
    <div>
      <label className={`block text-xs font-medium mb-1 ${dark ? 'text-dark-muted' : 'text-charcoal/70'}`}>
        {label}
      </label>
      <select
        value={String(value)}
        onChange={(e) => {
          const v = e.target.value;
          onChange(numeric ? Number(v) : v);
        }}
        className={`w-full rounded-lg border text-sm py-1.5 px-2 ${
          dark ? 'bg-dark-surface border-dark-border text-dark-text' : 'bg-white border-sage/30 text-charcoal'
        }`}
      >
        {opts.map((o) => (
          <option key={o.id} value={o.id}>
            {valueLabel ? valueLabel(o.id) : o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function RadioGroup<T extends string>({
  label,
  value,
  options,
  onChange,
  dark,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
  dark?: boolean;
}) {
  return (
    <div>
      <span className={`block text-xs font-medium mb-2 ${dark ? 'text-dark-muted' : 'text-charcoal/70'}`}>
        {label}
      </span>
      <div className="space-y-1.5">
        {options.map((o) => (
          <label
            key={o.id}
            className={`flex items-center gap-2 cursor-pointer text-sm ${
              dark ? 'text-dark-text' : 'text-charcoal'
            }`}
          >
            <input
              type="radio"
              name={label}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="rounded-full border-sage text-primary"
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
  dark,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  dark?: boolean;
}) {
  return (
    <label className={`flex items-center justify-between gap-2 cursor-pointer text-sm ${dark ? 'text-dark-text' : 'text-charcoal'}`}>
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-sage/40'}`}
      >
        <span
          className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform"
          style={{ transform: checked ? 'translateX(1rem)' : 'translateX(0)' }}
        />
      </button>
    </label>
  );
}

export function ReadingOptionsPanel({
  config,
  onChange,
  surahVerseCount,
  dark = false,
  className = '',
}: ReadingOptionsPanelProps) {
  const update = (partial: Partial<ReadingConfig>) => onChange({ ...config, ...partial });

  return (
    <div
      className={`overflow-y-auto ${dark ? 'bg-dark-surface-elevated text-dark-text' : 'bg-white/95'} rounded-xl border ${dark ? 'border-dark-border' : 'border-sage/20'} shadow-card ${className}`}
    >
      <div className="sticky top-0 z-10 flex items-center gap-2 py-3 px-3 border-b border-sage/20 bg-inherit">
        <Settings2 size={18} />
        <span className="font-semibold text-sm">Paramètres de lecture</span>
      </div>

      <div className="p-2">
        {/* Lecture: récitateur, traduction, mode lecture, répétitions, pause, pratique, affichage */}
        <Section title="Lecture" icon={BookOpen} dark={dark}>
          <Select
            label="Récitateur"
            value={config.reciterId}
            options={RECITERS.map((r) => ({ id: r.id, label: r.name }))}
            onChange={(v) => update({ reciterId: String(v) })}
            dark={dark}
          />
          <Select
            label="Traduction"
            value={config.translationId}
            options={TRANSLATIONS.slice(0, 12).map((t) => ({
              id: t.id,
              label: `${t.languageName}: ${t.translatorName}`,
            }))}
            onChange={(v) => update({ translationId: String(v) })}
            dark={dark}
          />
          <RadioGroup
            label="Mode lecture"
            value={config.playMode}
            options={PLAY_MODES.map((m) => ({ id: m.id, label: m.label }))}
            onChange={(v) => update({ playMode: v })}
            dark={dark}
          />
          <div className="grid grid-cols-3 gap-2">
            <Select label="Rép. mot" value={config.repeatWord} options={REPEAT_COUNTS.slice(0, 10)} onChange={(v) => update({ repeatWord: Number(v) })} dark={dark} numeric />
            <Select label="Rép. verset" value={config.repeatVerse} options={REPEAT_COUNTS.slice(0, 10)} onChange={(v) => update({ repeatVerse: Number(v) })} dark={dark} numeric />
            <Select label="Rép. sélection" value={config.repeatSelection} options={REPEAT_COUNTS.slice(0, 10)} onChange={(v) => update({ repeatSelection: Number(v) })} dark={dark} numeric />
          </div>
          <Select
            label="Pause entre versets"
            value={config.pauseBetweenVerses}
            options={PAUSE_OPTIONS.map((p) => ({ id: String(p.value), label: p.label }))}
            onChange={(v) => update({ pauseBetweenVerses: Number(v) })}
            dark={dark}
            numeric
          />
          <Select
            label="Pratique / niveau"
            value={config.practiceLevelId}
            options={PRACTICE_LEVELS.map((p) => ({ id: p.id, label: p.label }))}
            onChange={(v) => update({ practiceLevelId: String(v) })}
            dark={dark}
          />
          <Toggle
            label="Lecture auto sourate suivante"
            checked={config.autoPlayNextSurah}
            onChange={(v) => update({ autoPlayNextSurah: v })}
            dark={dark}
          />
        </Section>

        {/* Affichage */}
        <Section title="Affichage" icon={Type} defaultOpen={false} dark={dark}>
          <Toggle label="Afficher traduction" checked={config.showTranslation} onChange={(v) => update({ showTranslation: v })} dark={dark} />
          <Toggle label="Afficher texte Coran" checked={config.showQuran} onChange={(v) => update({ showQuran: v })} dark={dark} />
          <Select
            label="Alignement"
            value={config.align}
            options={ALIGN_OPTIONS.map((a) => ({ id: a.id, label: a.label }))}
            onChange={(v) => update({ align: v as 'center' | 'right' | 'justify' })}
            dark={dark}
          />
          <Select
            label="Police arabe"
            value={config.fontId}
            options={ARABIC_FONT_OPTIONS.map((f) => ({ id: f.id, label: f.label }))}
            onChange={(v) => update({ fontId: String(v) })}
            dark={dark}
          />
          <Select label="Versets / page" value={config.versesPerPage} options={[...VERSES_PER_PAGE_OPTIONS]} onChange={(v) => update({ versesPerPage: Number(v) })} dark={dark} numeric />
        </Section>

        {/* Outil mémorisation */}
        <Section title="Outil mémorisation" icon={GraduationCap} defaultOpen={false} dark={dark}>
          <Toggle
            label="Activer l'outil mémorisation"
            checked={config.memorizationToolEnabled}
            onChange={(v) => update({ memorizationToolEnabled: v })}
            dark={dark}
          />
          {config.memorizationToolEnabled && (
            <>
              <RadioGroup
                label="Mode"
                value={config.memorizationMode}
                options={MEMORIZATION_MODES.map((m) => ({ id: m.id, label: m.label }))}
                onChange={(v) => update({ memorizationMode: v })}
                dark={dark}
              />
              <Select label="Répéter Test/Réviser" value={config.repeatTestReview} options={[1, 2, 3, 4, 5]} onChange={(v) => update({ repeatTestReview: Number(v) })} dark={dark} numeric />
              <div className="grid grid-cols-2 gap-2">
                <Select label="De verset" value={config.fromVerse} options={Array.from({ length: surahVerseCount }, (_, i) => i + 1)} onChange={(v) => update({ fromVerse: Number(v) })} dark={dark} numeric />
                <Select label="À verset" value={config.toVerse} options={Array.from({ length: surahVerseCount }, (_, i) => i + 1)} onChange={(v) => update({ toVerse: Number(v) })} dark={dark} numeric />
              </div>
              <Toggle
                label="Lecture auto plage suivante"
                checked={config.autoPlayNextRange}
                onChange={(v) => update({ autoPlayNextRange: v })}
                dark={dark}
              />
              <Select label="1- Répéter verset" value={config.stageRepeatVerse} options={STAGE_REPETITION_COUNTS.slice(0, 15)} onChange={(v) => update({ stageRepeatVerse: Number(v) })} dark={dark} numeric />
              <Select label="2- Répéter plage active" value={config.stageRepeatActiveRange} options={STAGE_REPETITION_COUNTS.slice(0, 10)} onChange={(v) => update({ stageRepeatActiveRange: Number(v) })} dark={dark} numeric />
              <Select
                label="Masquer texte après"
                value={config.hideTextAfterRepeats}
                options={HIDE_TEXT_AFTER_OPTIONS.map((h) => ({ id: String(h.value), label: h.label }))}
                onChange={(v) => update({ hideTextAfterRepeats: Number(v) })}
                dark={dark}
                numeric
              />
            </>
          )}
        </Section>
      </div>
    </div>
  );
}
