/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ChefHat, 
  Instagram, 
  MessageCircle, 
  Phone,
  Filter,
  X,
  Leaf,
  Flame,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import menuData from './data.json';
import { MenuItem, Category } from './types';

const categories: Category[] = ['All', 'Appetizers', 'Main Course', 'Desserts', 'Signature Cocktails'];

function ItemDetailsModal({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % item.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  // Disable scrolling on body when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: "100%" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 300, mass: 0.8 }}
      className="fixed inset-0 z-[100] bg-charcoal flex flex-col overflow-y-auto no-scrollbar"
    >
      {/* Full-Screen Immersive Image Section */}
      <div className="relative h-[65vh] sm:h-[75vh] w-full flex-shrink-0">
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentImageIndex}
            src={item.images[currentImageIndex]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-black/40" />
        
        {/* Prominent Back/Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 left-6 p-4 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-white active:scale-90 transition-all z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Carousel Controls */}
        {item.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-white active:scale-90 transition-all"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-white active:scale-90 transition-all"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
            
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 px-5 py-2.5 rounded-full bg-black/30 backdrop-blur-xl border border-white/5">
              {item.images.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${i === currentImageIndex ? 'bg-gold w-8' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-1 bg-charcoal px-8 sm:px-12 py-10 pb-20">
        <div className="max-w-2xl mx-auto space-y-10">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">{item.category}</span>
              <div className="h-1 w-1 rounded-full bg-gold/30" />
              {item.isVeg ? (
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-green-400 font-bold">
                  <Leaf className="w-4 h-4" /> VEG
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-red-500 font-bold">
                  <Flame className="w-4 h-4" /> NON-VEG
                </span>
              )}
            </div>
            
            <div className="flex justify-between items-end gap-6">
              <h2 className="font-serif text-5xl sm:text-6xl text-white leading-tight">{item.title}</h2>
              <div className="text-4xl font-serif text-gold font-medium italic border-b border-gold/20 pb-2">${item.price}</div>
            </div>
          </div>
          
          <div className="space-y-12">
            <div className="relative">
              <p className="text-white/60 leading-relaxed text-xl sm:text-2xl font-serif italic text-justify">
                {item.description}
              </p>
              <div className="absolute -left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/40 to-transparent" />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 bg-dark-gray border border-gold/10 rounded-[2.5rem]">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold">Portion Detail</p>
                <p className="text-lg font-medium text-white/80 font-serif">Epicurean Serving</p>
              </div>
              <div className="p-8 bg-dark-gray border border-gold/10 rounded-[2.5rem]">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold">Craft Time</p>
                <p className="text-lg font-medium text-white/80 font-serif">15 - 20 Mins</p>
              </div>
            </div>

            <div className="pt-10 border-t border-white/5 flex items-center justify-center text-center">
              <div>
                <p className="text-gold font-serif italic text-lg mb-2">Chef's Signature Recommendation</p>
                <p className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed uppercase tracking-wider">
                  Enhance your journey with our sommelier's hand-picked pairings and seasonal nectar selections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [priceRange, setPriceRange] = useState<number>(150);
  const [showOnlyVeg, setShowOnlyVeg] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    return (menuData as MenuItem[]).filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesPrice = item.price <= priceRange;
      const matchesVeg = !showOnlyVeg || item.isVeg;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesVeg;
    });
  }, [searchQuery, selectedCategory, priceRange, showOnlyVeg]);

  return (
    <div className="min-h-screen bg-charcoal text-white selection:bg-gold/30">
      <AnimatePresence>
        {selectedItem && (
          <ItemDetailsModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-50 bg-charcoal/80 backdrop-blur-xl border-b border-gold/10 px-6 py-4 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => {
            setSelectedCategory('All');
            setSearchQuery('');
          }}
        >
          <div className="w-10 h-10 aspect-square rounded-full border border-gold/30 flex items-center justify-center bg-dark-gray shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            <ChefHat className="w-5 h-5 text-gold" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-semibold tracking-tight text-gold">ELYSIUM</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">Fine Dining Experience</p>
          </div>
        </motion.div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`p-2.5 rounded-full border transition-all ${isFilterOpen ? 'bg-gold border-gold text-charcoal' : 'border-white/10 text-white'}`}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8"
        >
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-gold/50" />
          </div>
          <input 
            type="text"
            placeholder="Search our culinary creations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-dark-gray border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-gold/30 transition-all placeholder:text-white/20 shadow-inner"
          />
        </motion.div>

        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-8 space-y-6"
            >
              <div className="p-6 bg-dark-gray rounded-3xl border border-gold/10">
                <div className="space-y-6 text-sm">
                  <div>
                    <p className="text-gold font-serif mb-3 italic">Selection</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-full border transition-all text-xs ${
                            selectedCategory === cat 
                              ? 'bg-gold text-charcoal border-gold font-semibold shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                              : 'border-white/10 text-white/60 hover:border-gold/30'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <p className="text-gold font-serif italic text-base">Price Cap</p>
                        <span className="text-gold font-bold text-lg">${priceRange}</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="150" 
                        step="5"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full accent-gold h-1 bg-white/5 rounded-full appearance-none cursor-pointer"
                      />
                    </div >

                    <div className="flex items-center justify-between p-4 bg-charcoal/50 rounded-2xl border border-white/5">
                      <div>
                        <p className="text-gold font-serif italic text-base leading-none mb-1">Vegetarian Only</p>
                        <p className="text-[10px] text-white/30 uppercase tracking-widest leading-none">Filter plant-based specialties</p>
                      </div>
                      <button 
                        onClick={() => setShowOnlyVeg(!showOnlyVeg)}
                        className={`w-14 h-8 rounded-full p-1 transition-all flex items-center ${showOnlyVeg ? 'bg-gold' : 'bg-white/10'}`}
                      >
                        <motion.div 
                          animate={{ x: showOnlyVeg ? 24 : 0 }}
                          className="w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center p-1"
                        >
                          <Leaf className={`w-full h-full ${showOnlyVeg ? 'text-gold opacity-100' : 'text-charcoal opacity-20'}`} />
                        </motion.div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Improved Horizontal Scrolling for Categories */}
        <div className="relative group/scroll mb-8">
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar scroll-smooth px-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-6 py-3 rounded-xl border transition-all text-[12px] uppercase tracking-[0.15em] font-semibold ${
                  selectedCategory === cat 
                    ? 'bg-gold/10 text-gold border-gold/40 shadow-inner shadow-gold/5' 
                    : 'border-white/5 bg-white/5 text-white/40 hover:text-white/70 hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {/* Subtle scroll indicator for mobile */}
          <div className="absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-charcoal to-transparent pointer-events-none sm:hidden" />
          <div className="absolute left-0 top-0 bottom-4 w-12 bg-gradient-to-r from-charcoal to-transparent pointer-events-none sm:hidden" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-8 pb-24">
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedItem(item)}
                  className="group relative bg-dark-gray rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-500 cursor-pointer hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
                >
                  <div className="relative aspect-[1.1/1] sm:aspect-[1.4/1] overflow-hidden">
                    <img 
                      src={item.images[0]} 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute top-3 right-3 sm:top-6 sm:right-6 flex flex-col gap-2 sm:gap-3">
                      {item.isVeg ? (
                        <div className="p-1.5 sm:p-2.5 bg-green-500/10 backdrop-blur-xl rounded-full border border-green-500/20 shadow-lg">
                          <Leaf className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                        </div>
                      ) : (
                        <div className="p-1.5 sm:p-2.5 bg-red-500/10 backdrop-blur-xl rounded-full border border-red-500/20 shadow-lg">
                          <Flame className="w-3 h-3 sm:w-4 sm:h-4 text-red-400" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-4 sm:p-10">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-1 sm:gap-4 mb-2 sm:mb-4">
                      <h3 className="font-serif text-lg sm:text-3xl text-white group-hover:text-gold transition-colors duration-300 leading-tight line-clamp-1">
                        {item.title}
                      </h3>
                      <span className="text-gold font-serif text-sm sm:text-2xl font-bold bg-gold/5 px-2 sm:px-4 py-0.5 sm:py-1 rounded-full border border-gold/10">
                        ${item.price}
                      </span>
                    </div>
                    <p className="hidden sm:block text-sm text-white/40 leading-relaxed font-light mb-8 line-clamp-2 italic">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold text-gold group-hover:translate-x-2 transition-transform duration-500">
                      Explore Details <ArrowRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-32 text-center"
              >
                <div className="w-24 h-24 mx-auto rounded-full border border-gold/10 flex items-center justify-center mb-10 bg-gold/5">
                  <ChefHat className="w-10 h-10 text-gold opacity-30" />
                </div>
                <h3 className="font-serif text-4xl text-white/90 italic mb-4">Palate Not Satiated?</h3>
                <p className="text-white/30 max-w-sm mx-auto font-light leading-relaxed mb-10">Our culinary team is ready to assist. Adjust your criteria to discover alternate masterpieces.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setPriceRange(150);
                    setShowOnlyVeg(false);
                  }}
                  className="px-10 py-4 rounded-full border border-gold text-gold hover:bg-gold hover:text-charcoal transition-all font-bold uppercase tracking-widest text-[11px] shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                >
                  Reset Curation
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Restaurant Details Footer */}
        <motion.footer 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 mb-32 pt-16 border-t border-gold/10 space-y-16"
        >
          {/* Brand Identity */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full border border-gold/30 flex items-center justify-center bg-dark-gray shadow-[0_0_20px_rgba(212,175,55,0.1)] mb-6">
              <ChefHat className="w-8 h-8 text-gold" />
            </div>
            <h2 className="font-serif text-4xl text-gold tracking-tight">ELYSIUM</h2>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-medium max-w-xs mx-auto leading-relaxed">
              Where culinary artistry meets the pinnacle of luxury dining.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm max-w-2xl mx-auto">
            {/* Address & Location */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-gold">
                <div className="w-8 h-8 rounded-lg bg-gold/5 flex items-center justify-center border border-gold/10">
                  <ArrowRight className="w-4 h-4 rotate-[-45deg]" />
                </div>
                <h4 className="font-serif text-xl italic leading-none">Location</h4>
              </div>
              <div className="space-y-2 text-white/50 leading-relaxed font-light pl-11 text-left">
                <p>124 Grand Avenua, Luxury District</p>
                <p>Metropolis, NY 10012</p>
                <button className="text-gold text-[10px] uppercase tracking-widest font-bold pt-2 border-b border-gold/20 pb-0.5 hover:border-gold transition-all">
                  Open in Maps
                </button>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-gold">
                <div className="w-8 h-8 rounded-lg bg-gold/5 flex items-center justify-center border border-gold/10">
                  <Phone className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-xl italic leading-none">Connect</h4>
              </div>
              <div className="space-y-3 pl-11 text-left">
                <a href="tel:+12125550198" className="block text-white/70 hover:text-gold transition-colors font-medium">
                  +1 (212) 555-0198
                </a>
                <a href="mailto:concierge@elysium.com" className="block text-white/50 hover:text-gold transition-colors font-light">
                  concierge@elysium.com
                </a>
                <div className="flex gap-4 pt-4">
                  <Instagram className="w-5 h-5 text-gold/50 cursor-pointer hover:text-gold transition-all" />
                  <MessageCircle className="w-5 h-5 text-gold/50 cursor-pointer hover:text-gold transition-all" />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-16 pb-8 text-center">
            <p className="text-[9px] uppercase tracking-[0.5em] text-white/20">
              © 2026 Elysium Culinary Group. All rights reserved.
            </p>
          </div>
        </motion.footer>
      </main>

      <div className="fixed bottom-8 right-6 z-[60] flex flex-col gap-4">
        <motion.a
          href="#"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-14 h-14 rounded-full bg-dark-gray border border-white/10 flex items-center justify-center shadow-2xl relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Instagram className="w-6 h-6 text-white/70 group-hover:text-white transition-all" />
        </motion.a>
        <motion.a
          href="https://wa.me/yournumber"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="w-14 h-14 rounded-full bg-dark-gray border border-white/10 flex items-center justify-center shadow-2xl relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <MessageCircle className="w-6 h-6 text-white/70 group-hover:text-green-400 transition-all" />
        </motion.a>
        <motion.a
          href="tel:+1234567890"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="w-16 h-16 rounded-full bg-gold flex items-center justify-center shadow-[0_10px_40px_rgba(212,175,55,0.4)] border border-white/20 active:shadow-none"
        >
          <Phone className="w-7 h-7 text-charcoal" />
        </motion.a>
      </div>

      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[180px] -z-10 rounded-full" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-gold/5 blur-[180px] -z-10 rounded-full" />
    </div>
  );
}
