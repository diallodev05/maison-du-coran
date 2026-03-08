import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from './navConfig';

export function BottomNav() {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-sage/25 z-50 pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] safe-area-pb"
      aria-label="Navigation principale"
    >
      <div className="flex justify-around items-center h-16 min-h-[64px] max-w-lg mx-auto px-2 md:max-w-2xl">
        {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 min-w-[72px] min-h-[48px] rounded-xl transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-inset focus-visible:outline-none ${
                isActive ? 'text-primary' : 'text-charcoal/55 active:bg-sage/10'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative flex flex-col items-center">
                  <motion.span
                    animate={{ scale: isActive ? 1.05 : 1 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} aria-hidden />
                  </motion.span>
                  {isActive && (
                    <span
                      className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full bg-primary"
                      aria-hidden
                    />
                  )}
                </span>
                <span className="text-[11px] sm:text-xs font-medium font-body">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
