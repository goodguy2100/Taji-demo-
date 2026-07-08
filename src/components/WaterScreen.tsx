import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavProps, IMAGES } from '../types';

interface WaterScreenProps extends NavProps {
  onOrderDelivery: () => void;
}

interface Droplet {
  id: number;
  x: number;
  y: number;
  size: number;
}

export default function WaterScreen({ onNavigate, onOrderDelivery }: WaterScreenProps) {
  const standardsRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);

  // Splash particle system
  const [droplets, setDroplets] = useState<Droplet[]>([]);
  const dropletIdCounter = useRef(0);

  // Hydration Calculator state
  const [weight, setWeight] = useState<number>(70);
  const [activeHours, setActiveHours] = useState<number>(1);
  const [currentIntake, setCurrentIntake] = useState<number>(1.2);

  // Filtration Explorer interactive state
  const [activeStage, setActiveStage] = useState<number>(0);

  const handleScreenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only spawn droplets on clicking hero background/free spaces, not form elements
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input') || target.closest('select') || target.closest('a')) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newDroplets = Array.from({ length: 4 }).map(() => {
      dropletIdCounter.current += 1;
      return {
        id: dropletIdCounter.current,
        x: x + (Math.random() * 40 - 20),
        y: y + (Math.random() * 40 - 20),
        size: Math.random() * 12 + 6,
      };
    });

    setDroplets((prev) => [...prev, ...newDroplets].slice(-24));
  };

  // Clean up old droplets
  useEffect(() => {
    if (droplets.length > 0) {
      const timer = setTimeout(() => {
        setDroplets((prev) => prev.slice(4));
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [droplets]);

  // Daily target formula: Weight (kg) * 0.033 + ActiveHours * 0.4
  const targetLitres = parseFloat((weight * 0.033 + activeHours * 0.4).toFixed(1));

  const addWaterGlass = () => {
    setCurrentIntake((prev) => parseFloat(Math.min(targetLitres, prev + 0.25).toFixed(2)));
  };

  const resetWaterIntake = () => {
    setCurrentIntake(0);
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filtrationStages = [
    {
      title: "1. Multilayer Sand Filter",
      short: "Macro Filtration",
      desc: "First line of defense. Filters out macro suspended sediment, silt, and clay particles to secure raw clarity.",
      icon: "filter_alt"
    },
    {
      title: "2. Activated Carbon Purifier",
      short: "Odour & Organic Cleansing",
      desc: "Eliminates microscopic organic compounds, chlorine residues, and any trace odours for a sweet, neutral refreshing taste.",
      icon: "co2"
    },
    {
      title: "3. Reverse Osmosis System",
      short: "Mineral Fine-Tuning",
      desc: "Pressure-forces water through semi-permeable membranes, stripping away dissolved solids while retaining trace vital minerals.",
      icon: "waves"
    },
    {
      title: "4. UV-C & Ozonization",
      short: "Absolute Safety Seal",
      desc: "Final state-of-the-art biological guard. Completely eliminates pathogens, bottling the water with zero chemical preservatives.",
      icon: "bolt"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-sky-50/45 text-slate-800 min-h-screen relative overflow-hidden"
      onClick={handleScreenClick}
    >
      {/* Interactive Water Particles Overlay */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <AnimatePresence>
          {droplets.map((drop) => (
            <motion.span
              key={drop.id}
              initial={{ opacity: 0.8, scale: 0.2, y: drop.y }}
              animate={{
                opacity: 0,
                scale: [1.2, 1.8, 0.4],
                y: drop.y - 80,
                x: drop.x + (Math.random() * 30 - 15)
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="absolute pointer-events-none material-symbols-outlined text-[#38bdf8] select-none"
              style={{
                left: drop.x,
                fontSize: `${drop.size}px`,
                fontVariationSettings: "'FILL' 1"
              }}
            >
              water_drop
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* Hero Section with Fluid Design */}
      <section className="relative h-[640px] md:h-[720px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#b3e5fc]/30 via-[#e1f5fe]/20 to-sky-50">
        <div className="absolute inset-0 z-0">
          <img
            alt="Refreshing Crystal Clear Taji Water"
            className="w-full h-full object-cover opacity-85 select-none"
            src={IMAGES.vitalityHero}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sky-50 via-sky-950/20 to-sky-950/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl space-y-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/85 px-4 py-1.5 rounded-full border border-sky-200/50 shadow-sm backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-sky-600 text-sm animate-pulse">water_drop</span>
            <span className="font-label-md text-sky-800 text-xs uppercase tracking-widest font-bold">Purity Redefined</span>
          </motion.div>

          <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-white font-extrabold tracking-tight drop-shadow-md leading-[1.15]">
            Happiness Comes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-sky-100 to-white italic">in Litres.</span>
          </h1>

          <p className="font-body-lg text-white/95 max-w-xl mx-auto italic text-lg sm:text-xl drop-shadow-sm">
            “Cool, Pure and Fresh!” – Refined vitality for the healthy soul.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={() => scrollToSection(calculatorRef)}
              className="bg-[#0284c7] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-sky-200/50 hover:bg-[#0369a1] active:scale-95 transition-all font-label-md uppercase tracking-wider text-center cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">calculate</span>
              Hydration Calculator
            </button>
            <button
              onClick={() => scrollToSection(standardsRef)}
              className="border border-white/65 text-white px-8 py-4 rounded-xl hover:bg-white/15 active:scale-95 transition-all font-label-md uppercase tracking-wider backdrop-blur-sm text-center cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">verified</span>
              Purity Standards
            </button>
          </div>
        </div>

        {/* Waves effect at the bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none overflow-hidden">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full text-sky-50 fill-current">
            <path d="M0,60 C150,100 350,20 500,60 C650,100 850,20 1000,60 C1150,100 1300,60 1400,60 L1400,120 L0,120 Z" />
          </svg>
        </div>
      </section>

      {/* Interactive Daily Hydration Calculator */}
      <section ref={calculatorRef} className="py-24 px-6 max-w-7xl mx-auto scroll-mt-16">
        <div className="bg-white rounded-3xl shadow-xl border border-sky-100 p-8 md:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Control Panel */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-label-md text-sky-600 uppercase tracking-widest text-xs font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">spa</span> Interactive Hydration Assistant
              </span>
              <h2 className="font-display-lg text-3xl sm:text-4xl text-slate-800 font-extrabold leading-tight">
                Calculate Your True Hydration Target
              </h2>
              <p className="font-body-md text-slate-600">
                Purity matches biological need. Tell us about your routine, and discover your personalized target of Taji Water in litres.
              </p>

              {/* Slider 1: Weight */}
              <div className="space-y-2 pt-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-700">Your Weight (kg)</label>
                  <span className="bg-sky-50 text-sky-700 font-mono text-sm px-3 py-1 rounded-lg font-bold">{weight} kg</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="120"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value))}
                  className="w-full accent-[#0284c7] h-2 bg-sky-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Slider 2: Activity level */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-700">Daily Activity / Workout (Hours)</label>
                  <span className="bg-sky-50 text-sky-700 font-mono text-sm px-3 py-1 rounded-lg font-bold">{activeHours} hr{activeHours !== 1 ? 's' : ''}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.5"
                  value={activeHours}
                  onChange={(e) => setActiveHours(parseFloat(e.target.value))}
                  className="w-full accent-[#0284c7] h-2 bg-sky-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Interactive buttons to drink water */}
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={addWaterGlass}
                  disabled={currentIntake >= targetLitres}
                  className="bg-sky-100 text-sky-700 hover:bg-sky-200 disabled:opacity-50 px-5 py-3 rounded-xl font-label-md text-xs font-bold tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm">local_cafe</span>
                  Log 1 Glass (250ml)
                </button>
                <button
                  onClick={resetWaterIntake}
                  className="border border-slate-200 text-slate-500 hover:bg-slate-50 px-5 py-3 rounded-xl font-label-md text-xs tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm">restart_alt</span>
                  Reset Logs
                </button>
              </div>
            </div>

            {/* Simulated Animated Water Vessel */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-sky-50/50 rounded-2xl border border-sky-100/50">
              <div className="relative w-44 h-56 border-8 border-sky-200/60 rounded-b-3xl overflow-hidden bg-sky-950/15 shadow-inner flex items-end">
                {/* Wave animation simulation container */}
                <motion.div
                  className="w-full bg-gradient-to-t from-[#0284c7] to-[#38bdf8] relative"
                  animate={{ height: `${Math.min(100, (currentIntake / targetLitres) * 100)}%` }}
                  transition={{ type: 'spring', stiffness: 50, damping: 12 }}
                  style={{ minHeight: '6px' }}
                >
                  {/* Fluid Wave overlay effects */}
                  <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 animate-pulse" />
                  <div className="absolute -top-1 left-0 right-0 h-2 bg-sky-100/30 blur-[1px]" />
                </motion.div>

                {/* Markings */}
                <div className="absolute inset-y-4 right-3 flex flex-col justify-between text-[10px] font-mono text-sky-700/60 select-none pointer-events-none text-right">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                </div>
              </div>

              <div className="mt-6 text-center space-y-1">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block">Hydration Progress</span>
                <div className="text-3xl font-extrabold text-[#0284c7]">
                  {currentIntake.toFixed(2)} <span className="text-lg font-medium text-slate-500">/ {targetLitres} L</span>
                </div>
                {currentIntake >= targetLitres ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-emerald-600 text-xs font-bold uppercase tracking-wider mt-1 flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">check_circle</span> Daily Goal Reached!
                  </motion.div>
                ) : (
                  <p className="text-xs text-slate-400 font-medium">Keep drinking pure water to reach your target.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purity & Owner Oversight */}
      <section ref={standardsRef} className="py-24 px-6 max-w-7xl mx-auto scroll-mt-16 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-label-md text-[#0284c7] uppercase tracking-[0.2em] text-xs font-bold block">The Essence of Clarity</span>
            <h2 className="font-display-lg text-3xl sm:text-4xl text-slate-800 font-extrabold leading-tight">
              Untouched. Unrivaled. Strict Personal Oversight.
            </h2>
            <p className="font-body-md text-slate-600 leading-relaxed">
              At Taji, water is not a commodity—it is a promise of health. Every single batch is personally overseen during the bottling process by our meticulous leadership to satisfy the signature standard: Cool, Pure, and Fresh!
            </p>
            <div className="space-y-5 pt-4">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#0284c7] mt-1 text-2xl font-bold select-none">verified_user</span>
                <div>
                  <h4 className="font-headline-md text-lg text-slate-800 font-bold">100% Personal Oversight</h4>
                  <p className="font-body-md text-sm text-slate-500 mt-0.5">Continuous leadership inspection of sanitation, micro-membranes, and filling stages.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#0284c7] mt-1 text-2xl font-bold select-none">local_laundry_service</span>
                <div>
                  <h4 className="font-headline-md text-lg text-slate-800 font-bold">Ozone Shielding</h4>
                  <p className="font-body-md text-sm text-slate-500 mt-0.5">We avoid aggressive chemical cleansers, securing structural mineral counts natively.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#0284c7]/5 rounded-3xl blur-2xl transition-all group-hover:bg-[#0284c7]/10" />
              <img
                alt="Personal leadership oversight in production"
                className="relative rounded-3xl shadow-xl w-full aspect-[4/3] object-cover transition-all duration-500 group-hover:scale-[1.01]"
                src={IMAGES.waterOversight}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Water Filtration Steps Explorer */}
      <section className="bg-sky-100/40 py-24 px-6 border-y border-sky-100">
        <div className="max-w-7xl mx-auto text-left">
          <div className="text-center mb-16 space-y-3">
            <span className="font-label-md text-[#0284c7] uppercase tracking-widest text-xs font-bold block">Refining Excellence</span>
            <h2 className="font-display-lg text-3xl sm:text-4xl text-slate-800 font-extrabold">How We Create Happiness in Litres</h2>
            <p className="font-body-md text-slate-500 max-w-xl mx-auto">Click on the stages below to explore the meticulous steps that safeguard Taji Water's pure, refreshing flavor profile.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step Selection Button Deck */}
            <div className="lg:col-span-5 space-y-3">
              {filtrationStages.map((stage, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-left p-5 rounded-2xl transition-all flex items-center justify-between border cursor-pointer ${
                    activeStage === idx
                      ? 'bg-white border-sky-300 shadow-md translate-x-1'
                      : 'bg-white/60 hover:bg-white border-slate-100 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      activeStage === idx ? 'bg-[#0284c7] text-white' : 'bg-sky-100 text-[#0284c7]'
                    }`}>
                      <span className="material-symbols-outlined text-lg">{stage.icon}</span>
                    </div>
                    <div>
                      <h4 className={`font-bold text-sm ${activeStage === idx ? 'text-slate-800' : 'text-slate-600'}`}>{stage.title}</h4>
                      <p className="text-xs text-slate-400">{stage.short}</p>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined text-lg transition-transform ${activeStage === idx ? 'text-[#0284c7] translate-x-1' : 'text-slate-300'}`}>
                    chevron_right
                  </span>
                </button>
              ))}
            </div>

            {/* Display Card */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 sm:p-12 rounded-3xl border border-sky-100 shadow-lg min-h-[300px] flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#0284c7] text-3xl font-semibold">
                        {filtrationStages[activeStage].icon}
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-800">
                        {filtrationStages[activeStage].title}
                      </h3>
                    </div>
                    <div className="h-0.5 w-16 bg-[#0284c7]" />
                    <p className="font-body-md text-slate-600 text-base leading-relaxed">
                      {filtrationStages[activeStage].desc}
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>STAGE {activeStage + 1} OF 4</span>
                    <span className="text-[#0284c7] font-semibold">COOl, PURE AND FRESH</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase (Authentic Imagery) */}
      <section ref={productsRef} className="py-24 px-6 scroll-mt-16 text-left">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="font-label-md text-[#0284c7] uppercase tracking-widest text-xs font-bold block">Authentic Range</span>
            <h2 className="font-display-lg text-3xl sm:text-4xl text-slate-800 font-extrabold">Happiness In Every Dimension</h2>
            <p className="font-body-md text-slate-500 max-w-xl mx-auto">From individual premium hydration to family-sized 10 Litre solutions, discover the perfect fit for your lifestyle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-xl border border-slate-100 hover:border-sky-100 transition-all duration-300">
              <div className="w-full h-[240px] flex items-center justify-center overflow-hidden rounded-2xl bg-sky-50/50">
                <img
                  alt="Taji Water Small Bottles"
                  className="max-h-[200px] max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                  src={IMAGES.waterProduct1}
                />
              </div>
              <div className="w-full text-center mt-6">
                <h3 className="font-display-lg text-xl text-slate-800 font-bold mb-1">On-The-Go Refreshment</h3>
                <p className="font-body-md text-xs text-slate-400 uppercase tracking-wider">Ergonomic 500ml Bottle packs</p>
                <p className="text-[#0284c7] font-bold text-sm mt-2">Ksh 45 / Bottle</p>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-xl border border-slate-100 hover:border-sky-100 transition-all duration-300">
              <div className="w-full h-[240px] flex items-center justify-center overflow-hidden rounded-2xl bg-sky-50/50">
                <img
                  alt="Taji Water 10 Litre Bottle"
                  className="max-h-[200px] max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                  src={IMAGES.waterProduct2}
                />
              </div>
              <div className="w-full text-center mt-6">
                <h3 className="font-display-lg text-xl text-slate-800 font-bold mb-1">Home Essentials</h3>
                <p className="font-body-md text-xs text-slate-400 uppercase tracking-wider">Premium 10 Litre Dispatch Jar</p>
                <p className="text-[#0284c7] font-bold text-sm mt-2">Ksh 500 / Bottle</p>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white p-6 flex flex-col items-center justify-between shadow-sm hover:shadow-xl border border-slate-100 hover:border-sky-100 transition-all duration-300">
              <div className="w-full h-[240px] flex items-center justify-center overflow-hidden rounded-2xl bg-sky-50/50">
                <img
                  alt="Taji Water Range"
                  className="max-h-[200px] max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                  src={IMAGES.waterProduct3}
                />
              </div>
              <div className="w-full text-center mt-6">
                <h3 className="font-display-lg text-xl text-slate-800 font-bold mb-1">Family Bundles</h3>
                <p className="font-body-md text-xs text-slate-400 uppercase tracking-wider">Assorted size crates</p>
                <p className="text-[#0284c7] font-bold text-sm mt-2">Custom Pricing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Impact Call to Action */}
      <section className="relative py-32 flex flex-col items-center justify-center bg-[#0284c7] overflow-hidden">
        {/* Background bubbles */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            alt="Taji Impact"
            className="w-full h-full object-cover"
            src={IMAGES.waterImpact}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900 to-sky-700 opacity-90 z-10" />

        <div className="relative z-20 max-w-3xl text-center px-6 space-y-6">
          <span className="material-symbols-outlined text-sky-200 text-5xl animate-bounce">water_drop</span>
          <h2 className="font-display-lg text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight font-extrabold">
            Ready to Experience Refined Vitality?
          </h2>
          <p className="font-body-lg text-sky-100 mb-10 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Get cool, pure, and fresh water delivered right to your home, event, or workplace. Joy comes in Litres!
          </p>
          <button
            onClick={onOrderDelivery}
            className="inline-block bg-white text-[#0284c7] px-10 py-4 rounded-xl font-bold font-label-md uppercase tracking-[0.1em] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            Order Direct Delivery
          </button>
        </div>
      </section>
    </motion.div>
  );
}
