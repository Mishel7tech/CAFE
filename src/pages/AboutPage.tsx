import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/ui/PageMeta';
import { CafeImage } from '../components/ui/CafeImage';
import { TEAM_MEMBERS } from '../data/brand';

const GALLERY_IMAGES = [
  {
    src: '/src/assets/images/cafe_interior_flagship_1795718241504.jpg',
    caption: 'Warm Espresso Bar & Cozy Community Seating',
  },
  {
    src: '/src/assets/images/nbc_shrappe_signature_1795718962166.jpg',
    caption: 'NBC Signature Shrappes — Choco, Hazelnut & Biscoff',
  },
  {
    src: '/src/assets/images/product_hot_espresso_cappuccino_1795718238612.jpg',
    caption: 'Freshly Pulled Chikmagalur & Coorg Arabica',
  },
  {
    src: '/src/assets/images/nbc_mocktails_garlic_bread_1795718962651.jpg',
    caption: 'Masala Garlic Bread, Peri Peri Fries & Kiwi Mojito',
  },
];

const TIMELINE = [
  {
    year: '2017',
    title: 'Four Friends, One Jaipur Café',
    detail:
      'Founded in Jaipur by Akshay Kedia, Anand Jain, Ankesh Jain, and Shubham Bhandari to make freshly brewed specialty coffee accessible to every coffee lover.',
  },
  {
    year: '2019',
    title: 'Signature Shrappe Phenomenon',
    detail:
      'Introduced the iconic Shrappe—our thick, velvety blended cold coffee that quickly became a cult favorite across Rajasthan and Gujarat.',
  },
  {
    year: '2022',
    title: 'Expanding Across Emerging Cities',
    detail:
      'Grew rapidly across Tier-1, Tier-2, and Tier-3 cities including Gandhinagar (Siddhraj Z Square, Kudasan), Ahmedabad, Udaipur, and Delhi NCR.',
  },
  {
    year: '2026',
    title: '100+ Cafés & Global Footprint',
    detail:
      'Serving over 100 handcrafted beverages across 100+ stores in India and expanding internationally while staying true to "Nothing comes before coffee."',
  },
];

export const AboutPage: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState(0);

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title="Our Story · Founded in Jaipur 2017"
        description="Discover how four school friends founded Nothing Before Coffee in 2017 in Jaipur, bringing freshly brewed Indian Arabica and signature Shrappes to 100+ cafés."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Hero Statement */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[#E5B869]">
              Our Story · Est. 2017 · Jaipur
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#FAF6F0] leading-[1.06] text-balance">
              Nothing Comes Before Great Freshly Brewed Coffee.
            </h1>
            <p className="text-base text-[#EFE6DA]/75 leading-relaxed">
              Nothing Before Coffee began in 2017 when four school friends—Akshay Kedia, Anand Jain, Ankesh Jain, and Shubham Bhandari—asked why freshly brewed coffee had to be intimidating or overpriced. Today, NBC brings Chikmagalur &amp; Coorg Arabica, our signature Shrappe, and cozy neighborhood cafés to cities across India.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Explore the Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/stores/nothing-before-coffee-in-gandhinagar-69167"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Visit Gandhinagar Bar</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#3D261C]">
              <CafeImage
                src="/src/assets/images/cafe_interior_flagship_1795718241504.jpg"
                alt="Nothing Before Coffee interior bar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Philosophy / Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#3D261C]/60">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[#E5B869]">01. Origin</p>
            <h2 className="font-display text-2xl font-semibold text-[#FAF6F0]">
              Chikmagalur &amp; Coorg Beans
            </h2>
            <p className="text-sm text-[#EFE6DA]/75 leading-relaxed">
              Every espresso shot and cold brew base is crafted from 100% Indian Arabica harvested in Karnataka’s lush western ghats.
            </p>
          </div>
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[#E5B869]">02. Promise</p>
            <h2 className="font-display text-2xl font-semibold text-[#FAF6F0]">
              Pocket-Friendly Craft
            </h2>
            <p className="text-sm text-[#EFE6DA]/75 leading-relaxed">
              Real espresso, authentic flavor infusions, and generous café portions priced welcomingly for students, creators, and families.
            </p>
          </div>
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[#E5B869]">03. Menu Depth</p>
            <h2 className="font-display text-2xl font-semibold text-[#FAF6F0]">
              100+ Handcrafted Options
            </h2>
            <p className="text-sm text-[#EFE6DA]/75 leading-relaxed">
              From Black &amp; White classics and thick Shrappes to Cloud Series, Matcha, Brain Freezers, and hot continental bites.
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section className="pt-12 border-t border-[#3D261C]/60">
          <p className="text-xs font-medium text-[#E5B869] mb-2">Milestones</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] mb-10">
            From One Jaipur Outlet to 100+ Cafés
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((t) => (
              <div
                key={t.year}
                className="p-6 rounded-xl bg-[#1A120E] border border-[#3D261C]/60 space-y-2.5"
              >
                <p className="font-display text-3xl font-bold text-[#E5B869] tabular-nums">
                  {t.year}
                </p>
                <h3 className="text-base font-semibold text-[#FAF6F0]">{t.title}</h3>
                <p className="text-sm text-[#EFE6DA]/70 leading-relaxed">{t.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Gallery */}
        <section className="pt-12 border-t border-[#3D261C]/60 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#E5B869] mb-2">Inside NBC</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0]">
              Café &amp; Beverage Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 aspect-[16/10] rounded-xl overflow-hidden border border-[#3D261C] relative">
              <CafeImage
                src={GALLERY_IMAGES[selectedImg].src}
                alt={GALLERY_IMAGES[selectedImg].caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                <p className="text-sm font-medium text-[#FAF6F0]">
                  {GALLERY_IMAGES[selectedImg].caption}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
              {GALLERY_IMAGES.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImg(i)}
                  className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition-colors ${
                    selectedImg === i
                      ? 'border-[#E5B869] bg-[#1A120E]'
                      : 'border-[#3D261C]/60 bg-[#140D09] hover:border-[#C68642]/50'
                  }`}
                >
                  <CafeImage
                    src={img.src}
                    alt={img.caption}
                    className="w-16 h-12 rounded object-cover shrink-0"
                  />
                  <span className="text-xs font-medium text-[#EFE6DA]/85 line-clamp-2">
                    {img.caption}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Team Showcase */}
        <section className="pt-12 border-t border-[#3D261C]/60">
          <p className="text-xs font-medium text-[#E5B869] mb-2">Founders &amp; Bar Teams</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] mb-10">
            The People Behind Nothing Before Coffee
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((m) => (
              <div
                key={m.id}
                className="p-6 rounded-xl bg-[#1A120E] border border-[#3D261C]/60 space-y-3"
              >
                <p className="text-xs text-[#E5B869]">{m.origin}</p>
                <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                  {m.name}
                </h3>
                <p className="text-xs font-medium text-[#EFE6DA]/65">{m.role}</p>
                <p className="text-sm text-[#EFE6DA]/75 leading-relaxed pt-2 border-t border-[#3D261C]/50">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
