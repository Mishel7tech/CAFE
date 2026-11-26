import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MenuItem } from '../../types/cafe';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../lib/utils';
import { CafeImage } from '../ui/CafeImage';

interface ProductCardProps {
  item: MenuItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item }) => {
  const { setQuickViewItem } = useStore();

  return (
    <article className="group flex flex-col bg-[#1A120E] border border-[#3D261C]/60 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C68642]/60">
      <Link to={`/menu/${item.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-[#0D0907]">
        <CafeImage
          src={item.image}
          alt={item.name}
          fallbackTitle={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0907]/70 via-transparent to-transparent" />
        {item.isBestseller && (
          <span className="absolute bottom-3 left-3 text-xs font-medium text-[#E5B869] tracking-wide">
            Bestseller
          </span>
        )}
      </Link>

      <div className="flex-1 flex flex-col justify-between p-5 space-y-4">
        <div>
          <p className="text-xs text-[#EFE6DA]/60 mb-1.5">
            {item.category} · {item.dietary} · {item.servingStyle}
          </p>
          <Link to={`/menu/${item.slug}`}>
            <h3 className="font-display text-xl font-semibold text-[#FAF6F0] group-hover:text-[#E5B869] transition-colors leading-snug">
              {item.name}
            </h3>
          </Link>
          <p className="text-sm text-[#EFE6DA]/70 mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#3D261C]/50 flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-[#FAF6F0] tabular-nums">
            {formatINR(item.price)}
          </span>
          <button
            type="button"
            onClick={() => setQuickViewItem(item)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2B1D16] hover:bg-[#C68642] text-[#FAF6F0] hover:text-[#0D0907] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <span>Quick View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
