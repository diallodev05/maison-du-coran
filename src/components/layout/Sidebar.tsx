import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from './navConfig';

export function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside
      className="hidden lg:flex flex-col w-56 xl:w-64 shrink-0 fixed left-0 top-0 bottom-0 z-40 bg-white/95 backdrop-blur-lg border-r border-sage/25 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]"
      aria-label="Navigation principale"
    >
      <button
        type="button"
        onClick={() => navigate('/')}
        className="w-full p-6 border-b border-sage/25 text-left hover:bg-sage/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-inset focus-visible:outline-none rounded-none"
        aria-label="Retour à l'accueil — Maison du Coran"
      >
        <p className="text-lg font-arabic text-primary">السلام عليكم</p>
        <p className="font-heading text-sm font-semibold text-charcoal mt-0.5 tracking-tight">Maison du Coran</p>
      </button>
      <nav className="flex-1 p-4 flex flex-col gap-1" aria-label="Menu principal">
        {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-inset focus-visible:outline-none ${
                isActive
                  ? 'bg-primary text-cream'
                  : 'text-charcoal/70 hover:bg-sage/20 hover:text-charcoal'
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
