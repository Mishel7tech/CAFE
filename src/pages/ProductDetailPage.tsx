import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, MapPin } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { formatINR } from '../lib/utils';
import { ProductShowcase3D } from '../components/three-d/ProductShowcase3D';
import { ProductCard } from '../components/products/ProductCard';
import { CafeImage } from '../components/ui/CafeImage';
import { PageMeta } from '../components/ui/PageMeta';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams();
  const product = useMemo(
    () => MENU_ITEMS.find((m) => m.slug === slug) || MENU_ITEMS[0],
    [slug]
  );

  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]?.label || 'Standard');

  useEffect(() => {
    setSelectedSize(product.sizes[0]?.label || 'Standard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const sizeObj = product.sizes.find((s) => s.label === selectedSize) || product.sizes[0];
  const displayPrice = product.price + (sizeObj?.priceDelta || 0);

  const related = useMemo(
    () =>
      MENU_ITEMS.filter(
        (m) => m.id !== product.id && (m.category === product.category || m.isBestseller)
      ).slice(0, 3),
    [product]
  );

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta title={product.name} description={product.longDescription} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#EFE6DA]/70 hover:text-[#E5B869] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Full Menu</span>
        </Link>

        {/* Contiguous Showcase Layout (No Purchase / Cart Controls) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: 3D Interactive Showcase + Photo Switch */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#E5B869]">
                {viewMode === '3d' ? 'Interactive 3D Inspection' : 'Café Photography'}
              </p>
              <div className="inline-flex p-1 rounded-lg bg-[#1A120E] border border-[#3D261C]">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    viewMode === '3d'
                      ? 'bg-[#C68642] text-[#0D0907]'
                      : 'text-[#EFE6DA]/70 hover:text-[#FAF6F0]'
                  }`}
                >
                  3D View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    viewMode === 'photo'
                      ? 'bg-[#C68642] text-[#0D0907]'
                      : 'text-[#EFE6DA]/70 hover:text-[#FAF6F0]'
                  }`}
                >
                  Photo
                </button>
              </div>
            </div>

            {viewMode === '3d' ? (
              <ProductShowcase3D
                type={product.showcaseType}
                title={product.name}
                fallbackImage={product.image}
                className="h-[340px] sm:h-[460px]"
              />
            ) : (
              <div className="h-[340px] sm:h-[460px] rounded-xl overflow-hidden border border-[#3D261C] bg-[#1A120E]">
                <CafeImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Right: Tasting Notes, Ingredients & Store Locator Link */}
          <div className="lg:col-span-6 space-y-6 bg-[#140D09] border border-[#3D261C]/70 rounded-xl p-6 sm:p-8">
            <div>
              <p className="text-xs text-[#E5B869]">
                {product.category} · {product.dietary} · {product.servingStyle}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0] mt-2 leading-tight">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold text-[#E5B869] mt-3 tabular-nums">
                {formatINR(displayPrice)}{' '}
                <span className="text-xs font-normal text-[#EFE6DA]/55">
                  In-café menu price
                </span>
              </p>
            </div>

            <p className="text-sm text-[#EFE6DA]/80 leading-relaxed">
              {product.longDescription}
            </p>

            {/* Ingredients */}
            <div>
              <p className="text-xs font-medium text-[#EFE6DA]/60 mb-2">
                Key Ingredients
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#FAF6F0]/85">
                {product.ingredients.map((ing) => (
                  <li key={ing} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#C68642]" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Serving Sizes Reference */}
            {product.sizes.length > 1 && (
              <div>
                <p className="text-xs font-medium text-[#EFE6DA]/70 mb-2">
                  Available In-Café Sizes
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSelectedSize(s.label)}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        selectedSize === s.label
                          ? 'border-[#E5B869] bg-[#C68642]/15 text-[#FAF6F0]'
                          : 'border-[#3D261C] text-[#EFE6DA]/70 hover:border-[#C68642]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{s.label}</span>
                        <span className="text-[#E5B869] tabular-nums">
                          {formatINR(product.price + s.priceDelta)}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#EFE6DA]/50">{s.volume}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[#3D261C]/60 flex flex-col sm:flex-row gap-3">
              <Link
                to="/stores/nothing-before-coffee-in-gandhinagar-69167"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>Visit Kudasan Gandhinagar Bar</span>
              </Link>
              <Link
                to="/stores"
                className="inline-flex items-center justify-center py-3.5 px-5 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                All Locations
              </Link>
            </div>
          </div>
        </div>

        {/* Related Creations */}
        <section className="pt-12 border-t border-[#3D261C]/60">
          <h2 className="font-display text-3xl font-semibold text-[#FAF6F0] mb-8">
            Pair With
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
