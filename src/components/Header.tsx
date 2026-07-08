import React, { useState } from 'react';
import { ScreenId, IMAGES } from '../types';

interface HeaderProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId, transition: 'push' | 'none') => void;
  onOpenStoreFinder: () => void;
}

export default function Header({ currentScreen, onNavigate, onOpenStoreFinder }: HeaderProps) {
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);

  const getHeaderStyle = () => {
    switch (currentScreen) {
      case 'eats':
        return {
          headerClass: 'bg-[#1a110e]/95 backdrop-blur-md border-b border-orange-500/20 text-[#f4dfc6]',
          dropdownClass: 'bg-[#221714] border-orange-500/20 text-[#f4dfc6]',
          activeButtonClass: 'bg-orange-500/15 text-orange-400 font-bold border-l-4 border-orange-500 pl-2',
          hoverClass: 'hover:bg-white/5',
          logoBrightness: 'brightness-125 filter hue-rotate-15',
          iconColor: 'text-orange-400'
        };
      case 'keki':
        return {
          headerClass: 'bg-[#3b060f]/95 backdrop-blur-md border-b border-[#e28a2b]/30 text-[#f6e8cc]',
          dropdownClass: 'bg-[#480c17] border-[#e28a2b]/20 text-[#f6e8cc]',
          activeButtonClass: 'bg-[#e28a2b]/15 text-[#e28a2b] font-bold border-l-4 border-[#e28a2b] pl-2',
          hoverClass: 'hover:bg-white/5',
          logoBrightness: 'brightness-150 grayscale-0',
          iconColor: 'text-[#e28a2b]'
        };
      case 'water':
        return {
          headerClass: 'bg-[#f0f9ff]/95 backdrop-blur-md border-b border-[#38bdf8]/30 text-[#0369a1]',
          dropdownClass: 'bg-white border-[#38bdf8]/20 text-[#0369a1]',
          activeButtonClass: 'bg-[#38bdf8]/15 text-[#0369a1] font-bold border-l-4 border-[#38bdf8] pl-2',
          hoverClass: 'hover:bg-[#0369a1]/5',
          logoBrightness: 'brightness-100 saturate-150',
          iconColor: 'text-[#0284c7]'
        };
      case 'vitality':
      default:
        return {
          headerClass: 'bg-[#f7f9fb]/95 backdrop-blur-md border-b border-[#bdc9cb]/30 text-[#006672]',
          dropdownClass: 'bg-white border-black/10 text-[#191c1e]',
          activeButtonClass: 'bg-[#006672]/10 text-[#006672] font-bold border-l-4 border-[#006672] pl-2',
          hoverClass: 'hover:bg-black/5',
          logoBrightness: '',
          iconColor: 'text-[#006672]'
        };
    }
  };

  const style = getHeaderStyle();

  return (
    <header className={`fixed top-0 w-full z-50 h-16 transition-all duration-300 ${style.headerClass}`}>
      <div className="max-w-7xl mx-auto h-full px-5 md:px-16 flex justify-between items-center relative">
        {/* Left Action - Menu */}
        <div className="flex items-center relative">
          <button
            onClick={() => setShowMenuDropdown(!showMenuDropdown)}
            className={`flex items-center justify-center p-2 rounded-full active:scale-95 transition-all cursor-pointer ${style.hoverClass}`}
            title="Menu"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>

          {showMenuDropdown && (
            <div className={`absolute top-12 left-0 w-58 rounded-xl shadow-xl border p-2 z-50 animate-fade-in ${style.dropdownClass}`}>
              <div className="p-2 border-b border-white/5">
                <span className="text-xs uppercase tracking-widest font-semibold opacity-60">Brand Navigation</span>
              </div>
              <button
                onClick={() => {
                  onNavigate('vitality', 'push');
                  setShowMenuDropdown(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  currentScreen === 'vitality' ? style.activeButtonClass : style.hoverClass
                }`}
              >
                <span className="material-symbols-outlined text-lg">spa</span>
                Taji Refined Vitality
              </button>
              <button
                onClick={() => {
                  onNavigate('water', 'push');
                  setShowMenuDropdown(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  currentScreen === 'water' ? style.activeButtonClass : style.hoverClass
                }`}
              >
                <span className="material-symbols-outlined text-lg">water_drop</span>
                Taji Water (Purity Defined)
              </button>
              <button
                onClick={() => {
                  onNavigate('keki', 'push');
                  setShowMenuDropdown(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  currentScreen === 'keki' ? style.activeButtonClass : style.hoverClass
                }`}
              >
                <span className="material-symbols-outlined text-lg">cake</span>
                Keki na Taji
              </button>
              <button
                onClick={() => {
                  onNavigate('eats', 'push');
                  setShowMenuDropdown(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  currentScreen === 'eats' ? style.activeButtonClass : style.hoverClass
                }`}
              >
                <span className="material-symbols-outlined text-lg">restaurant</span>
                Taji Eats
              </button>
              <div className="h-px bg-white/5 my-1"></div>
              <button
                onClick={() => {
                  onOpenStoreFinder();
                  setShowMenuDropdown(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${style.hoverClass}`}
              >
                <span className="material-symbols-outlined text-lg">storefront</span>
                Find a Boutique
              </button>
            </div>
          )}
        </div>

        {/* Center Logo - Clicking goes to Home (vitality) */}
        <button
          onClick={() => onNavigate('vitality', 'push')}
          className="h-10 hover:opacity-80 active:scale-95 transition-all cursor-pointer flex items-center"
          title="Taji Brand Home"
        >
          <img
            alt="TAJI Logo"
            className={`h-full w-auto object-contain transition-all ${style.logoBrightness}`}
            src={IMAGES.logo}
          />
        </button>

        {/* Right Action - Profile/Login simulation */}
        <div className="flex items-center">
          <button
            onClick={onOpenStoreFinder}
            className={`flex items-center justify-center p-2 rounded-full active:scale-95 transition-all cursor-pointer gap-1 ${style.iconColor} ${style.hoverClass}`}
            title="Connect / Find Boutiques"
          >
            <span className="material-symbols-outlined text-2xl">location_on</span>
          </button>
        </div>
      </div>
    </header>
  );
}
