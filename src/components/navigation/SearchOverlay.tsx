import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, MapPin, Coffee, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { MENU_ITEMS } from '../../data/menu';
import { CAFE_STORES } from '../../data/stores';
import { formatINR } from '../../lib/utils';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        items: MENU_ITEMS.filter((m) => m.isBestseller).slice(0, 4),
        stores: CAFE_STORES.slice(0, 3),
      };
    }
    return {
      items: MENU_ITEMS.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      ).slice(0, 6),
      stores: CAFE_STORES.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q) ||
          s.neighborhood.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  const handleNavigate = (path: string) => {
    setIsSearchOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-[#0D0907]/85 flex items-start justify-center pt-20 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#1A120E] border border-[#3D261C] rounded-xl overflow-hidden shadow-2xl"
            role="dialog"
            aria-label="Search menu and cafes"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#3D261C]">
              <Search className="w-5 h-5 text-[#E5B869] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search espresso, shrappe, matcha, sandwiches, or cities..."
                className="w-full bg-transparent text-sm text-[#FAF6F0] placeholder:text-[#EFE6DA]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-md text-[#EFE6DA]/70 hover:text-[#FAF6F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#E5B869] mb-2.5">
                  {query ? 'Matching Menu Creations' : 'Popular Beverages & Bites'}
                </p>
                {results.items.length === 0 ? (
                  <p className="text-sm text-[#EFE6DA]/60 py-2">
                    No menu items match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="divide-y divide-[#3D261C]/50">
                    {results.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavigate(`/menu/${item.slug}`)}
                        className="w-full flex items-center justify-between gap-4 py-2.5 px-2 rounded-lg hover:bg-[#2B1D16]/60 text-left transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Coffee className="w-4 h-4 text-[#C68642] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#FAF6F0] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#EFE6DA]/60 truncate">
                              {item.category} · {item.dietary}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-[#E5B869] tabular-nums shrink-0">
                          {formatINR(item.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-[#E5B869] mb-2.5">
                  {query ? 'Matching Cafés' : 'Featured Café Locations'}
                </p>
                {results.stores.length === 0 ? (
                  <p className="text-sm text-[#EFE6DA]/60 py-2">
                    No café locations match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="divide-y divide-[#3D261C]/50">
                    {results.stores.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handleNavigate(`/stores/${st.slug}`)}
                        className="w-full flex items-center justify-between gap-4 py-2.5 px-2 rounded-lg hover:bg-[#2B1D16]/60 text-left transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <MapPin className="w-4 h-4 text-[#C68642] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#FAF6F0] truncate">
                              {st.name}
                            </p>
                            <p className="text-xs text-[#EFE6DA]/60 truncate">
                              {st.neighborhood} · {st.hours}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#EFE6DA]/50 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
