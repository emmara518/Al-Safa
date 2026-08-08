import React, { useRef } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ChevronRight, ChevronLeft, ArrowLeft, Sparkles } from 'lucide-react';

interface ProductSliderSectionProps {
  title: string;
  subtitle?: string;
  badge?: string;
  products: Product[];
  onViewAll?: () => void;
  viewAllLabel?: string;
  icon?: React.ReactNode;
}

export const ProductSliderSection: React.FC<ProductSliderSectionProps> = ({
  title,
  subtitle,
  badge,
  products,
  onViewAll,
  viewAllLabel = 'عرض الكل',
  icon
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      // In RTL layout, scrolling right decreases scrollLeft or moves right
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (products.length === 0) return null;

  return (
    <section className="py-4 sm:py-5 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
          <div className="text-right">
            {badge && (
              <span className="text-teal-800 font-extrabold text-[10px] bg-teal-100/80 border border-teal-200 px-2.5 py-0.5 rounded-full uppercase inline-flex items-center gap-1 mb-0.5">
                {icon || <Sparkles className="w-3 h-3 text-teal-600" />}
                <span>{badge}</span>
              </span>
            )}
            <h2 className="text-lg sm:text-xl font-black text-slate-900 border-r-3 border-teal-600 pr-2.5">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                {subtitle}
              </p>
            )}
          </div>

          {/* Navigation Controls & View All */}
          <div className="flex items-center gap-3">
            {/* Scroll Left & Right Arrows */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 dir-ltr">
              <button
                onClick={() => scroll('left')}
                className="w-9 h-9 rounded-lg bg-white text-slate-700 hover:text-teal-700 hover:bg-teal-50 flex items-center justify-center transition-all shadow-xs border border-slate-200 active:scale-95"
                title="التمرير لليمين"
                aria-label="التمرير لليمين"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-9 h-9 rounded-lg bg-white text-slate-700 hover:text-teal-700 hover:bg-teal-50 flex items-center justify-center transition-all shadow-xs border border-slate-200 active:scale-95"
                title="التمرير لليسار"
                aria-label="التمرير لليسار"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {onViewAll && (
              <button
                onClick={onViewAll}
                className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1.5 bg-teal-50 border border-teal-200 px-4 py-2.5 rounded-xl transition-all hover:bg-teal-100"
              >
                <span>{viewAllLabel}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Scrollable Carousel Row */}
        <div className="relative group">
          {/* Subtle fade edges to hint horizontal scroll */}
          <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex items-stretch gap-4 overflow-x-auto py-2 px-1 scroll-smooth no-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map(product => (
              <div
                key={product.id}
                className="w-[260px] sm:w-[285px] shrink-0 snap-start flex"
              >
                <div className="w-full">
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
