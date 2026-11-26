import React from 'react';
import { Link } from 'react-router-dom';
import { X, MapPin, ArrowUpRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../lib/utils';
import { CafeImage } from '../ui/CafeImage';

export const ProductQuickModal: React.FC = () => {
  const { quickViewItem, setQuickViewItem } = useStore();

  if (!quickViewItem) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewItem(null)}
          className="fixed inset-0 bg-black/75"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative z-10 w-full max-w-2xl bg-[#1A120E] border border-[#3D261C] rounded-xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-label={`Details for ${quickViewItem.name}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-56 md:h-full min-h-[260px] bg-[#0D0907]">
              <CafeImage
                src={quickViewItem.image}
                alt={quickViewItem.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setQuickViewItem(null)}
                aria-label="Close modal"
                className="md:hidden absolute top-3 right-3 p-2 rounded-lg bg-[#0D0907]/85 text-[#FAF6F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#E5B869]">
                    {quickViewItem.category} · {quickViewItem.dietary} · {quickViewItem.servingStyle}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] mt-1">
                    {quickViewItem.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickViewItem(null)}
                  aria-label="Close modal"
                  className="hidden md:flex p-1.5 rounded-lg text-[#EFE6DA]/60 hover:text-[#FAF6F0]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-[#EFE6DA]/75 leading-relaxed">
                {quickViewItem.longDescription}
              </p>

              {/* Ingredients */}
              <div>
                <p className="text-xs font-medium text-[#EFE6DA]/60 mb-2">
                  Crafted With
                </p>
                <ul className="space-y-1.5 text-xs text-[#FAF6F0]/85">
                  {quickViewItem.ingredients.map((ing) => (
                    <li key={ing} className="inline-flex items-center gap-1.5 mr-4">
                      <Check className="w-3.5 h-3.5 text-[#E5B869]" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* In-Cafe Serving Sizes */}
              <div>
                <p className="text-xs font-medium text-[#EFE6DA]/60 mb-2">
                  In-Café Serving Sizes
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {quickViewItem.sizes.map((s) => (
                    <div
                      key={s.label}
                      className="px-3 py-2 rounded-lg border border-[#3D261C] bg-[#0D0907]/60 text-xs"
                    >
                      <div className="flex items-center justify-between font-semibold text-[#FAF6F0]">
                        <span>{s.label}</span>
                        <span className="text-[#E5B869] tabular-nums">
                          {formatINR(quickViewItem.price + s.priceDelta)}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#EFE6DA]/55">{s.volume}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  to={`/menu/${quickViewItem.slug}`}
                  onClick={() => setQuickViewItem(null)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Inspect in 3D &amp; Full Notes</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/stores/nothing-before-coffee-in-gandhinagar-69167"
                  onClick={() => setQuickViewItem(null)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-[#FAF6F0] text-xs font-medium transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#E5B869]" />
                  <span>Enjoy at Nearest NBC Café</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
