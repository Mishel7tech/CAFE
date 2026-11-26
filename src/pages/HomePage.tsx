import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Coffee, Clock, Phone } from 'lucide-react';
import { CinematicScrollExperience } from '../components/hero/CinematicScrollExperience';
import { ProductCard } from '../components/products/ProductCard';
import { ProductShowcase3D } from '../components/three-d/ProductShowcase3D';
import { PageMeta } from '../components/ui/PageMeta';
import { MENU_ITEMS } from '../data/menu';
import { CAFE_STORES } from '../data/stores';
import { NBC_BRAND_PILLARS, SEASONAL_OFFERS } from '../data/brand';
import { CafeImage } from '../components/ui/CafeImage';
import { Showcase3DType } from '../types/cafe';

const STUDIO_PRESETS: { label: string; type: Showcase3DType; desc: string }[] = [
  {
    label: 'NBC Hot Espresso',
    type: 'hot-cup',
    desc: 'Double-walled cup wrapped in our signature Nothing Before Coffee sleeve & gold band.',
  },
  {
    label: 'Signature Shrappe',
    type: 'iced-glass',
    desc: 'Thick blended cold coffee spun with vanilla ice cream, espresso, and hazelnut swirl.',
  },
  {
    label: 'Sea Salt Cloud',
    type: 'cloud-glass',
    desc: 'Chilled espresso layered beneath airy sea-salt caramel whipped cloud foam.',
  },
  {
    label: 'Ceremonial Matcha',
    type: 'matcha-glass',
    desc: 'Vibrant green matcha poured over crushed strawberry compote & chilled milk.',
  },
];

export const HomePage: React.FC = () => {
  const bestsellers = MENU_ITEMS.filter((m) => m.isBestseller).slice(0, 6);
  const flagshipStores = CAFE_STORES.slice(0, 3);
  const [studioIdx, setStudioIdx] = useState(0);
  const activePreset = STUDIO_PRESETS[studioIdx];

  return (
    <div>
      <PageMeta
        title="Nothing Before Coffee · 3D Café Experience & Store Locator"
        description="Explore Nothing Before Coffee: signature Shrappes, freshly brewed Chikmagalur & Coorg Arabica, Cloud Series, and neighborhood cafés including Kudasan Gandhinagar."
      />

      {/* 7-Chapter GSAP ScrollTrigger 3D Storytelling Hero */}
      <CinematicScrollExperience />

      {/* Bestsellers & Popular Beverages */}
      <section className="relative z-10 py-16 sm:py-24 bg-transparent border-t border-[#3D261C]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium text-[#E5B869] mb-2">
                NBC Signatures
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF6F0] text-balance">
                Most Loved Across Our Cafés
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E5B869] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All 14 Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestsellers.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Product Lab & Brand Story Split */}
      <section className="relative z-10 py-16 sm:py-24 bg-[#140D09]/45 border-t border-[#3D261C]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-6">
              <ProductShowcase3D
                type={activePreset.type}
                title={activePreset.label}
                fallbackImage="/src/assets/images/nbc_shrappe_signature_1795718962166.jpg"
                className="h-[320px] sm:h-[440px]"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#E5B869] mb-2">
                  Interactive 3D Beverage Showcase
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF6F0] leading-tight text-balance">
                  Nothing Comes Before Freshly Brewed Coffee.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#EFE6DA]/75 leading-relaxed">
                  Rotate and inspect our signature vessels in real-time 3D. Founded in Jaipur in 2017 by four school friends, Nothing Before Coffee brings freshly brewed 100% Indian Arabica to every neighborhood.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {STUDIO_PRESETS.map((preset, i) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setStudioIdx(i)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      studioIdx === i
                        ? 'border-[#E5B869] bg-[#C68642]/15 text-[#FAF6F0]'
                        : 'border-[#3D261C] bg-[#1A120E]/60 text-[#EFE6DA]/70 hover:border-[#C68642]/50'
                    }`}
                  >
                    <p className="text-xs font-semibold">{preset.label}</p>
                  </button>
                ))}
              </div>

              <p className="text-xs text-[#EFE6DA]/65 leading-relaxed">
                {activePreset.desc}
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/stores/nothing-before-coffee-in-gandhinagar-69167"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Visit Gandhinagar Store</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Brand Pillars */}
      <section className="relative z-10 py-16 sm:py-24 bg-transparent border-t border-[#3D261C]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-medium text-[#E5B869] mb-2">
              The NBC Standard
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF6F0] text-balance">
              Freshly Brewed Arabica, Never Instant.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NBC_BRAND_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between p-7 rounded-xl bg-[#1A120E]/90 border border-[#3D261C]/60 space-y-5"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#E5B869]">
                    <Coffee className="w-4 h-4" />
                    <span>{pillar.kicker}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#EFE6DA]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#3D261C]/50">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B869] hover:text-[#FAF6F0] transition-colors"
                  >
                    <span>Read Our Journey</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locations Preview */}
      <section className="relative z-10 py-16 sm:py-24 bg-[#140D09]/45 border-t border-[#3D261C]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium text-[#E5B869] mb-2">
                Our Cafés
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF6F0] text-balance">
                Visit a Nothing Before Coffee Bar
              </h2>
            </div>
            <Link
              to="/stores"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E5B869] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Interactive Store Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {flagshipStores.map((st) => (
              <div
                key={st.id}
                className="flex flex-col rounded-xl overflow-hidden bg-[#1A120E] border border-[#3D261C]/60"
              >
                <Link to={`/stores/${st.slug}`} className="aspect-[16/10] overflow-hidden block">
                  <CafeImage
                    src={st.heroImage}
                    alt={st.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-[#E5B869]">
                      {st.city} · {st.state}
                    </p>
                    <Link to={`/stores/${st.slug}`}>
                      <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] hover:text-[#E5B869] transition-colors mt-1">
                        {st.neighborhood}
                      </h3>
                    </Link>
                    <p className="text-xs text-[#EFE6DA]/70 mt-2 leading-relaxed">
                      {st.address}, {st.pincode}
                    </p>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#EFE6DA]/75 pt-3 border-t border-[#3D261C]/50">
                    <p className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#C68642] shrink-0" />
                      <span>{st.hours}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-[#C68642] shrink-0" />
                      <span>{st.phone}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <Link
                      to={`/stores/${st.slug}`}
                      className="flex-1 py-2.5 px-3 rounded-lg bg-[#2B1D16] hover:bg-[#C68642] text-[#FAF6F0] hover:text-[#0D0907] text-xs font-semibold text-center transition-colors"
                    >
                      Store Details
                    </Link>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(st.address)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-xs text-[#EFE6DA]"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-Café Highlight Banner */}
      <section className="relative z-10 py-20 bg-transparent border-t border-[#3D261C]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-gradient-to-r from-[#2B1D16] via-[#1A120E] to-[#140D09] border border-[#C68642]/40 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium text-[#E5B869]">
                {SEASONAL_OFFERS[0].badge}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] text-balance">
                {SEASONAL_OFFERS[0].title}
              </h2>
              <p className="text-sm text-[#EFE6DA]/75 leading-relaxed">
                {SEASONAL_OFFERS[0].description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/offers"
                className="px-6 py-3.5 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Explore Highlights
              </Link>
              <Link
                to="/menu?category=Cold%20Coffee"
                className="px-6 py-3.5 rounded-lg border border-[#EFE6DA]/30 hover:border-[#E5B869] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Explore Shrappes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
