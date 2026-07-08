import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavProps, IMAGES } from '../types';

interface StarchOption {
  id: string;
  name: string;
  desc: string;
  extraCost: number;
}

interface ProteinOption {
  id: string;
  name: string;
  desc: string;
  extraCost: number;
}

interface SideOption {
  id: string;
  name: string;
  desc: string;
  extraCost: number;
}

export default function EatsScreen({ onNavigate }: NavProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const builderRef = useRef<HTMLDivElement>(null);
  const branchesRef = useRef<HTMLDivElement>(null);

  // Platter Builder State
  const [selectedStarch, setSelectedStarch] = useState<string>('ugali');
  const [selectedProtein, setSelectedProtein] = useState<string>('nyamachoma');
  const [selectedSide, setSelectedSide] = useState<string>('sukuma');
  const [platterOrdered, setPlatterOrdered] = useState<boolean>(false);

  const starches: StarchOption[] = [
    { id: 'ugali', name: 'Premium Corn Ugali', desc: 'Sifted traditional white cornmeal, hand-pressed and steaming hot.', extraCost: 0 },
    { id: 'pilau', name: 'Fragrant Beef Pilau', desc: 'Saffron-scented basmati rice infused with traditional Swahili whole spices.', extraCost: 150 },
    { id: 'chapati', name: 'Multilayer Chapati', desc: 'Flaky, oil-rolled traditional wheat flatbread cooked on cast-iron.', extraCost: 50 },
    { id: 'mukimo', name: 'Savory Mukimo Mash', desc: 'Organic mashed potatoes folded with sweet greens, corn, and native peas.', extraCost: 100 }
  ];

  const proteins: ProteinOption[] = [
    { id: 'nyamachoma', name: 'Nairobi roasted Goat (Nyama Choma)', desc: 'Succulent prime local goat meat, charcoal-grilled slow for peak tenderness.', extraCost: 350 },
    { id: 'fishcurry', name: 'Swahili Coconut Fish Curry', desc: 'Fresh lake fillet simmered gently in coconut cream, ginger, and wild cardamom.', extraCost: 300 },
    { id: 'chicken', name: 'Stewed Kienyeji Chicken', desc: 'Free-range organic chicken slow-braised in rich tomato, garlic, and local coriander gravy.', extraCost: 250 },
    { id: 'beans', name: 'Simmered native Red Beans', desc: 'Organic red beans slow-pot simmered in Swahili coconut spices.', extraCost: 0 }
  ];

  const sides: SideOption[] = [
    { id: 'sukuma', name: 'Sautéed Sukuma Wiki', desc: 'Thinly sliced collard greens flash-cooked with onions and organic salt.', extraCost: 0 },
    { id: 'kachumbari', name: 'Fresh Kachumbari Salad', desc: 'Chilled hand-diced red tomatoes, purple onions, fresh coriander, and lime splash.', extraCost: 0 },
    { id: 'spinach', name: 'Creamy Native Spinach', desc: 'Local young spinach leaves simmered in dense hand-churned fresh cream.', extraCost: 80 }
  ];

  // Base price
  const basePrice = 650;
  const currentStarch = starches.find(s => s.id === selectedStarch);
  const currentProtein = proteins.find(p => p.id === selectedProtein);
  const currentSide = sides.find(sd => sd.id === selectedSide);

  const totalPrice = basePrice + 
    (currentStarch?.extraCost || 0) + 
    (currentProtein?.extraCost || 0) + 
    (currentSide?.extraCost || 0);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOrderPlatter = () => {
    setPlatterOrdered(true);
    setTimeout(() => {
      setPlatterOrdered(false);
    }, 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#1b120f] text-[#f4dfc6] min-h-screen relative font-sans text-left pb-24 selection:bg-[#e28a2b] selection:text-[#1b120f]"
    >
      {/* Top Traditional Geometric Motif Ribbon */}
      <div className="h-2 w-full bg-gradient-to-r from-orange-500 via-amber-600 to-yellow-600 flex overflow-hidden">
        {Array.from({ length: 120 }).map((_, i) => (
          <div
            key={i}
            className="w-4 h-full shrink-0 transform -skew-x-12 border-r border-[#1b120f]/20"
            style={{
              backgroundColor: i % 3 === 0 ? '#e28a2b' : i % 3 === 1 ? '#d48a37' : '#9a4e23'
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1b120f]/75 via-[#1b120f]/40 to-[#1b120f] z-10" />
          <div
            className="w-full h-full bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${IMAGES.branchWater})` }}
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#2a1b15] px-4 py-2 rounded-full border border-orange-500/30">
            {/* Elegant African geometric emblem symbol */}
            <span className="text-orange-400 font-bold tracking-widest text-xs">▲ ▼ ▲ ▼ TRADITIONAL HERITAGE ▼ ▲ ▼ ▲</span>
          </div>

          <h1 className="font-display-lg text-4xl sm:text-5xl md:text-7xl text-white font-black leading-[1.1] tracking-tight">
            TAJI EATS <br />
            <span className="italic text-orange-400 font-serif font-normal">Authentic East African Vibe</span>
          </h1>

          <p className="font-body-lg text-amber-100 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Savour the true warmth of open fire grilling, rich coconut braises, and hand-milled grains cooked using family recipes preserved over generations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              onClick={() => scrollToSection(builderRef)}
              className="px-8 py-4 bg-orange-600 text-white font-bold uppercase tracking-wider rounded-xl hover:bg-orange-700 transition-all cursor-pointer active:scale-95 text-center flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">restaurant_menu</span>
              Interactive Platter Builder
            </button>
            <button
              onClick={() => scrollToSection(menuRef)}
              className="px-8 py-4 border border-orange-500/40 text-amber-100 font-bold uppercase tracking-wider rounded-xl hover:bg-orange-500/10 transition-all cursor-pointer active:scale-95 text-center flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">menu_book</span>
              Our Signature Menu
            </button>
          </div>
        </div>
      </section>

      {/* Traditional Philosophy with Geometric Border */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-1 w-10 bg-orange-500" />
              <span className="text-orange-400 text-xs font-bold uppercase tracking-widest">The Hearth of Taji</span>
            </div>
            <h2 className="font-display-lg text-3xl sm:text-4xl text-white font-extrabold leading-tight">
              Real Clay Pots. <br /> Real Charcoal.
            </h2>
            <p className="font-body-lg text-base sm:text-lg text-[#ecd7bd] leading-relaxed">
              We steer clear of electric stove shortcuts. Our chefs cook in authentic earthenware clay pots on open embers to lock in the true, smoky depth that defines East African culinary memories.
            </p>
            <div className="pt-4 grid grid-cols-2 gap-8 border-t border-orange-500/10">
              <div>
                <span className="block text-4xl font-serif text-orange-400 font-bold mb-1">100%</span>
                <p className="font-label-md text-xs uppercase tracking-wider text-[#ecd7bd]/60">Traditional Embers</p>
              </div>
              <div>
                <span className="block text-4xl font-serif text-orange-400 font-bold mb-1">Zero</span>
                <p className="font-label-md text-xs uppercase tracking-wider text-[#ecd7bd]/60">Processed Preservatives</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden relative group shadow-2xl border border-orange-500/10">
              <img
                alt="Happy Taji Traditional dining table"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                src={IMAGES.eatsCustomer}
              />
              <div className="absolute inset-0 bg-[#e28a2b]/10 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Platter Builder Section */}
      <section ref={builderRef} className="py-24 bg-[#231814] border-y border-orange-500/10 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <span className="text-orange-500 font-bold text-xs uppercase tracking-widest">Custom Feasts</span>
            <h2 className="font-display-lg text-3xl sm:text-4xl md:text-5xl text-white font-extrabold">Build Your Traditional Platter</h2>
            <p className="font-body-md text-amber-100/70 max-w-xl mx-auto">
              Select your custom combination of grain starches, premium embers, and organic sides to compile a tailor-made lunch plate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Builder Configurator */}
            <div className="lg:col-span-7 space-y-8">
              {/* STARCH SELECTOR */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  1. Select Starch Base
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {starches.map((starch) => (
                    <button
                      key={starch.id}
                      onClick={() => setSelectedStarch(starch.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedStarch === starch.id
                          ? 'bg-[#2d1e19] border-orange-500 shadow-md'
                          : 'bg-[#1b120f]/60 hover:bg-[#1b120f] border-orange-500/10'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-white text-sm">{starch.name}</span>
                        {starch.extraCost > 0 && (
                          <span className="text-xs text-orange-400 font-bold">+Ksh {starch.extraCost}</span>
                        )}
                      </div>
                      <p className="text-xs text-amber-100/60 leading-relaxed">{starch.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* PROTEIN SELECTOR */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  2. Select Flame &amp; Braise (Protein)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {proteins.map((protein) => (
                    <button
                      key={protein.id}
                      onClick={() => setSelectedProtein(protein.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedProtein === protein.id
                          ? 'bg-[#2d1e19] border-orange-500 shadow-md'
                          : 'bg-[#1b120f]/60 hover:bg-[#1b120f] border-orange-500/10'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-white text-sm">{protein.name}</span>
                        {protein.extraCost > 0 && (
                          <span className="text-xs text-orange-400 font-bold">+Ksh {protein.extraCost}</span>
                        )}
                      </div>
                      <p className="text-xs text-amber-100/60 leading-relaxed">{protein.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* SIDE SELECTOR */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  3. Select Organic Green &amp; Side
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sides.map((side) => (
                    <button
                      key={side.id}
                      onClick={() => setSelectedSide(side.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedSide === side.id
                          ? 'bg-[#2d1e19] border-orange-500 shadow-md'
                          : 'bg-[#1b120f]/60 hover:bg-[#1b120f] border-orange-500/10'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-white text-sm">{side.name}</span>
                        {side.extraCost > 0 && (
                          <span className="text-xs text-orange-400 font-bold">+Ksh {side.extraCost}</span>
                        )}
                      </div>
                      <p className="text-xs text-amber-100/60 leading-relaxed">{side.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Platter Live Preview */}
            <div className="lg:col-span-5 bg-[#1b120f] p-8 rounded-3xl border border-orange-500/10 shadow-2xl flex flex-col justify-between sticky top-24 min-h-[460px]">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-orange-500/10">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">LIVE PLATTER BUILDER</span>
                  <span className="text-white text-xs font-mono">EST: 15 MINS</span>
                </div>

                <div className="py-6 space-y-4">
                  {/* Visual mockup of platter */}
                  <div className="relative h-28 bg-[#2d1e19] rounded-2xl border border-orange-500/5 overflow-hidden flex items-center justify-center">
                    {/* Geometric African Art backdrop */}
                    <div className="absolute inset-0 opacity-10 flex flex-wrap gap-2 p-2 pointer-events-none select-none">
                      {Array.from({ length: 60 }).map((_, i) => (
                        <div key={i} className="w-4 h-4 border-t-2 border-l-2 border-orange-500 rotate-45" />
                      ))}
                    </div>
                    <div className="text-center z-10 space-y-1">
                      <span className="material-symbols-outlined text-orange-400 text-3xl">restaurant</span>
                      <p className="text-xs text-[#ecd7bd] uppercase tracking-wider font-semibold">Taji Traditional Platter</p>
                    </div>
                  </div>

                  <ul className="space-y-3 pt-2">
                    <li className="flex justify-between text-sm">
                      <span className="text-[#ecd7bd]/60">Base Plate:</span>
                      <span className="text-white font-semibold">Standard Lunch (650)</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-[#ecd7bd]/60">Base Starch:</span>
                      <span className="text-[#ecd7bd] font-medium">{currentStarch?.name}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-[#ecd7bd]/60">Flame / Protein:</span>
                      <span className="text-[#ecd7bd] font-medium">{currentProtein?.name}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-[#ecd7bd]/60">Traditional Side:</span>
                      <span className="text-[#ecd7bd] font-medium">{currentSide?.name}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-orange-500/10">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white uppercase tracking-wider">Total Investment:</span>
                  <span className="text-2xl font-serif text-orange-400 font-bold">Ksh {totalPrice}</span>
                </div>

                {platterOrdered ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl text-center text-orange-400 text-xs font-bold uppercase tracking-wider"
                  >
                    ✦ Order Logged in Kitchen! (Wait 15 mins)
                  </motion.div>
                ) : (
                  <button
                    onClick={handleOrderPlatter}
                    className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-[#1b120f] font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    Send Order to Fire
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Traditional Offerings Menu */}
      <section ref={menuRef} className="py-24 px-6 max-w-7xl mx-auto scroll-mt-16">
        <div className="text-center mb-16 space-y-3">
          <span className="font-label-md text-orange-500 uppercase tracking-[0.3em] font-bold text-xs block">
            THE SIGNATURE HEARTH MENU
          </span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl md:text-5xl text-white font-extrabold">The Taji Culinary Feast</h2>
          <p className="font-body-md text-[#ecd7bd]/65 max-w-lg mx-auto">Explore our curated à la carte recipes from Kisumu and Nairobi kitchen chefs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Main Dish 1 */}
          <div className="bg-[#231814] border border-orange-500/10 rounded-2xl overflow-hidden p-6 hover:shadow-xl hover:border-orange-500/25 transition-all">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-white">Nairobi Goat Choma</h3>
              <span className="text-orange-400 font-bold text-sm font-mono shrink-0">Ksh 1,200</span>
            </div>
            <p className="text-xs text-[#ecd7bd]/65 leading-relaxed mb-4">
              Premium farm-raised goat prime ribs cooked slowly over volcanic rock embers, served with steaming Ugali and home Kachumbari.
            </p>
            <div className="text-[11px] uppercase tracking-wider text-orange-500/80 font-bold">★ Chef Special</div>
          </div>

          {/* Main Dish 2 */}
          <div className="bg-[#231814] border border-orange-500/10 rounded-2xl overflow-hidden p-6 hover:shadow-xl hover:border-orange-500/25 transition-all">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-white">Coconut Swahili Fish</h3>
              <span className="text-orange-400 font-bold text-sm font-mono shrink-0">Ksh 1,150</span>
            </div>
            <p className="text-xs text-[#ecd7bd]/65 leading-relaxed mb-4">
              Fresh lake Victoria fish fillet pan-seared with turmeric, then slow simmered in ginger coconut gravy. Pairs with fragrant chapati.
            </p>
            <div className="text-[11px] uppercase tracking-wider text-orange-500/80 font-bold">★ Fresh Catch</div>
          </div>

          {/* Main Dish 3 */}
          <div className="bg-[#231814] border border-orange-500/10 rounded-2xl overflow-hidden p-6 hover:shadow-xl hover:border-orange-500/25 transition-all">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-white">Traditional Spiced Pilau</h3>
              <span className="text-orange-400 font-bold text-sm font-mono shrink-0">Ksh 950</span>
            </div>
            <p className="text-xs text-[#ecd7bd]/65 leading-relaxed mb-4">
              Fragrant basmati rice pan-cooked with diced beef cubes, cardamom, cinnamon, cumin, and local cloves. Served with banana slices.
            </p>
            <div className="text-[11px] uppercase tracking-wider text-[#ecd7bd]/40 font-bold">Traditional</div>
          </div>

          {/* Main Dish 4 */}
          <div className="bg-[#231814] border border-orange-500/10 rounded-2xl overflow-hidden p-6 hover:shadow-xl hover:border-orange-500/25 transition-all">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-white">Mukimo Beef Stew</h3>
              <span className="text-orange-400 font-bold text-sm font-mono shrink-0">Ksh 1,100</span>
            </div>
            <p className="text-xs text-[#ecd7bd]/65 leading-relaxed mb-4">
              Rich slow-stewed organic grass-fed beef cuts simmered with farm carrots and bell peppers, poured over savory classic green Mukimo mash.
            </p>
            <div className="text-[11px] uppercase tracking-wider text-[#ecd7bd]/40 font-bold">Traditional</div>
          </div>

          {/* Dessert Specialty from Keki */}
          <div className="bg-[#231814] border border-[#e28a2b]/25 rounded-2xl overflow-hidden p-6 hover:shadow-xl hover:border-[#e28a2b]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-white">Taji Signature Spice Slice</h3>
                <span className="text-orange-400 font-bold text-sm font-mono shrink-0">Ksh 600</span>
              </div>
              <p className="text-xs text-[#ecd7bd]/65 leading-relaxed mb-4">
                Moist spicy cardamom sponge cake slice served warm, custom-made by our boutique bakers at{' '}
                <a
                  onClick={() => onNavigate('keki', 'push')}
                  className="cursor-pointer underline text-orange-400 hover:text-white font-semibold"
                >
                  Keki na Taji
                </a>.
              </p>
            </div>
            <div className="text-[11px] uppercase tracking-wider text-[#e28a2b] font-bold">★ Keki na Taji fusion</div>
          </div>

          {/* Beverage Section */}
          <div className="bg-[#231814] border border-sky-500/20 rounded-2xl overflow-hidden p-6 hover:shadow-xl transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-white">Taji Cool Water (500ml)</h3>
                <span className="text-sky-400 font-bold text-sm font-mono shrink-0">Ksh 50</span>
              </div>
              <p className="text-xs text-[#ecd7bd]/65 leading-relaxed mb-4">
                Uncompromisingly pure, cool, and fresh water to quench the fire of the roasted meat spices perfectly.
              </p>
            </div>
            <div className="text-[11px] uppercase tracking-wider text-sky-400 font-bold">★ Hydration</div>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section ref={branchesRef} className="py-24 px-6 max-w-7xl mx-auto scroll-mt-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4 text-left">
          <div className="space-y-2">
            <span className="font-label-md text-xs text-orange-500 tracking-[0.3em] uppercase block font-bold">
              OUR PHYSICAL HEARTHS
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl text-white font-extrabold leading-tight">
              Traditional Ambiances
            </h2>
          </div>
          <p className="font-body-md text-amber-100/60 md:max-w-xs leading-relaxed">
            Taste our culinary craftsmanship at our flagship spaces. Open daily from 10:00 AM to 10:00 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Nyamasaria Branch */}
          <div className="relative group overflow-hidden rounded-3xl h-[420px] shadow-2xl border border-orange-500/10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-102"
              style={{ backgroundImage: `url(${IMAGES.branchWater})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-left space-y-2">
              <span className="text-xs bg-orange-600/90 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">Kisumu Main</span>
              <h3 className="font-headline-md text-3xl text-white font-extrabold mb-1">Nyamasaria Branch</h3>
              <p className="font-label-md text-orange-400 uppercase tracking-widest text-sm">
                Happiness Comes In Litres &amp; Platters
              </p>
              <div className="flex items-center gap-2 text-[#ecd7bd]/80 font-caption text-sm pt-2">
                <span className="material-symbols-outlined text-base">location_on</span>
                Nyamasaria Bypass Road, Kisumu
              </div>
            </div>
          </div>

          {/* Nairobi Branch */}
          <div className="relative group overflow-hidden rounded-3xl h-[420px] shadow-2xl border border-orange-500/10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-102"
              style={{ backgroundImage: `url(${IMAGES.eatsBlock})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-left space-y-2">
              <span className="text-xs bg-orange-600/90 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">Nairobi Flagship</span>
              <h3 className="font-headline-md text-3xl text-white font-extrabold mb-1">Kilimani Hearth</h3>
              <p className="font-label-md text-orange-400 uppercase tracking-widest text-sm">
                Woodfired Embers &amp; Hospitality
              </p>
              <div className="flex items-center gap-2 text-[#ecd7bd]/80 font-caption text-sm pt-2">
                <span className="material-symbols-outlined text-base">location_on</span>
                Chania Avenue, Kilimani, Nairobi
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
