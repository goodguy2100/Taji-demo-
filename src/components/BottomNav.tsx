import React from 'react';
import { ScreenId } from '../types';

interface BottomNavProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId, transition: 'push' | 'none') => void;
  onOpenStoreFinder: () => void;
}

export default function BottomNav({ currentScreen, onNavigate, onOpenStoreFinder }: BottomNavProps) {
  // Identify which button should be marked active based on currentScreen
  const isWaterActive = currentScreen === 'water';
  const isKekiActive = currentScreen === 'keki';
  const isEatsActive = currentScreen === 'eats';

  const getNavStyle = () => {
    switch (currentScreen) {
      case 'eats':
        return {
          navClass: 'bg-[#150d0a]/95 border-t border-orange-500/15 text-[#f4dfc6] shadow-[0_-8px_30px_rgba(26,17,14,0.5)]',
          activeClass: 'text-orange-400 bg-orange-500/15 font-semibold py-1.5 px-4 rounded-full',
          inactiveClass: 'text-[#f4dfc6]/60 hover:text-[#f4dfc6]',
        };
      case 'keki':
        return {
          navClass: 'bg-[#35050c]/95 border-t border-[#e28a2b]/25 text-[#f6e8cc] shadow-[0_-8px_30px_rgba(59,6,15,0.5)]',
          activeClass: 'text-[#e28a2b] bg-[#e28a2b]/15 font-semibold py-1.5 px-4 rounded-full border border-[#e28a2b]/30',
          inactiveClass: 'text-[#f6e8cc]/60 hover:text-[#f6e8cc]',
        };
      case 'water':
        return {
          navClass: 'bg-[#f0f9ff]/95 border-t border-[#38bdf8]/25 text-[#0369a1] shadow-[0_-8px_30px_rgba(14,165,233,0.1)]',
          activeClass: 'text-[#0284c7] bg-[#38bdf8]/15 font-semibold py-1.5 px-4 rounded-full',
          inactiveClass: 'text-[#0369a1]/60 hover:text-[#0369a1]',
        };
      case 'vitality':
      default:
        return {
          navClass: 'bg-white/95 border-t border-black/5 text-[#006672] shadow-[0_-8px_30px_rgba(0,0,0,0.06)]',
          activeClass: 'text-primary bg-primary-container/10 font-semibold py-1.5 px-4 rounded-full',
          inactiveClass: 'text-secondary hover:text-primary',
        };
    }
  };

  const style = getNavStyle();

  return (
    <nav
      className={`fixed bottom-0 left-0 w-full flex justify-around items-center py-3 z-50 rounded-t-3xl transition-all duration-300 ${style.navClass}`}
      aria-label="Bottom Navigation"
    >
      {/* Water Button */}
      <button
        onClick={() => onNavigate('water', 'none')}
        className={`flex flex-col items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
          isWaterActive ? style.activeClass : style.inactiveClass
        }`}
      >
        <span className="material-symbols-outlined select-none" style={{ fontVariationSettings: isWaterActive ? "'FILL' 1" : undefined }}>
          water_drop
        </span>
        <span className="font-label-md text-[11px] uppercase tracking-wider mt-0.5">Water</span>
      </button>

      {/* Keki Button */}
      <button
        onClick={() => onNavigate('keki', 'none')}
        className={`flex flex-col items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
          isKekiActive ? style.activeClass : style.inactiveClass
        }`}
      >
        <span className="material-symbols-outlined select-none" style={{ fontVariationSettings: isKekiActive ? "'FILL' 1" : undefined }}>
          cake
        </span>
        <span className="font-label-md text-[11px] uppercase tracking-wider mt-0.5">Keki</span>
      </button>

      {/* Eats Button */}
      <button
        onClick={() => onNavigate('eats', 'none')}
        className={`flex flex-col items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
          isEatsActive ? style.activeClass : style.inactiveClass
        }`}
      >
        <span className="material-symbols-outlined select-none" style={{ fontVariationSettings: isEatsActive ? "'FILL' 1" : undefined }}>
          restaurant
        </span>
        <span className="font-label-md text-[11px] uppercase tracking-wider mt-0.5">Eats</span>
      </button>

      {/* Connect/Visit Button */}
      <button
        onClick={onOpenStoreFinder}
        className={`flex flex-col items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${style.inactiveClass}`}
      >
        <span className="material-symbols-outlined select-none">
          location_on
        </span>
        <span className="font-label-md text-[11px] uppercase tracking-wider mt-0.5">Connect</span>
      </button>
    </nav>
  );
}
