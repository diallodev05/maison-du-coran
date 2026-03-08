import { motion } from 'framer-motion';
import { BookOpen, Clock, Flame, Hash } from 'lucide-react';
import { ProgressRing } from '../components/ui/ProgressRing';
import { Card } from '../components/ui/Card';

const stats = [
  { label: 'Versets mémorisés', value: '24', icon: BookOpen, color: 'text-primary' },
  { label: 'Temps d\'apprentissage', value: '12h', icon: Clock, color: 'text-sage' },
  { label: 'Jours de série', value: '7', icon: Flame, color: 'text-gold' },
  { label: 'Juz complétés', value: '0.5', icon: Hash, color: 'text-charcoal' },
];

// Simple bar data for weekly activity
const weekData = [40, 65, 45, 80, 70, 90, 55];
const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

export function ProgressScreen() {
  return (
    <div className="min-h-screen bg-cream bg-pattern">
      <div className="px-4 sm:px-5 md:px-8 lg:px-10 xl:px-12 pt-6 md:pt-8 lg:pt-10 pb-8 md:pb-10 safe-top max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        <header className="mb-6 md:mb-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold text-charcoal">Progrès</h1>
          <p className="text-sm text-charcoal/60 mt-0.5">Ton activité et ta mémorisation.</p>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-8 md:mb-10"
        >
          <div className="text-center">
            <ProgressRing progress={42} size={120} strokeWidth={10} />
            <p className="mt-3 text-sm font-medium text-primary">Juz 1</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8 md:mb-10 lg:grid-cols-4">
          {stats.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card variant="elevated" className="flex items-center gap-3">
                <span className={`p-2 rounded-card bg-sage/20 ${item.color}`}>
                  <item.icon size={20} />
                </span>
                <div>
                  <p className="text-lg font-semibold text-charcoal">{item.value}</p>
                  <p className="text-xs text-charcoal/60">{item.label}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card variant="elevated">
            <p className="text-sm font-medium text-charcoal/70 mb-4">Activité cette semaine</p>
            <div className="flex items-end justify-between gap-1 sm:gap-2 h-24">
              {weekData.map((h, i) => (
                <div key={days[i]} className="flex-1 flex flex-col items-center justify-end min-w-0">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                    className="w-full max-w-[28px] sm:max-w-[32px] rounded-t bg-primary/30 min-h-[8px]"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-2 mt-2">
              {days.map((d) => (
                <span key={d} className="flex-1 text-center text-xs text-charcoal/50">
                  {d}
                </span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
