import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { MenuCategory } from '../types/cafe';
import { ProductCard } from '../components/products/ProductCard';
import { PageMeta } from '../components/ui/PageMeta';

export const MenuPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as MenuCategory | 'All') || 'All';
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>(
    MENU_CATEGORIES.includes(initialCat as MenuCategory) || initialCat === 'All'
      ? initialCat
      : 'All'
  );
  const [query, setQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Vegan Option'>('All');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && MENU_CATEGORIES.includes(paramCat as MenuCategory)) {
      setActiveCategory(paramCat as MenuCategory);
    }
  }, [searchParams]);

  const handleSelectCategory = (cat: MenuCategory | 'All') => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const dietMatch = dietFilter === 'All' || item.dietary === dietFilter;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && dietMatch && queryMatch;
    });
  }, [activeCategory, dietFilter, query]);

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title="Café Menu · Shrappes, Hot Coffee, Cloud Series & Bites"
        description="Explore the Nothing Before Coffee menu: Signature Shrappes, Black & White coffees, Cloud Series, Matcha, Brain Freezers, Garlic Bread, Sandwiches, and Desserts."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#3D261C]/60">
          <div>
            <p className="text-xs font-medium text-[#E5B869] mb-2">
              In-Café Menu Showcase · 14 Categories
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0]">
              Nothing Before Coffee Menu
            </h1>
            <p className="text-sm text-[#EFE6DA]/70 mt-2 max-w-xl">
              Browse our signature Shrappes, freshly brewed coffees, Cloud Series, Brain Freezers, and hot café bites served across our stores.
            </p>
          </div>

          {/* Search & Dietary Controls */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#EFE6DA]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Shrappe, matcha, bites..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] placeholder:text-[#EFE6DA]/45 focus:outline-none focus:border-[#C68642]"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#1A120E] border border-[#3D261C]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#E5B869] ml-2 mr-1" />
              {(['All', 'Veg', 'Vegan Option'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDietFilter(d)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    dietFilter === d
                      ? 'bg-[#C68642] text-[#0D0907]'
                      : 'text-[#EFE6DA]/70 hover:text-[#FAF6F0]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Menu categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'All'}
            onClick={() => handleSelectCategory('All')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === 'All'
                ? 'bg-[#C68642] text-[#0D0907]'
                : 'bg-[#1A120E] border border-[#3D261C] text-[#EFE6DA]/80 hover:border-[#C68642]/60'
            }`}
          >
            All Items ({MENU_ITEMS.length})
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => handleSelectCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#C68642] text-[#0D0907]'
                  : 'bg-[#1A120E] border border-[#3D261C] text-[#EFE6DA]/80 hover:border-[#C68642]/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center rounded-xl bg-[#1A120E] border border-[#3D261C]/60">
            <p className="font-display text-2xl text-[#FAF6F0] mb-2">
              No matching creations found
            </p>
            <p className="text-sm text-[#EFE6DA]/65 mb-5">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDietFilter('All');
                handleSelectCategory('All');
              }}
              className="px-5 py-2.5 rounded-lg bg-[#C68642] text-[#0D0907] text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
