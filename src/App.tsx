import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenId, IMAGES } from './types';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import VitalityScreen from './components/VitalityScreen';
import WaterScreen from './components/WaterScreen';
import KekiScreen from './components/KekiScreen';
import EatsScreen from './components/EatsScreen';
import { StoryModal, StoreFinderModal, DeliveryModal, BookingModal } from './components/Modals';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('vitality');
  const [transitionType, setTransitionType] = useState<'push' | 'none'>('push');

  // Interactive Overlays
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isStoreFinderOpen, setIsStoreFinderOpen] = useState(false);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Automatically scroll to top on screen change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentScreen]);

  const handleNavigate = (screen: ScreenId, type: 'push' | 'none') => {
    setTransitionType(type);
    setCurrentScreen(screen);
  };

  // Define transition motion configuration based on spec types
  const pageVariants = {
    initial: (type: 'push' | 'none') => ({
      opacity: 0,
      x: type === 'push' ? 60 : 0,
      y: type === 'none' ? 0 : 0,
    }),
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
    },
    exit: (type: 'push' | 'none') => ({
      opacity: 0,
      x: type === 'push' ? -60 : 0,
      y: type === 'none' ? 0 : 0,
    }),
  };

  const getAppStyle = () => {
    switch (currentScreen) {
      case 'eats':
        return 'bg-[#1b120f] text-[#f4dfc6]';
      case 'keki':
        return 'bg-[#290207] text-[#fff6f6]';
      case 'water':
        return 'bg-[#f0f9ff] text-slate-800';
      case 'vitality':
      default:
        return 'bg-[#f7f9fb] text-[#191c1e]';
    }
  };

  const getFooterStyle = () => {
    switch (currentScreen) {
      case 'eats':
        return 'bg-[#130b08] border-orange-500/10 text-amber-100/40';
      case 'keki':
        return 'bg-[#1f0105] border-[#e28a2b]/10 text-amber-100/40';
      case 'water':
        return 'bg-[#e0f2fe] border-sky-400/10 text-sky-800/60';
      case 'vitality':
      default:
        return 'bg-[#eceef0] border-[#bdc9cb]/40 text-slate-500';
    }
  };

  const getFabStyle = () => {
    if (currentScreen === 'keki') {
      return 'bg-[#e28a2b] text-[#290207] hover:bg-yellow-500';
    }
    return 'bg-[#0284c7] text-white hover:bg-[#0369a1]';
  };

  const appStyle = getAppStyle();
  const footerStyle = getFooterStyle();
  const fabStyle = getFabStyle();

  return (
    <div className={`min-h-screen flex flex-col justify-between font-sans transition-colors duration-300 ${appStyle}`}>
      {/* Top App Header */}
      <Header
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onOpenStoreFinder={() => setIsStoreFinderOpen(true)}
      />

      {/* Main Viewport Container */}
      <main className="flex-grow pt-16 pb-24 overflow-x-hidden relative">
        <AnimatePresence mode="wait" custom={transitionType}>
          <motion.div
            key={currentScreen}
            custom={transitionType}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: transitionType === 'none' ? 0 : 0.4, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            {currentScreen === 'vitality' && (
              <VitalityScreen
                currentScreen={currentScreen}
                onNavigate={handleNavigate}
                onOpenStory={() => setIsStoryOpen(true)}
                onOpenStoreFinder={() => setIsStoreFinderOpen(true)}
              />
            )}
            {currentScreen === 'water' && (
              <WaterScreen
                currentScreen={currentScreen}
                onNavigate={handleNavigate}
                onOrderDelivery={() => setIsDeliveryOpen(true)}
              />
            )}
            {currentScreen === 'keki' && (
              <KekiScreen
                currentScreen={currentScreen}
                onNavigate={handleNavigate}
                onOpenBooking={() => setIsBookingOpen(true)}
              />
            )}
            {currentScreen === 'eats' && (
              <EatsScreen
                currentScreen={currentScreen}
                onNavigate={handleNavigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Shared Footer with adaptive layout */}
      <footer className={`w-full py-16 px-6 border-t flex flex-col items-center space-y-6 pb-32 transition-colors duration-300 ${footerStyle}`}>
        <div className="h-12 mb-2 flex items-center">
          <img
            alt="Taji Brand Logo"
            className={`h-full w-auto object-contain transition-all ${
              currentScreen === 'eats' || currentScreen === 'keki' ? 'grayscale opacity-75 brightness-150' : 'grayscale opacity-60'
            }`}
            src={IMAGES.logo}
          />
        </div>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          <button
            onClick={() => setIsStoryOpen(true)}
            className="font-body-md text-xs uppercase tracking-widest hover:text-orange-400 transition-colors cursor-pointer"
          >
            Our Story
          </button>
          <button
            onClick={() => handleNavigate('water', 'push')}
            className="font-body-md text-xs uppercase tracking-widest hover:text-orange-400 transition-colors cursor-pointer"
          >
            Water Purity
          </button>
          <button
            onClick={() => handleNavigate('keki', 'push')}
            className="font-body-md text-xs uppercase tracking-widest hover:text-orange-400 transition-colors cursor-pointer"
          >
            The Bakery
          </button>
          <button
            onClick={() => setIsStoreFinderOpen(true)}
            className="font-body-md text-xs uppercase tracking-widest hover:text-orange-400 transition-colors cursor-pointer"
          >
            Boutiques
          </button>
        </nav>
        <p className="font-caption text-xs text-center opacity-60">
          © 2026 Taji Group. Refined Vitality. Cool, Pure and Fresh!
        </p>
      </footer>

      {/* Floating Action Button (Cart / Bespoke Consulting) - displayed beautifully on Keki / Water pages */}
      {(currentScreen === 'keki' || currentScreen === 'water') && (
        <button
          onClick={() => {
            if (currentScreen === 'keki') {
              setIsBookingOpen(true);
            } else {
              setIsDeliveryOpen(true);
            }
          }}
          className={`fixed right-6 bottom-24 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 cursor-pointer ${fabStyle}`}
          title={currentScreen === 'keki' ? 'Bespoke Celebration Registry' : 'Order Quick Delivery'}
        >
          <span className="material-symbols-outlined text-2xl">
            {currentScreen === 'keki' ? 'shopping_cart' : 'local_shipping'}
          </span>
        </button>
      )}

      {/* Bottom Nav Bar (XPath selectors embedded correctly inside) */}
      <BottomNav
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onOpenStoreFinder={() => setIsStoreFinderOpen(true)}
      />

      {/* Modals and forms overlays */}
      <StoryModal isOpen={isStoryOpen} onClose={() => setIsStoryOpen(false)} />
      <StoreFinderModal isOpen={isStoreFinderOpen} onClose={() => setIsStoreFinderOpen(false)} />
      <DeliveryModal isOpen={isDeliveryOpen} onClose={() => setIsDeliveryOpen(false)} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
