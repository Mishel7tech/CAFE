import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { SEASONAL_OFFERS } from '../data/brand';
import { MENU_ITEMS } from '../data/menu';
import { CafeImage } from '../components/ui/CafeImage';
import { ProductCard } from '../components/products/ProductCard';
import { PageMeta } from '../components/ui/PageMeta';

export const OffersPage: React.FC = () => {
  const combos = MENU_ITEMS.filter((m) => m.category === 'Combos');

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title="Seasonal Highlights & Café Pairings · Nothing Before Coffee"
        description="Explore seasonal beverage collections, morning pairings, and curated café highlights at Nothing Before Coffee."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-2xl space-y-3 pb-8 border-b border-[#3D261C]/60">
          <p className="text-xs font-medium text-[#E5B869]">
            In-Café Highlights
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0]">
            Seasonal Highlights &amp; Pairings
          </h1>
          <p className="text-sm sm:text-base text-[#EFE6DA]/75 leading-relaxed">
            Discover our seasonal pourings, thick blended Shrappes, and freshly toasted continental pairings served daily across Nothing Before Coffee cafés.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SEASONAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col rounded-xl bg-[#1A120E] border border-[#3D261C]/70 overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <CafeImage
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs text-[#E5B869]">
                    {offer.badge} · {offer.validUntil}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#FAF6F0] mt-1.5">
                    {offer.title}
                  </h2>
                  <p className="text-xs font-medium text-[#EFE6DA]/60 mt-1">
                    {offer.subtitle}
                  </p>
                  <p className="text-sm text-[#EFE6DA]/75 mt-2.5 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#3D261C]/60 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#EFE6DA]/50">In-Café Availability</p>
                    <p className="text-xs font-medium text-[#FAF6F0] truncate">
                      {offer.availability}
                    </p>
                  </div>
                  <Link
                    to="/stores"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Find Café</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Combos */}
        <section className="pt-12 border-t border-[#3D261C]/60">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-medium text-[#E5B869] mb-1">
                In-Café Pairings
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#FAF6F0]">
                Signature Coffee &amp; Bistro Combos
              </h2>
            </div>
            <Link
              to="/menu?category=Combos"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5B869] hover:underline"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {combos.map((c) => (
              <ProductCard key={c.id} item={c} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

