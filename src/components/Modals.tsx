import React, { useState } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StoryModal({ isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl relative border border-black/10 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-black/5"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <div className="space-y-6 text-left">
          <span className="font-label-md text-xs text-primary uppercase tracking-[0.2em]">Our Heritage</span>
          <h3 className="font-display-lg text-3xl text-on-surface leading-tight border-b pb-4">The Standard of Excellence</h3>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            Founded with a singular mission—to refine the moments of everyday life—Taji represents the peak of craftsmanship. We believe that true vitality is achieved when purity and indulgence are unified.
          </p>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            From sourcing the purest aquifers to personally overseeing our micro-filtration bottling facilities, every drop is an expression of our devotion. Our cake artisans pair this pristine water with world-class confectionery ingredients, crafting celebrations that are grounded in excellence.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 text-center">
            <div className="bg-background p-4 rounded-xl">
              <span className="block text-primary font-display-lg text-2xl">NBO</span>
              <span className="text-xs uppercase tracking-wider text-[#bdc9cb] font-semibold mt-1 block">Nairobi</span>
            </div>
            <div className="bg-background p-4 rounded-xl">
              <span className="block text-primary font-display-lg text-2xl">MBA</span>
              <span className="text-xs uppercase tracking-wider text-[#bdc9cb] font-semibold mt-1 block">Mombasa</span>
            </div>
            <div className="bg-background p-4 rounded-xl">
              <span className="block text-primary font-display-lg text-2xl">KSM</span>
              <span className="text-xs uppercase tracking-wider text-[#bdc9cb] font-semibold mt-1 block">Kisumu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StoreFinderModal({ isOpen, onClose }: ModalProps) {
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState<'all' | 'nairobi' | 'mombasa' | 'kisumu'>('all');

  if (!isOpen) return null;

  const boutiques = [
    { name: 'Taji Flagship Nairobi', city: 'nairobi', address: 'Westlands Square, Nairobi', hours: '8:00 AM - 9:00 PM', tel: '+254 711 223344' },
    { name: 'Taji Boutique Mombasa', city: 'mombasa', address: 'Nyali Cinemax Mall, Mombasa', hours: '9:00 AM - 10:00 PM', tel: '+254 722 556677' },
    { name: 'Taji Nyamasaria Branch', city: 'kisumu', address: 'Nyamasaria Bypass, Kisumu', hours: '7:30 AM - 8:30 PM', tel: '+254 733 889900' }
  ];

  const filtered = boutiques.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.address.toLowerCase().includes(search.toLowerCase());
    const matchesCity = selectedCity === 'all' || b.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl relative border border-black/10 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-black/5"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <div className="space-y-6 text-left">
          <span className="font-label-md text-xs text-primary uppercase tracking-[0.2em]">Store Locator</span>
          <h3 className="font-display-lg text-3xl text-on-surface leading-tight">Find a Taji Boutique</h3>

          {/* Search and Tabs */}
          <div className="space-y-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">search</span>
              <input
                type="text"
                placeholder="Search by name or street..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-background border border-[#bdc9cb] rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary text-on-surface"
              />
            </div>
            <div className="flex gap-2 border-b pb-2 overflow-x-auto no-scrollbar">
              {(['all', 'nairobi', 'mombasa', 'kisumu'] as const).map(city => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-colors cursor-pointer ${
                    selectedCity === city
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-background text-secondary hover:text-primary'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Boutiques list */}
          <div className="space-y-4 overflow-y-auto max-h-[300px] pr-2">
            {filtered.length > 0 ? (
              filtered.map((b, idx) => (
                <div key={idx} className="bg-background p-5 rounded-xl border border-black/5 flex justify-between items-start gap-4">
                  <div className="space-y-1.5">
                    <h4 className="font-headline-md text-base text-primary font-bold">{b.name}</h4>
                    <p className="font-body-md text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">location_on</span> {b.address}
                    </p>
                    <p className="font-body-md text-xs text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">schedule</span> {b.hours}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <a
                      href={`tel:${b.tel.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 bg-white text-primary text-xs uppercase tracking-wider font-semibold px-3 py-2 rounded-lg border border-primary/20 hover:bg-primary hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined text-xs">call</span> {b.tel}
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-sm text-secondary/70 py-8">No boutiques found matching the search criteria.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeliveryModal({ isOpen, onClose }: ModalProps) {
  const [productType, setProductType] = useState<'water' | 'cake'>('water');
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isOrdered, setIsOrdered] = useState(false);

  if (!isOpen) return null;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName && customerPhone && address) {
      setIsOrdered(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative border border-black/10 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-black/5"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {isOrdered ? (
          <div className="text-center py-8 space-y-4 animate-fade-in">
            <span className="material-symbols-outlined text-primary text-6xl">check_circle</span>
            <h3 className="font-display-lg text-2xl text-primary font-bold">Order Received!</h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              We have received your order for the Taji delivery. An concierge representative will call you shortly on <strong>{customerPhone}</strong> to verify your details.
            </p>
            <button
              onClick={() => {
                setIsOrdered(false);
                onClose();
              }}
              className="w-full bg-primary text-white py-3.5 rounded-xl font-label-md uppercase tracking-wider text-xs font-semibold cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleOrderSubmit} className="space-y-6 text-left">
            <span className="font-label-md text-xs text-primary uppercase tracking-[0.2em]">Refined Delivery</span>
            <h3 className="font-display-lg text-2xl text-on-surface leading-tight">Order Now</h3>

            {/* Product Type Selector */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setProductType('water')}
                className={`py-3.5 rounded-xl text-xs uppercase tracking-wider font-semibold border transition-all cursor-pointer ${
                  productType === 'water'
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-background text-secondary border-black/5 hover:border-primary/20'
                }`}
              >
                Taji Water (Litres)
              </button>
              <button
                type="button"
                onClick={() => setProductType('cake')}
                className={`py-3.5 rounded-xl text-xs uppercase tracking-wider font-semibold border transition-all cursor-pointer ${
                  productType === 'cake'
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-background text-secondary border-black/5 hover:border-primary/20'
                }`}
              >
                Taji Cakes (Bites)
              </button>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg bg-background flex items-center justify-center font-bold text-secondary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg bg-background flex items-center justify-center font-bold text-secondary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                  placeholder="e.g. +254 700 000000"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Delivery Address</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                  placeholder="Street name, estate, house number..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-xl font-label-md uppercase tracking-widest text-xs font-semibold hover:opacity-90 transition-all active:scale-95 cursor-pointer"
            >
              Submit Order
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function BookingModal({ isOpen, onClose }: ModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen) return null;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && eventDate) {
      setIsBooked(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative border border-black/10 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-black/5"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {isBooked ? (
          <div className="text-center py-8 space-y-4 animate-fade-in">
            <span className="material-symbols-outlined text-primary text-6xl">favorite</span>
            <h3 className="font-display-lg text-2xl text-primary font-bold">Booking Request Sent</h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Your bespoke celebration consultation has been initiated. Our wedding coordinator will contact you at <strong>{email}</strong> to finalize details.
            </p>
            <button
              onClick={() => {
                setIsBooked(false);
                onClose();
              }}
              className="w-full bg-primary text-white py-3.5 rounded-xl font-label-md uppercase tracking-wider text-xs font-semibold cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="space-y-6 text-left">
            <span className="font-label-md text-xs text-primary uppercase tracking-[0.2em]">Bespoke Confectionery</span>
            <h3 className="font-display-lg text-2xl text-on-surface leading-tight">Artisanal Consulting</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                  placeholder="e.g. Grace Wanjiku"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                  placeholder="e.g. grace@example.com"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Celebration Date</label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={e => setEventDate(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-1">Special Requirements</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full bg-background border border-[#bdc9cb] rounded-lg p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                  placeholder="Flavors, tiers, estimated guests..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-xl font-label-md uppercase tracking-widest text-xs font-semibold hover:opacity-90 transition-all active:scale-95 cursor-pointer"
            >
              Schedule Consultation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
