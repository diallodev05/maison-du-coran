import type { LucideIcon } from 'lucide-react';
import { BookOpen, Headphones, BookMarked, BarChart3 } from 'lucide-react';

export const NAV_ITEMS: { to: string; icon: LucideIcon; label: string; end?: boolean }[] = [
  { to: '/', icon: BookOpen, label: 'Accueil', end: true },
  { to: '/ecouter', icon: Headphones, label: 'Écouter' },
  { to: '/memoriser', icon: BookMarked, label: 'Mémoriser' },
  { to: '/progres', icon: BarChart3, label: 'Progrès' },
];
