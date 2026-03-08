import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Heart, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';

const slides = [
  {
    icon: BookOpen,
    title: 'Apprendre le Coran',
    subtitle: 'Lis, écoute et mémorise à ton rythme.',
  },
  {
    icon: Heart,
    title: 'Calme et sérénité',
    subtitle: 'Une interface simple et apaisante pour te concentrer.',
  },
  {
    icon: Sparkles,
    title: 'Suis ton progrès',
    subtitle: 'Révisions, séries et objectifs pour rester motivé.',
  },
];

export function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [showLogin, setShowLogin] = useState(false);

  if (showLogin) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 safe-top safe-bottom">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-sm md:max-w-md space-y-5 md:space-y-6"
        >
          <h1 className="font-heading text-2xl md:text-3xl font-semibold text-primary text-center tracking-tight">Connexion</h1>
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-card border border-sage/40 bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full rounded-card border border-sage/40 bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <Button fullWidth size="lg">Se connecter</Button>
          <Button fullWidth variant="secondary" size="lg">
            Continuer avec Google
          </Button>
          <p className="text-center text-sm text-charcoal/60">
            Pas de compte ? <button className="text-primary font-medium">S'inscrire</button>
          </p>
        </motion.div>
      </div>
    );
  }

  const SlideIcon = slides[step].icon;

  return (
    <div className="min-h-screen bg-cream bg-pattern flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 lg:px-16 pt-12 md:pt-16 safe-top">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-md md:max-w-lg"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 md:mb-8">
              <SlideIcon className="text-primary" size={40} />
            </div>
            <h2 className="font-heading text-xl md:text-2xl lg:text-3xl font-semibold text-charcoal mb-2 md:mb-3 tracking-tight">{slides[step].title}</h2>
            <p className="text-charcoal/70 text-base md:text-lg">{slides[step].subtitle}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 mt-12 md:mt-16">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`h-2 rounded-full transition-all ${
                i === step ? 'w-6 bg-primary' : 'w-2 bg-sage/40'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6 md:p-8 lg:p-10 safe-bottom max-w-md mx-auto w-full">
        {step < slides.length - 1 ? (
          <Button fullWidth size="lg" onClick={() => setStep(step + 1)}>
            Suivant
          </Button>
        ) : (
          <Button fullWidth size="lg" onClick={() => setShowLogin(true)}>
            Commencer
          </Button>
        )}
      </div>
    </div>
  );
}
