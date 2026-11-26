import React, { useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Clock, Navigation, Check, Coffee } from 'lucide-react';
import { CAFE_STORES } from '../data/stores';
import { MENU_ITEMS } from '../data/menu';
import { CafeImage } from '../components/ui/CafeImage';
import { ProductCard } from '../components/products/ProductCard';
import { PageMeta } from '../components/ui/PageMeta';

export const StoreDetailPage: React.FC = () => {
  const { slug } = useParams();
  const store = useMemo(
    () => CAFE_STORES.find((s) => s.slug === slug) || CAFE_STORES[0],
    [slug]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [store.slug]);

  const localFavorites = MENU_ITEMS.filter((m) => m.isBestseller).slice(0, 3);

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title={store.name}
        description={`Visit ${store.name} at ${store.address}. Open ${store.hours}.`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Link
          to="/stores"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#EFE6DA]/70 hover:text-[#E5B869] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Locations</span>
        </Link>

        {/* Store Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[#E5B869]">
              {store.city} · {store.state} · {store.neighborhood}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0] leading-tight">
              {store.name}
            </h1>
            <p className="text-sm sm:text-base text-[#EFE6DA]/75 leading-relaxed">
              {store.address}, {store.pincode}
            </p>

            <div className="space-y-2.5 text-sm text-[#EFE6DA]/85 pt-2">
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C68642] shrink-0" />
                <span>{store.hours}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C68642] shrink-0" />
                <span>{store.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#C68642] shrink-0" />
                <span>{store.neighborhood}</span>
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs text-[#EFE6DA]/60 mb-2">Bar Amenities</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#FAF6F0]/85">
                {store.amenities.map((a) => (
                  <li key={a} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#E5B869]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-xs font-bold uppercase tracking-wider text-[#FAF6F0]"
              >
                <Coffee className="w-4 h-4" />
                <span>Explore Full Café Menu</span>
              </Link>
              <a
                href={`tel:${store.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-xs font-bold uppercase tracking-wider text-[#FAF6F0]"
              >
                <Phone className="w-4 h-4" />
                <span>Call Bar</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/10] rounded-xl overflow-hidden border border-[#3D261C]">
              <CafeImage
                src={store.gallery[0]}
                alt={store.name}
                className="w-full h-full object-cover"
              />
            </div>
            {store.gallery.slice(1).map((img, i) => (
              <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden border border-[#3D261C]">
                <CafeImage
                  src={img}
                  alt={`${store.neighborhood} brew view ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Store Popular Menu */}
        <section className="pt-12 border-t border-[#3D261C]/60">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#E5B869] mb-1">
                Served Fresh Daily
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#FAF6F0]">
                Signature Picks in {store.city}
              </h2>
            </div>
            <Link to="/menu" className="text-xs font-medium text-[#E5B869] hover:underline">
              Full Menu
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {localFavorites.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Store Highlights */}
        <section className="pt-12 border-t border-[#3D261C]/60">
          <h2 className="font-display text-3xl font-semibold text-[#FAF6F0] mb-8">
            At {store.neighborhood}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {store.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#1A120E]/90 border border-[#3D261C]/60 space-y-3"
              >
                <p className="text-xs font-medium text-[#E5B869]">
                  0{idx + 1} · Café Highlight
                </p>
                <p className="text-sm text-[#EFE6DA]/85 leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
