import React from 'react';
import { motion } from 'motion/react';
import { NavProps, IMAGES } from '../types';

interface VitalityScreenProps extends NavProps {
  onOpenStory: () => void;
  onOpenStoreFinder: () => void;
}

export default function VitalityScreen({ onNavigate, onOpenStory, onOpenStoreFinder }: VitalityScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5 }}
      className="bg-background text-on-background"
    >
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center scale-105 transition-transform duration-[10000ms] ease-out"
            style={{ backgroundImage: `url(${IMAGES.vitalityHero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-xl">
          <p className="font-label-md text-sm uppercase tracking-[0.3em] text-primary mb-3">Refined Vitality</p>
          <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-on-background mb-8 leading-tight">
            Cool, Pure <br />
            <span className="italic font-normal">&amp; Fresh</span>
          </h1>
          <div className="w-12 h-[1px] bg-primary mx-auto opacity-50" />
        </div>
      </section>

      {/* Introduction Section / Owner Feature */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 text-center md:text-left space-y-6">
            <h2 className="font-headline-lg text-3xl text-primary">The Standard of Excellence</h2>
            <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
              Taji represents the pinnacle of artisanal craftsmanship and purity. Led by our dedication to quality, we redefine luxury living through every drop. From the bustling streets of <span className="text-primary font-semibold">Nairobi</span> to the coastal breeze of <span class="text-primary font-semibold">Mombasa</span> and the tranquil shores of <span className="text-primary font-semibold">Kisumu</span>.
            </p>
            <button
              onClick={onOpenStory}
              className="inline-block px-8 py-3.5 border border-primary text-primary font-label-md uppercase tracking-widest hover:bg-primary hover:text-white transition-all cursor-pointer active:scale-95"
            >
              Our Story
            </button>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative aspect-square sm:aspect-video md:aspect-auto md:h-[450px] rounded-2xl overflow-hidden shadow-2xl group">
              <img
                alt="Taji Purity Standards"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={IMAGES.vitalityIntro}
              />
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/95 backdrop-blur-md rounded-xl shadow-lg">
                <p className="font-caption text-primary uppercase tracking-widest text-xs mb-1">Quality Assurance</p>
                <p className="font-body-md italic text-on-surface">"Commitment to every single drop."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Entry Points - Fulfilling Navigation spec XPath matches */}
      <section className="px-6 max-w-7xl mx-auto space-y-8 pb-24">
        {/* Taji Water Entry Box */}
        <div className="group relative rounded-2xl overflow-hidden shadow-md h-[450px] transition-all duration-500 hover:shadow-2xl">
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${IMAGES.waterBlock})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 w-full text-left">
            <p className="font-label-md text-sm uppercase tracking-widest text-primary-fixed mb-2">Cool, Pure &amp; Fresh</p>
            <h3 className="font-headline-lg text-white">Taji Water</h3>
            <button
              onClick={() => onNavigate('water', 'push')}
              className="mt-4 inline-flex items-center text-primary-fixed hover:text-white font-semibold space-x-2 transition-all cursor-pointer hover:translate-x-2 active:scale-95"
            >
              <span className="font-label-md text-xs uppercase tracking-widest">Discover Purity</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Grid for Keki and Eats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Keki na Taji Entry Box */}
          <div className="group relative rounded-2xl overflow-hidden shadow-md h-[400px] transition-all duration-500 hover:shadow-2xl">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${IMAGES.kekiBlock})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 w-full text-left">
              <p className="font-label-md text-sm uppercase tracking-widest text-white/90 mb-2">Artisanal Sweets</p>
              <h3 className="font-headline-md text-white">Keki na Taji</h3>
              <button
                onClick={() => onNavigate('keki', 'push')}
                className="mt-4 inline-flex items-center text-white hover:text-primary-fixed font-semibold space-x-2 transition-all cursor-pointer hover:translate-x-2 active:scale-95"
              >
                <span className="font-label-md text-xs uppercase tracking-widest">The Collection</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Taji Eats Entry Box */}
          <div className="group relative rounded-2xl overflow-hidden shadow-md h-[400px] transition-all duration-500 hover:shadow-2xl">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${IMAGES.eatsBlock})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 w-full text-left">
              <p className="font-label-md text-sm uppercase tracking-widest text-secondary mb-2">Refined Dining</p>
              <h3 className="font-headline-md text-on-background">Taji Eats</h3>
              <button
                onClick={() => onNavigate('eats', 'push')}
                className="mt-4 inline-flex items-center text-primary hover:text-primary-container font-semibold space-x-2 transition-all cursor-pointer hover:translate-x-2 active:scale-95"
              >
                <span className="font-label-md text-xs uppercase tracking-widest">Explore Flavors</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Physical Presence Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl overflow-hidden relative h-[450px] shadow-xl group">
          <img
            alt="Taji Boutique Branch"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            src={IMAGES.branchWater}
          />
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center p-6">
            <div className="text-center text-white bg-black/45 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/25 max-w-xl shadow-2xl">
              <h2 className="font-headline-lg text-2xl sm:text-3xl mb-4">Visit Our Boutiques</h2>
              <p className="font-body-md mb-8">Experience Refined Vitality in person at our flagship locations in Nairobi, Mombasa, and Kisumu.</p>
              <button
                onClick={onOpenStoreFinder}
                className="bg-white text-primary px-8 py-3.5 rounded font-label-md uppercase tracking-widest hover:bg-primary hover:text-white transition-colors cursor-pointer shadow-md active:scale-95"
              >
                Find a Store
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Atmospheric Philosophy section */}
      <section className="py-24 flex flex-col items-center">
        <div className="w-[1px] h-32 bg-gradient-to-b from-primary/50 to-transparent" />
        <p className="mt-8 font-display-lg text-2xl sm:text-3xl md:text-4xl italic text-primary/30 px-6 text-center max-w-3xl leading-relaxed">
          "Crafting moments of pure indulgence across Kenya."
        </p>
      </section>
    </motion.div>
  );
}
