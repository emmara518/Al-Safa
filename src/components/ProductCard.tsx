import React, { useState } from 'react';
import { 
  Plus, 
  Minus, 
  ShoppingBag, 
  Eye, 
  Heart, 
  Check, 
  Tag, 
  ShieldCheck,
  Building2,
  Flame
} from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  layout?: 'vertical' | 'horizontal';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'vertical' }) => {
  const { 
    addToCart, 
    openProductDetails, 
    wishlist, 
    toggleWishlist,
    cart
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [addedEffect, setAddedEffect] = useState(false);

  const isInWishlist = wishlist.includes(product.id);
  const cartItem = cart.find(i => i.product.id === product.id);

  // Calculate discount percentage if wholesale or sale
  const hasWholesaleDiscount = product.wholesalePrice < product.price;
  const discountPercent = hasWholesaleDiscount 
    ? Math.round(((product.price - product.wholesalePrice) / product.price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, quantity);
    setAddedEffect(true);
    setTimeout(() => setAddedEffect(false), 1200);
  };

  if (layout === 'horizontal') {
    return (
      <div 
        onClick={() => openProductDetails(product)}
        className="group bg-white border border-slate-200 hover:border-teal-500 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-stretch cursor-pointer relative p-3 gap-3"
      >
        {/* Horizontal Image Section */}
        <div className="relative w-full sm:w-36 h-36 bg-slate-50 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
          <img
            src={product.image}
            alt={product.arName}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`absolute top-2 left-2 p-1.5 rounded-lg transition-colors z-10 ${
              isInWishlist 
                ? 'bg-rose-50 text-rose-600 border border-rose-200' 
                : 'bg-white/90 text-slate-400 hover:text-rose-500 border border-slate-200'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-rose-600' : ''}`} />
          </button>

          {product.isBestSeller && (
            <span className="absolute top-2 right-2 bg-amber-500 text-slate-950 font-black text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1">
              <Flame className="w-3 h-3 text-slate-950 fill-slate-950" />
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 flex flex-col justify-between text-right space-y-2">
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
              <span className="font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                {product.brand}
              </span>
              <span className="text-[10px] text-slate-400">كود: {product.sku}</span>
            </div>

            <h3 className="font-bold text-slate-900 text-sm group-hover:text-teal-600 transition-colors line-clamp-1">
              {product.arName}
            </h3>
            
            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-baseline gap-1">
              <span className="text-base font-black text-slate-900">{product.price}</span>
              <span className="text-xs font-bold text-slate-600">ج.م</span>
              {hasWholesaleDiscount && (
                <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded mr-1">
                  جملة: {product.wholesalePrice} ج.م
                </span>
              )}
            </div>

            <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2 py-1 hover:bg-slate-200 text-slate-600"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center font-bold text-xs text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2 py-1 hover:bg-slate-200 text-slate-600"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`py-1.5 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-all shadow-xs ${
                  addedEffect
                    ? 'bg-slate-900 text-teal-400'
                    : product.stock <= 0
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-teal-600 hover:bg-teal-700 text-white'
                }`}
              >
                {addedEffect ? (
                  <Check className="w-3.5 h-3.5 text-teal-400" />
                ) : (
                  <ShoppingBag className="w-3.5 h-3.5" />
                )}
                <span>أضف</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => openProductDetails(product)}
      className="group bg-white border border-slate-200 hover:border-teal-500 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Top Image & Badges Container */}
      <div className="relative w-full h-48 bg-slate-50 overflow-hidden flex items-center justify-center p-3">
        <img
          src={product.image}
          alt={product.arName}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Badges Column */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 z-10 items-start">
          {product.isBestSeller && (
            <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
              <Flame className="w-3 h-3 text-slate-950 fill-slate-950" />
              <span>الأكثر مبيعاً</span>
            </span>
          )}
          {hasWholesaleDiscount && (
            <span className="bg-teal-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
              <Tag className="w-3 h-3" />
              خصم جملة {discountPercent}%
            </span>
          )}
          {product.isWholesaleOnly && (
            <span className="bg-slate-900 text-amber-300 font-bold text-[10px] px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
              <Building2 className="w-3 h-3 text-amber-400" />
              <span>للجملة فقط</span>
            </span>
          )}
        </div>

        {/* Wishlist & Quick Action */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 left-2.5 p-2 rounded-xl transition-colors z-10 ${
            isInWishlist 
              ? 'bg-rose-50 text-rose-600 border border-rose-200' 
              : 'bg-white/90 text-slate-400 hover:text-rose-500 hover:bg-white border border-slate-200'
          }`}
          aria-label="إضافة للمفضلة"
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-rose-600' : ''}`} />
        </button>

        {/* Stock Status Pill */}
        <div className="absolute bottom-2.5 right-2.5">
          {product.stock > 0 ? (
            <span className="bg-slate-900/80 backdrop-blur-md text-teal-300 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              متوفر ({product.unitSize})
            </span>
          ) : (
            <span className="bg-rose-950/80 backdrop-blur-md text-rose-300 text-[10px] font-semibold px-2 py-0.5 rounded-md">
              غير متوفر حالياً
            </span>
          )}
        </div>
      </div>

      {/* Product Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between text-right space-y-3">
        
        <div>
          {/* Brand Tag */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-100">
              {product.brand}
            </span>
            <span className="text-slate-400">كود: {product.sku}</span>
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 group-hover:text-teal-600 transition-colors">
            {product.arName}
          </h3>
        </div>

        {/* Price & Wholesale Tier Breakdown */}
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-500">سعر القطاعي:</span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-extrabold text-slate-900">{product.price}</span>
              <span className="text-xs font-bold text-slate-600">ج.م</span>
            </div>
          </div>

          {hasWholesaleDiscount && (
            <div className="flex items-center justify-between text-[11px] text-amber-900 bg-amber-50/80 px-2 py-1 rounded-lg border border-amber-200/60">
              <span className="flex items-center gap-1 font-semibold">
                <Building2 className="w-3 h-3 text-amber-700" />
                سعر الجملة ({product.minWholesaleQty}+ قطع):
              </span>
              <span className="font-black text-amber-900">{product.wholesalePrice} ج.م</span>
            </div>
          )}
        </div>

        {/* Action Bar (Quantity + Add to Cart) */}
        <div className="pt-1 flex items-center gap-2" onClick={e => e.stopPropagation()}>
          
          {/* Quantity Counter */}
          <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 hover:bg-slate-200 text-slate-600 transition-colors"
              aria-label="إنقاص الكمية"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 text-center font-bold text-xs text-slate-900">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 hover:bg-slate-200 text-slate-600 transition-colors"
              aria-label="زيادة الكمية"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs active:scale-95 ${
              addedEffect
                ? 'bg-slate-900 text-teal-400'
                : product.stock <= 0
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-teal-600 hover:bg-teal-700 text-white'
            }`}
          >
            {addedEffect ? (
              <>
                <Check className="w-4 h-4 text-teal-400" />
                <span>تمت الإضافة!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>إضافة للسلة</span>
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
