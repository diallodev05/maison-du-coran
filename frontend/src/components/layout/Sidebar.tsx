import { NavLink } from 'react-router-dom';
import { BookOpen, Headphones, BookMarked, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/', icon: BookOpen, label: 'Lire' },
  { to: '/ecouter', icon: Headphones, label: 'Écouter' },
  { to: '/memoriser', icon: BookMarked, label: 'Mémoriser' },
  { to: '/progres', icon: BarChart3, label: 'Progrès' },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0 fixed left-0 top-0 bottom-0 z-40 bg-white/95 backdrop-blur-lg border-r border-sage/25 safe-top safe-bottom">
      <div className="p-6 border-b border-sage/25">
        <p className="text-lg font-arabic text-primary">السلام عليكم</p>
        <p className="font-heading text-sm font-semibold text-charcoal mt-0.5 tracking-tight">Maison du Coran</p>
      </div>
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                isActive ? 'bg-primary text-cream' : 'text-charcoal/70 hover:bg-sage/20 hover:text-charcoal'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <motion.span animate={{ scale: isActive ? 1.05 : 1 }} transition={{ type: 'spring', stiffness: 400 }}>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </motion.span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
