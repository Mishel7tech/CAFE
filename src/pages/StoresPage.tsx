import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Search, Navigation, ArrowRight } from 'lucide-react';
import { CAFE_STORES } from '../data/stores';
import { CafeImage } from '../components/ui/CafeImage';
import { PageMeta } from '../components/ui/PageMeta';

export const StoresPage: React.FC = () => {
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [focusedId, setFocusedId] = useState<string>(CAFE_STORES[0].id);

  const cities = useMemo(
    () => ['All', ...Array.from(new Set(CAFE_STORES.map((s) => s.city)))],
    []
  );

  const filteredStores = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAFE_STORES.filter((s) => {
      const cityMatch = cityFilter === 'All' || s.city === cityFilter;
      const queryMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.neighborhood.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q);
      return cityMatch && queryMatch;
    });
  }, [cityFilter, query]);

  const focusedStore =
    filteredStores.find((s) => s.id === focusedId) || filteredStores[0] || CAFE_STORES[0];

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title="Store Locator · Gandhinagar, Ahmedabad, Jaipur, Udaipur & New Delhi"
        description="Locate your nearest Nothing Before Coffee café across Gandhinagar, Ahmedabad, Jaipur, Udaipur, and New Delhi with verified addresses, opening hours, and directions."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#3D261C]/60">
          <div>
            <p className="text-xs font-medium text-[#E5B869] mb-2">
              {CAFE_STORES.length} Featured Bars · 100+ Outlets Across India
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0]">
              Find a Nothing Before Coffee Café
            </h1>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#EFE6DA]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, area, or pincode..."
              aria-label="Search store locations"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] placeholder:text-[#EFE6DA]/45 focus:outline-none focus:border-[#C68642]"
            />
          </div>
        </div>

        {/* City Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                cityFilter === city
                  ? 'bg-[#C68642] text-[#0D0907]'
                  : 'bg-[#1A120E] border border-[#3D261C] text-[#EFE6DA]/80 hover:border-[#C68642]/60'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Interactive Stylized Map + Selected Store Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative rounded-xl bg-[#140D09] border border-[#3D261C]/80 min-h-[340px] overflow-hidden p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between z-10">
              <p className="text-xs font-medium text-[#E5B869]">
                Interactive Regional Brew Map
              </p>
              <span className="text-xs text-[#EFE6DA]/60 tabular-nums">
                {filteredStores.length} locations shown
              </span>
            </div>

            {/* Subtle Topological SVG Grid & City Pins */}
            <div className="relative flex-1 my-4 rounded-lg bg-[#0D0907] border border-[#3D261C]/50 overflow-hidden">
              <svg
                viewBox="0 0 100 70"
                className="w-full h-full opacity-35"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#3D261C" strokeWidth="0.3" />
                  </pattern>
                </defs>
                <rect width="100" height="70" fill="url(#grid)" />
                <path
                  d="M 18 55 Q 32 45 43 35 T 55 20"
                  fill="none"
                  stroke="#C68642"
                  strokeWidth="0.5"
                  strokeDasharray="1.5 1.5"
                />
              </svg>

              {filteredStores.map((st) => {
                const active = st.id === focusedStore?.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setFocusedId(st.id)}
                    style={{
                      left: `${st.coordinates.mapX}%`,
                      top: `${st.coordinates.mapY}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-medium transition-all ${
                      active
                        ? 'z-20 bg-[#E5B869] text-[#0D0907] border-[#FAF6F0] scale-105 shadow-lg'
                        : 'z-10 bg-[#1A120E]/95 text-[#FAF6F0] border-[#C68642]/50 hover:border-[#E5B869]'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="whitespace-nowrap">{st.city}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#EFE6DA]/55 z-10">
              Select any pin to inspect address, opening hours, or launch live Google Maps directions.
            </p>
          </div>

          {focusedStore && (
            <div className="lg:col-span-5 rounded-xl bg-[#1A120E] border border-[#3D261C] overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <CafeImage
                  src={focusedStore.heroImage}
                  alt={focusedStore.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-[#E5B869]">
                    {focusedStore.city} · {focusedStore.state}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#FAF6F0] mt-1">
                    {focusedStore.name}
                  </h2>
                  <p className="text-xs text-[#EFE6DA]/75 mt-2 leading-relaxed">
                    {focusedStore.address}, {focusedStore.pincode}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-[#EFE6DA]/80 border-t border-[#3D261C]/60 pt-3">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C68642]" />
                    <span>{focusedStore.hours}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-[#C68642]" />
                    <span>{focusedStore.phone}</span>
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(focusedStore.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-xs font-medium text-[#FAF6F0]"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                  <a
                    href={`tel:${focusedStore.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-xs font-medium text-[#FAF6F0]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>
                  <Link
                    to={`/stores/${focusedStore.slug}`}
                    className="inline-flex items-center justify-center py-2.5 px-2 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-semibold transition-colors"
                  >
                    Visit Bar
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* All Matching Store Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredStores.map((st) => (
            <article
              key={st.id}
              className="flex flex-col rounded-xl bg-[#1A120E] border border-[#3D261C]/60 overflow-hidden"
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
                    <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] hover:text-[#E5B869] mt-1">
                      {st.neighborhood}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#EFE6DA]/70 mt-2 leading-relaxed">
                    {st.address}, {st.pincode}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-[#EFE6DA]/80 pt-3 border-t border-[#3D261C]/50">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C68642] shrink-0" />
                    <span>{st.hours}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-[#C68642] shrink-0" />
                    <span>{st.phone}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    to={`/stores/${st.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#2B1D16] hover:bg-[#C68642] text-[#FAF6F0] hover:text-[#0D0907] text-xs font-semibold transition-colors"
                  >
                    <span>Store Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(st.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-lg border border-[#C68642]/60 hover:bg-[#C68642] text-[#E5B869] hover:text-[#0D0907] text-xs font-semibold transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Map</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

