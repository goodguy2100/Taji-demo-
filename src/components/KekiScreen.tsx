import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavProps, IMAGES } from '../types';

interface KekiScreenProps extends NavProps {
  onOpenBooking: () => void;
}

export default function KekiScreen({ onNavigate, onOpenBooking }: KekiScreenProps) {
  const [email, setEmail] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const collectionsRef = useRef<HTMLDivElement>(null);
  const designerRef = useRef<HTMLDivElement>(null);
  const registryRef = useRef<HTMLDivElement>(null);

  // Bespoke Designer State
  const [celebrationType, setCelebrationType] = useState<string>('birthday');
  const [flavor, setFlavor] = useState<string>('passion');
  const [characterTheme, setCharacterTheme] = useState<string>('safari');
  const [sizeTier, setSizeTier] = useState<string>('2tier');
  const [includeCupcakes, setIncludeCupcakes] = useState<boolean>(true);
  const [customInquirySent, setCustomInquirySent] = useState<boolean>(false);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsRegistered(true);
    }
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDesignerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomInquirySent(true);
    setTimeout(() => {
      setCustomInquirySent(false);
    }, 4500);
  };

  // Pricing calculations
  const prices: Record<string, number> = {
    birthday: 4000,
    wedding: 12000,
    character: 5500,
    corporate: 8500,
  };

  const flavorAddons: Record<string, number> = {
    passion: 400,
    chocolate: 600,
    redvelvet: 500,
    vanilla: 0
  };

  const tierMultipliers: Record<string, number> = {
    '1tier': 1.0,
    '2tier': 1.6,
    '3tier': 2.4,
  };

  const basePrice = prices[celebrationType] || 4000;
  const flavorAdd = flavorAddons[flavor] || 0;
  const multiplier = tierMultipliers[sizeTier] || 1.0;
  const cupcakeCost = includeCupcakes ? 1500 : 0;

  const totalEstimate = Math.round((basePrice + flavorAdd) * multiplier + cupcakeCost);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#290207] text-[#fff6f6] min-h-screen text-left font-sans selection:bg-[#e28a2b] selection:text-[#3b060f]"
    >
      {/* Luxury Gold Border Strip */}
      <div className="h-1 bg-gradient-to-r from-[#e28a2b] via-[#fcd34d] to-[#e28a2b]" />

      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center opacity-45 scale-105"
            style={{ backgroundImage: `url(${IMAGES.eatsBlock})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-[#290207]" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl space-y-6">
          <span className="font-label-md text-xs sm:text-sm text-[#e28a2b] uppercase tracking-[0.4em] mb-2 block font-extrabold">
            ✦ KEKI NA TAJI ✦
          </span>
          <h1 className="font-display-lg text-4xl sm:text-5xl md:text-7xl text-white font-black leading-[1.15] drop-shadow-lg">
            Guaranteed <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbcfe8] via-[#e28a2b] to-white italic font-serif">Lovely Bites.</span>
          </h1>
          <p className="font-body-lg text-amber-100 max-w-xl mx-auto mb-10 text-base sm:text-lg leading-relaxed">
            From bespoke cascading wedding tiers to custom kids' characters, our pastries are baked using purified Taji Water to ensure the moistest, luxury crumb.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => scrollToSection(designerRef)}
              className="bg-[#e28a2b] text-[#290207] font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-yellow-500 active:scale-95 transition-all cursor-pointer text-center flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">palette</span>
              Bespoke Character Designer
            </button>
            <button
              onClick={() => scrollToSection(collectionsRef)}
              className="border border-[#e28a2b]/50 text-[#fff6f6] font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#e28a2b]/15 active:scale-95 transition-all cursor-pointer text-center flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">cake</span>
              Artisanal Galleries
            </button>
          </div>
        </div>
      </section>

      {/* Brand Integrity - The Founder View */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#e28a2b]/20">
              <img
                alt="Our Master Pastry Artisan at Work"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                src={IMAGES.kekiFounder}
              />
            </div>
            <div className="absolute -bottom-6 -right-3 bg-[#3d060f] p-6 rounded-2xl shadow-xl border border-[#e28a2b]/30 max-w-[240px]">
              <p className="font-label-md text-[#e28a2b] text-xs uppercase tracking-wider mb-1 font-bold">Moist crumb secret</p>
              <p className="font-body-md text-amber-100/90 text-sm italic">"Purifying raw batters with Taji Water locks in hydration, generating a melt-in-mouth finish."</p>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-[#e28a2b]" />
              <span className="text-[#e28a2b] text-xs font-bold uppercase tracking-widest">Our Unconditional Guarantee</span>
            </div>
            <h2 className="font-display-lg text-3xl sm:text-4xl text-white font-extrabold leading-tight">
              Any Character, Motif, or <br /> Style You Dream Of.
            </h2>
            <div className="h-0.5 w-24 bg-[#e28a2b]/35" />
            <p className="font-body-lg text-lg text-amber-100/80 leading-relaxed">
              We pledge a guaranteed flawless celebration. If you can envision a theme—whether it's safari jungle animal models, comic-book heroes, elegant lace, or intricate sugar-craft roses—our team hand-sculpts them with absolute perfection.
            </p>
            <p className="font-body-md text-amber-100/70 italic">
              Experience the beautiful marriage of gourmet refreshments and pristine cakes: Happiness comes in Litres and Bites.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Bespoke Cake Designer Section */}
      <section ref={designerRef} className="py-24 bg-[#1f0105] border-y border-[#e28a2b]/15 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[#e28a2b] font-bold text-xs uppercase tracking-widest">Character Studio</span>
            <h2 className="font-display-lg text-3xl sm:text-4xl md:text-5xl text-white font-extrabold">Bespoke Cake &amp; Character Planner</h2>
            <p className="font-body-md text-amber-100/70 max-w-xl mx-auto">
              Design your dream cake. Choose sizes, flavors, and character sculpting. Real-time cost calculation included!
            </p>
          </div>

          <form onSubmit={handleDesignerSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Options Deck */}
            <div className="lg:col-span-7 space-y-8 bg-[#290207] p-6 sm:p-10 rounded-3xl border border-[#e28a2b]/10 shadow-lg">
              {/* CATEGORY */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-[#e28a2b] uppercase tracking-wider">1. Celebration Occasion</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'birthday', label: 'Birthday Party', icon: 'celebration' },
                    { id: 'wedding', label: 'Wedding Tier', icon: 'favorite' },
                    { id: 'character', label: 'Kids Custom Character', icon: 'toys' },
                    { id: 'corporate', label: 'Corporate Event', icon: 'domain' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCelebrationType(cat.id)}
                      className={`p-4 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                        celebrationType === cat.id
                          ? 'bg-[#3b060f] border-[#e28a2b] text-[#fff6f6]'
                          : 'bg-[#1f0105]/60 border-white/5 text-amber-100/60 hover:bg-[#1f0105]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                      <span className="text-xs font-bold uppercase">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SPONGE FLAVOR */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-[#e28a2b] uppercase tracking-wider">2. Sponge Batter &amp; Crumb</label>
                <select
                  value={flavor}
                  onChange={(e) => setFlavor(e.target.value)}
                  className="w-full bg-[#1f0105] border border-[#e28a2b]/25 rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#e28a2b] text-sm text-white"
                >
                  <option value="passion">Swahili Spiced Passionfruit sponge (+Ksh 400)</option>
                  <option value="chocolate">Belgian Rich Fudge Chocolate (+Ksh 600)</option>
                  <option value="redvelvet">Velvet Cocoa &amp; Cream Cheese (+Ksh 500)</option>
                  <option value="vanilla">Classic Madagascan Vanilla sponge (included)</option>
                </select>
              </div>

              {/* DESIGN THEME & CUSTOM CHARACTER */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-[#e28a2b] uppercase tracking-wider">3. Custom Character / Theme Motif</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'safari', label: 'Hand-Molded Safari Animals', desc: 'Cute clay-like sugar monkeys, lions, and giraffes.' },
                    { id: 'superhero', label: 'Action comic characters', desc: 'Edible printing combined with hand-cut crests.' },
                    { id: 'cascading', label: 'Cascading Roses', desc: 'Intricately molded sugar rose-gold blooms.' },
                    { id: 'watercolor', label: 'Hand-painted Watercolor', desc: 'Stunning edible gold brush strokes and pearls.' }
                  ].map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setCharacterTheme(theme.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        characterTheme === theme.id
                          ? 'bg-[#3b060f] border-[#e28a2b]'
                          : 'bg-[#1f0105]/60 border-white/5 text-amber-100/60 hover:bg-[#1f0105]'
                      }`}
                    >
                      <span className="font-bold text-xs uppercase text-white block mb-1">{theme.label}</span>
                      <p className="text-[10px] text-amber-100/60 leading-relaxed">{theme.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* SIZE & TIERS */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-[#e28a2b] uppercase tracking-wider">4. Cake Volume</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: '1tier', label: '1 Tier', spec: 'Standard Party (2-3 kg)' },
                    { id: '2tier', label: '2 Tiers', spec: 'Luxurious Gala (4-5 kg)' },
                    { id: '3tier', label: '3 Tiers', spec: 'Grand Wedding (6-8 kg)' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSizeTier(t.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        sizeTier === t.id
                          ? 'bg-[#3b060f] border-[#e28a2b] text-[#fff6f6]'
                          : 'bg-[#1f0105]/60 border-white/5 text-amber-100/60 hover:bg-[#1f0105]'
                      }`}
                    >
                      <span className="font-bold text-xs uppercase block">{t.label}</span>
                      <span className="text-[9px] text-amber-100/50 block mt-0.5">{t.spec}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* CUPCAKES/COOKIES COMBO BUNDLE */}
              <div className="flex items-center gap-3 p-4 bg-[#1f0105]/40 rounded-xl border border-[#e28a2b]/10 select-none">
                <input
                  type="checkbox"
                  id="combo"
                  checked={includeCupcakes}
                  onChange={(e) => setIncludeCupcakes(e.target.checked)}
                  className="w-4 h-4 accent-[#e28a2b] rounded cursor-pointer"
                />
                <label htmlFor="combo" className="text-xs font-semibold text-amber-100 cursor-pointer">
                  Bundle with 12 matching character cupcakes &amp; cookies (+Ksh 1,500)
                </label>
              </div>
            </div>

            {/* Design summary & Live Quote */}
            <div className="lg:col-span-5 bg-[#3d060f] p-8 rounded-3xl border border-[#e28a2b]/25 shadow-2xl sticky top-24 flex flex-col justify-between min-h-[480px]">
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-xs font-bold text-[#e28a2b] uppercase tracking-widest">Your Bespoke Summary</span>
                  <span className="text-white text-xs font-mono">Bites Spec</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#1f0105]/60 p-4 rounded-xl space-y-2 border border-white/5">
                    <p className="text-xs"><strong className="text-[#e28a2b]">Occasion:</strong> {celebrationType.toUpperCase()}</p>
                    <p className="text-xs"><strong className="text-[#e28a2b]">Flavor:</strong> {flavor.toUpperCase()}</p>
                    <p className="text-xs"><strong className="text-[#e28a2b]">Character/Theme:</strong> {characterTheme.toUpperCase()}</p>
                    <p className="text-xs"><strong className="text-[#e28a2b]">Tiers:</strong> {sizeTier.toUpperCase()}</p>
                    {includeCupcakes && <p className="text-xs text-yellow-400">✦ INCLUDES MATCHING COOKIES &amp; CUPCAKES BUNDLE</p>}
                  </div>

                  {/* Character Guarantee Stamp */}
                  <div className="p-3 bg-white/5 rounded-xl border-l-4 border-[#e28a2b] text-[11px] text-amber-100/80 leading-relaxed italic">
                    "Any character you want can be put on your cake and it will be guaranteed you'll have a lovely product!"
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Estimated Quote:</span>
                  <span className="text-3xl font-serif text-[#e28a2b] font-bold">Ksh {totalEstimate}</span>
                </div>

                {customInquirySent ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 bg-emerald-600/10 border border-emerald-500/30 rounded-xl text-center text-emerald-400 text-xs font-bold uppercase tracking-wider"
                  >
                    ✦ Cake Inquiry Reserved! Artisans Will Call.
                  </motion.div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#e28a2b] hover:bg-[#d48123] text-[#290207] font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    Reserve This Custom Creation
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Signature Collections Bento Grid */}
      <section ref={collectionsRef} className="px-6 max-w-7xl mx-auto py-24 scroll-mt-16 text-left">
        <div className="mb-16 text-center space-y-3">
          <span className="text-[#e28a2b] font-bold text-xs uppercase tracking-widest">The Taji Lifestyle</span>
          <h2 className="font-headline-lg text-3xl sm:text-4xl text-white font-extrabold">The Litres and Bites Gallery</h2>
          <p className="font-body-md text-amber-100/60 max-w-xl mx-auto">Explore the synthesis of elite water purity and decadent bakery artistry.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Feature Card - The Eats */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-3xl bg-[#3d060f] shadow-lg hover:shadow-2xl transition-all duration-500 h-[480px] border border-white/5">
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-102 opacity-75"
              style={{ backgroundImage: `url(${IMAGES.bentoEats})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent flex flex-col justify-end p-8">
              <span className="text-[#e28a2b] font-bold text-xs uppercase tracking-widest mb-2">Authentic Feasts</span>
              <h3 className="text-white font-headline-md text-3xl font-extrabold">Taji Eats Traditional Cuisine</h3>
              <p className="text-amber-100/70 font-body-md text-sm max-w-md mt-2 leading-relaxed">
                Experience open woodfires and smoky roasted meats coupled with home-pressed ugali.
              </p>
              <button
                onClick={() => onNavigate('eats', 'push')}
                className="mt-4 self-start bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                Go to Taji Eats
              </button>
            </div>
          </div>

          {/* Small Vertical Card - Purity */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-3xl bg-[#1e293b] shadow-lg hover:shadow-2xl transition-all duration-500 h-[480px] border border-white/5">
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-102 opacity-75"
              style={{ backgroundImage: `url(${IMAGES.bentoWater})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0284c7]/95 via-black/25 to-transparent flex flex-col justify-end p-8">
              <span className="text-sky-300 font-bold text-xs uppercase tracking-widest mb-2">Pure Hydration</span>
              <h3 className="text-white font-headline-md text-2xl font-extrabold">Taji Water</h3>
              <p className="text-sky-100/70 text-xs mt-1 leading-relaxed">The cornerstone of all recipes, providing pristine clarity.</p>
              <button
                onClick={() => onNavigate('water', 'push')}
                className="mt-4 self-start bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                Explore Water
              </button>
            </div>
          </div>

          {/* Row 2 - Elegant Cake Focus */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-3xl bg-[#3d060f] shadow-lg hover:shadow-2xl transition-all duration-500 h-[400px] border border-white/5">
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-102 opacity-80"
              style={{ backgroundImage: `url(${IMAGES.bentoCakeRow2Small})` }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#3d060f]/95 border-t border-[#e28a2b]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="font-headline-md text-lg text-white font-bold">Artisanal Cupcakes</h4>
              <p className="text-[#e28a2b] text-[10px] uppercase tracking-widest mt-1">Lovely bite-sized details</p>
            </div>
          </div>

          <div className="md:col-span-8 group relative overflow-hidden rounded-3xl bg-[#3d060f] shadow-lg hover:shadow-2xl transition-all duration-500 h-[400px] border border-white/5">
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-102 opacity-80"
              style={{ backgroundImage: `url(${IMAGES.bentoCakeRow2Large})` }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={onOpenBooking}
                className="bg-[#e28a2b] text-[#290207] px-8 py-4 rounded-xl font-bold font-label-md text-xs uppercase tracking-widest shadow-xl hover:bg-yellow-500 transition-all cursor-pointer"
              >
                Inquire Wedding Galleries
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke Journey - Horizontal Steps */}
      <section className="bg-[#1f0105] py-24 overflow-hidden border-y border-[#e28a2b]/10 text-left">
        <div className="px-6 max-w-7xl mx-auto mb-12 space-y-2">
          <span className="text-[#e28a2b] font-bold text-xs uppercase tracking-widest">The Bakery Craft</span>
          <h2 className="font-headline-lg text-3xl text-white font-extrabold">The Journey of a Bite</h2>
          <p className="font-body-md text-amber-100/60">How we blend pristine Taji Water and premium ingredients into celebratory magic.</p>
        </div>
        <div className="flex overflow-x-auto gap-6 px-6 max-w-7xl mx-auto pb-8 no-scrollbar scroll-smooth">
          {/* Step 1 */}
          <div className="flex-shrink-0 w-[300px] bg-[#2d0207] p-8 rounded-2xl border border-white/5 border-l-4 border-[#e28a2b]">
            <div className="text-[#e28a2b] font-display-lg text-5xl opacity-20 mb-4 select-none font-black">01</div>
            <h4 className="font-headline-md text-lg font-bold mb-2 text-white">Pure Hydration Base</h4>
            <p className="font-body-md text-xs text-amber-100/70 leading-relaxed">
              We mix batters only using filtered Taji Water. Clean hydration allows delicate crumb profiles to rise beautifully.
            </p>
          </div>
          {/* Step 2 */}
          <div className="flex-shrink-0 w-[300px] bg-[#2d0207] p-8 rounded-2xl border border-white/5 border-l-4 border-[#e28a2b]">
            <div className="text-[#e28a2b] font-display-lg text-5xl opacity-20 mb-4 select-none font-black">02</div>
            <h4 className="font-headline-md text-lg font-bold mb-2 text-white">Bespoke Sculpting</h4>
            <p className="font-body-md text-xs text-amber-100/70 leading-relaxed">
              Our chefs translate your chosen themes (safari monkeys, flowers, action heroes) into hand-sculpted sugar figures.
            </p>
          </div>
          {/* Step 3 */}
          <div className="flex-shrink-0 w-[300px] bg-[#2d0207] p-8 rounded-2xl border border-white/5 border-l-4 border-[#e28a2b]">
            <div className="text-[#e28a2b] font-display-lg text-5xl opacity-20 mb-4 select-none font-black">03</div>
            <h4 className="font-headline-md text-lg font-bold mb-2 text-white">Primacy Quality Lock</h4>
            <p className="font-body-md text-xs text-amber-100/70 leading-relaxed">
              Strict visual check ensures your custom character meets our lovely product standards before loading into crates.
            </p>
          </div>
          {/* Step 4 */}
          <div className="flex-shrink-0 w-[300px] bg-[#2d0207] p-8 rounded-2xl border border-white/5 border-l-4 border-[#e28a2b]">
            <div className="text-[#e28a2b] font-display-lg text-5xl opacity-20 mb-4 select-none font-black">04</div>
            <h4 className="font-headline-md text-lg font-bold mb-2 text-white">Joyous Delivery</h4>
            <p className="font-body-md text-xs text-amber-100/70 leading-relaxed">
              Taji Water bottles and character cupcakes arrive together, setting up a pristine culinary centerpiece.
            </p>
          </div>
        </div>
      </section>

      {/* Secure Your Date Submission */}
      <section ref={registryRef} className="px-6 max-w-7xl mx-auto py-24 scroll-mt-16 text-left">
        <div className="bg-[#3d060f] rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 border border-[#e28a2b]/25 shadow-2xl">
          <div className="flex-1 text-center md:text-left space-y-4">
            <span className="text-[#e28a2b] font-bold text-xs uppercase tracking-widest block">The Taji Registry</span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-white font-extrabold">Secure Your Celebration Date</h2>
            <p className="font-body-lg text-sm sm:text-base text-amber-100/80 leading-relaxed">
              Lock in your date with Kisumu &amp; Nairobi's finest custom baker. Join the registry for seasonal gourmet cupcake bundles and VIP catering access.
            </p>
          </div>
          <div className="flex-1 w-full">
            {isRegistered ? (
              <div className="bg-[#290207] p-6 rounded-2xl shadow-inner border border-[#e28a2b]/20 text-center animate-fade-in space-y-3">
                <span className="material-symbols-outlined text-[#e28a2b] text-4xl">verified</span>
                <h4 className="font-headline-md text-lg text-white font-extrabold">Successfully Registered!</h4>
                <p className="font-body-md text-sm text-amber-100/80">Thank you for joining the Taji Registry. We've locked in priority bookings.</p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  className="flex-1 bg-[#1f0105] border border-[#e28a2b]/30 px-5 py-4 rounded-xl focus:outline-none focus:border-[#e28a2b] transition-colors text-white placeholder-amber-100/30 text-sm"
                  placeholder="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-[#e28a2b] text-[#290207] font-bold px-8 py-4 rounded-xl font-label-md text-xs uppercase tracking-widest hover:bg-yellow-500 transition-all cursor-pointer text-center"
                >
                  Join VIP Registry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
