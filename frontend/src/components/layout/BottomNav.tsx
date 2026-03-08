import { NavLink } from 'react-router-dom';
import { BookOpen, Headphones, BookMarked, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/', icon: BookOpen, label: 'Lire' },
  { to: '/ecouter', icon: Headphones, label: 'Écouter' },
  { to: '/memoriser', icon: BookMarked, label: 'Mémoriser' },
  { to: '/progres', icon: BarChart3, label: 'Progrès' },
];

export function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-sage/25 safe-bottom z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2 md:max-w-2xl">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[44px] rounded-card transition-colors ${
                isActive ? 'text-primary' : 'text-charcoal/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <motion.span
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                </motion.span>
                <span className="text-xs font-medium font-body">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
