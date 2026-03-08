import { motion } from 'framer-motion';
import {
  BookOpen,
  Headphones,
  BookMarked,
  BarChart3,
  ChevronRight,
  GraduationCap,
  Mic2,
  Mail,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { ProgressRing } from '../components/ui/ProgressRing';
import { useNavigate } from 'react-router-dom';
import { JUZ_LIST } from '../data/juz';
import { getSurahByNumber } from '../data/surahs';
import { SURAHS } from '../data/surahs';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

/** House of Quran–style hero: Bismillah + tagline */
const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ';

export function HomeScreen() {
  const navigate = useNavigate();
  const userName = 'Abdullah';
  const progress = 42;
  const lastSurah = 'Al-Baqarah';
  const lastAyah = 'Ayah 143';

  const handleJuzSelect = (juzNumber: number) => {
    const juz = JUZ_LIST[juzNumber - 1];
    const firstSurah = getSurahByNumber(juz?.surahNumbers[0]);
    if (firstSurah) {
      navigate('/lire', { state: { surahNumber: firstSurah.number, fromVerse: 1, juz: juzNumber } });
    }
  };

  return (
    <div className="min-h-screen bg-pattern bg-cream">
      <div className="px-4 sm:px-5 md:px-8 lg:px-10 xl:px-12 pt-6 md:pt-8 lg:pt-10 pb-8 md:pb-10 safe-top max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto">
        {/* Hero — House of Quran style: Bismillah + tagline */}
        <motion.header
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8 md:mb-10"
        >
          <p className="font-arabic text-2xl md:text-3xl lg:text-4xl text-primary mb-3 md:mb-4">
            {BISMILLAH}
          </p>
          <p className="font-body text-sm md:text-base text-charcoal/65 mb-1">
            As-salamu alaykum{userName ? `, ${userName}` : ''}
          </p>
          <h1 className="font-heading text-xl md:text-2xl font-semibold text-charcoal max-w-xl mx-auto tracking-tight">
            Récitation mot à mot · Mémorisation (Hifz) · Pour tous
          </h1>
        </motion.header>

        {/* Progress + Continue — contextual for returning vs new users */}
        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-4 mb-8 md:mb-10"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.div variants={item} className="flex-1 min-w-0">
              <div className="flex items-center gap-4 md:gap-6 p-4 md:p-5 rounded-2xl bg-white/80 border border-sage/20 shadow-soft min-h-[88px]">
                <ProgressRing progress={progress} size={72} strokeWidth={8} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-charcoal/60">Ton progrès</p>
                  <p className="text-base md:text-lg font-semibold text-primary">
                    {progress > 0 ? `${progress}% · Juz 1` : 'Commencer'}
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={item} className="flex-1 min-w-0">
              <Card
                onClick={() => navigate('/lire', { state: { surahNumber: progress > 0 ? 2 : 1 } })}
                variant="elevated"
                className="flex items-center justify-between gap-3 h-full min-h-[88px] active:scale-[0.99] touch-manipulation"
                aria-label={progress > 0 ? `Reprendre ${lastSurah}, ${lastAyah}` : 'Commencer la lecture'}
              >
                <div className="min-w-0 flex-1 py-1">
                  <p className="text-xs text-charcoal/60">
                    {progress > 0 ? 'Reprendre' : 'Commencer'}
                  </p>
                  <p className="font-semibold text-primary truncate">
                    {progress > 0 ? lastSurah : 'Al-Fatiha'}
                  </p>
                  <p className="text-xs text-charcoal/70">
                    {progress > 0 ? lastAyah : 'Sourate 1'}
                  </p>
                </div>
                <ChevronRight className="text-sage shrink-0" size={22} aria-hidden />
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* Two main programs — HoQ: "Word by word reciter" & "Memorization tool" */}
        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-5 mb-8 md:mb-10"
        >
          <h2 className="font-heading text-sm font-semibold text-charcoal/70 uppercase tracking-widest">
            Programmes
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
            {/* Word-by-word Quran reciter / teacher — HoQ first block */}
            <motion.div variants={item}>
              <Card
                onClick={() => navigate('/lire?mode=word')}
                variant="elevated"
                className="overflow-hidden border-primary/25 hover:border-primary/40 hover:shadow-card transition-all text-left h-full active:scale-[0.99] touch-manipulation"
                aria-label="Récitation mot à mot — Lire et écouter le Coran avec traduction"
              >
                <div className="flex gap-4 md:gap-5">
                  <span className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Mic2 className="text-primary" size={26} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading font-semibold text-charcoal mb-1 text-base">
                      Récitation mot à mot
                    </h3>
                    <p className="text-xs text-charcoal/60 mb-3">
                      Clique sur un mot ou un verset pour l’écouter. Répète, pauses, traduction.
                    </p>
                    <ul className="text-xs text-charcoal/70 space-y-0.5">
                      <li>· Traduction (FR, EN…)</li>
                      <li>· Mot ou verset entier au clic</li>
                      <li>· Idéal tajweed et lecture</li>
                    </ul>
                  </div>
                  <ChevronRight className="text-sage shrink-0 self-center" size={20} />
                </div>
              </Card>
            </motion.div>

            {/* Memorization tool (Hifz)  */}
            <motion.div variants={item}>
              <Card
                onClick={() => navigate('/memoriser')}
                variant="elevated"
                className="overflow-hidden border-gold/30 hover:border-gold/50 hover:shadow-card transition-all text-left h-full active:scale-[0.99] touch-manipulation"
                aria-label="Mémorisation Hifz — Choisir sourate et versets, mode Test"
              >
                <div className="flex gap-4 md:gap-5">
                  <span className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gold/20 flex items-center justify-center">
                    <GraduationCap className="text-charcoal" size={26} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading font-semibold text-charcoal mb-1 text-base">
                      Mémorisation (Hifz)
                    </h3>
                    <p className="text-xs text-charcoal/60 mb-3">
                      Choisis sourate et versets (De–À), lance la lecture. Mode Test, enchaîner les versets.
                    </p>
                    <ul className="text-xs text-charcoal/70 space-y-0.5">
                      <li>· Plus de 15 récitateurs</li>
                      <li>· Texte masqué après x répétitions</li>
                      <li>· 1 → 2 → 1,2 → 3…</li>
                    </ul>
                  </div>
                  <ChevronRight className="text-sage shrink-0 self-center" size={20} />
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* Accès rapide — Lire, Écouter, Mémoriser, Progrès */}
        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-3 mb-8 md:mb-10"
        >
          <h2 className="font-heading text-sm font-semibold text-charcoal/70 uppercase tracking-widest">
            Accès rapide
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { to: '/lire', icon: BookOpen, label: 'Lire', sub: 'Mushaf · 114', state: undefined },
              { to: '/ecouter', icon: Headphones, label: 'Écouter', sub: 'De–À · Récitateur', state: undefined },
              { to: '/memoriser', icon: BookMarked, label: 'Mémoriser', sub: 'Hifz', state: undefined },
              { to: '/progres', icon: BarChart3, label: 'Progrès', sub: 'Stats', state: undefined },
            ].map(({ to, icon: Icon, label, sub, state }) => (
              <motion.div key={to} variants={item}>
                <Card
                  onClick={() => navigate(to, { state })}
                  variant="elevated"
                  className="flex flex-col gap-2 min-h-[88px] min-w-0 active:scale-[0.99] touch-manipulation"
                  aria-label={`${label} — ${sub}`}
                >
                  <span className="p-2 rounded-lg bg-sage/20 text-primary w-fit" aria-hidden>
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <span className="font-medium text-charcoal block text-sm">{label}</span>
                    <span className="text-xs text-charcoal/60">{sub}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Parcourir par Juz — HoQ: surah selection, From–To */}
        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-3 mb-8 md:mb-10"
        >
          <h2 className="font-heading text-sm font-semibold text-charcoal/70 uppercase tracking-widest">
            Parcourir par Juz
          </h2>
          <p className="text-sm text-charcoal/70 -mt-1">
            Choisis un Juz (1–30) pour lire ou écouter.
          </p>
          <motion.div variants={item}>
            <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
              {JUZ_LIST.map((juz) => {
                const firstSurah = getSurahByNumber(juz.surahNumbers[0]);
                return (
                  <Card
                    key={juz.number}
                    onClick={() => handleJuzSelect(juz.number)}
                    className="text-center py-3 min-h-[52px] min-w-0 cursor-pointer hover:border-primary/30 hover:bg-white/90 active:scale-[0.98] transition-colors flex flex-col justify-center touch-manipulation"
                    aria-label={`Juz ${juz.number} — ${firstSurah?.nameLatin ?? ''}`}
                  >
                    <span className="block font-arabic text-primary text-sm">{juz.labelArabic}</span>
                    <span className="block text-xs text-charcoal/70 mt-0.5">
                      {juz.number} · {firstSurah?.nameLatin ?? ''}
                    </span>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        </motion.section>

        {/* Parcourir par Sourate — 114 sourates */}
        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-3 mb-8 md:mb-10"
        >
          <h2 className="font-heading text-sm font-semibold text-charcoal/70 uppercase tracking-widest">
            Parcourir par Sourate
          </h2>
          <p className="text-sm text-charcoal/70 -mt-1">
            114 sourates — lire, écouter ou mémoriser.
          </p>
          <motion.div variants={item}>
            <Card variant="elevated" className="p-0 overflow-hidden">
              <div className="max-h-[220px] overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1 p-2 touch-pan-y overscroll-contain">
                {SURAHS.slice(0, 24).map((s) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => navigate('/lire', { state: { surahNumber: s.number } })}
                    className="text-left py-2.5 px-3 min-h-[44px] rounded-lg hover:bg-sage/20 active:bg-sage/25 transition-colors flex items-center gap-2 touch-manipulation"
                    aria-label={`Sourate ${s.number} — ${s.nameLatin}`}
                  >
                    <span className="text-xs font-arabic text-primary/80 w-6">{s.nameArabic}</span>
                    <span className="text-sm font-medium text-charcoal truncate">
                      {s.number}. {s.nameLatin}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => navigate('/lire')}
                className="w-full py-3 min-h-[44px] text-sm font-medium text-primary border-t border-sage/20 hover:bg-sage/10 active:bg-sage/15 transition-colors touch-manipulation"
                aria-label="Voir toutes les 114 sourates"
              >
                Voir toutes les 114 sourates →
              </button>
            </Card>
          </motion.div>
        </motion.section>

        {/* Footer — HoQ: How to use, About, Contact */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="pt-6 pb-4 md:pb-6 border-t border-sage/25 flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-body text-xs text-charcoal/60 safe-bottom"
        >
          <a
            href="mailto:contact@maisonducoran.fr"
            className="flex items-center gap-1.5 hover:text-primary transition-colors py-2 min-h-[44px] touch-manipulation"
            aria-label="Nous contacter par email"
          >
            <Mail size={14} />
            Nous contacter
          </a>
          <span className="text-charcoal/40">© Maison du Coran Digital</span>
        </motion.footer>
      </div>
    </div>
  );
}
