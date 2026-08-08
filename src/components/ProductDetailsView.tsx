import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Check, 
  Tag, 
  Building2, 
  Truck, 
  ArrowRight, 
  PhoneCall, 
  Star,
  Store,
  Share2,
  Heart
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const ProductDetailsView: React.FC = () => {
  const { 
    selectedProduct, 
    setActiveView, 
    addToCart, 
    products, 
    openProductDetails,
    wishlist,
    toggleWishlist
  } = useStore();

  if (!selectedProduct) {
    return (
      <div className="py-20 text-center space-y-4">
        <p className="text-slate-600">لم يتم اختيار منتج</p>
        <button onClick={() => setActiveView('catalog')} className="text-emerald-700 font-bold underline">
          العودة للكتالوج
        </button>
      </div>
    );
  }

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(selectedProduct.image);
  const [addedEffect, setAddedEffect] = useState(false);

  const gallery = selectedProduct.galleryImages && selectedProduct.galleryImages.length > 0 
    ? [selectedProduct.image, ...selectedProduct.galleryImages]
    : [selectedProduct.image];

  const isWholesaleQualify = quantity >= selectedProduct.minWholesaleQty;
  const activeUnitPrice = isWholesaleQualify ? selectedProduct.wholesalePrice : selectedProduct.price;
  const totalPrice = activeUnitPrice * quantity;

  const isInWishlist = wishlist.includes(selectedProduct.id);

  // Related Products
  const relatedProducts = products
    .filter(p => p.categoryId === selectedProduct.categoryId && p.id !== selectedProduct.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, isWholesaleQualify);
    setAddedEffect(true);
    setTimeout(() => setAddedEffect(false), 1200);
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `السلام عليكم يا رجالة الصفا 👋\nحايب أطلب المنتج ده:\n- اسم المنتج: ${selectedProduct.arName}\n- الكمية: ${quantity} قطعة (${selectedProduct.unitSize})\n- الإجمالي: ${totalPrice} ج.م\n- الكود: ${selectedProduct.sku}`
    );
    window.open(`https://wa.me/201012345678?text=${text}`, '_blank');
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Navigation Back Button */}
        <button
          onClick={() => setActiveView('catalog')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-teal-700 bg-white border border-slate-200 px-4 py-2 rounded-xl mb-6 transition-all hover:border-teal-300 shadow-xs"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للكتالوج والمنتجات</span>
        </button>

        {/* Product Details Main Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 lg:p-8 grid lg:grid-cols-12 gap-8 items-start mb-10">
          
          {/* Left Gallery (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden p-6 h-80 sm:h-96 flex items-center justify-center">
              <img
                src={selectedImage}
                alt={selectedProduct.arName}
                className="max-h-full max-w-full object-contain"
              />

              {/* Badges */}
              <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                <span className="bg-teal-600 text-white font-bold text-xs px-2.5 py-1 rounded-lg shadow-xs">
                  {selectedProduct.brand}
                </span>
                {selectedProduct.wholesalePrice < selectedProduct.price && (
                  <span className="bg-amber-500 text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded-lg shadow-xs">
                    وفر خصم الجملة!
                  </span>
                )}
              </div>

              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`absolute top-3 left-3 p-2.5 rounded-xl border transition-colors ${
                  isInWishlist ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

            {/* Thumbnails */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl border-2 overflow-hidden p-1 bg-slate-50 transition-all ${
                      selectedImage === img ? 'border-teal-600 ring-2 ring-teal-100' : 'border-slate-200'
                    }`}
                  >
                    <img src={img} alt="صورة توضيحية" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-bold">
                  {selectedProduct.subcategory}
                </span>
                <span>• SKU: {selectedProduct.sku}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
                {selectedProduct.arName}
              </h1>

              <p className="text-xs text-slate-400 mt-1">{selectedProduct.name}</p>
            </div>

            {/* Wholesale Price Volume Discount Banner */}
            <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-950 text-white rounded-2xl p-4 border border-teal-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-teal-400" />
                  <span className="text-xs font-bold text-teal-300">نظام أسعار الصفا الشفاف</span>
                </div>
                <span className="text-[11px] bg-teal-900/80 px-2.5 py-0.5 rounded text-teal-200 border border-teal-700">
                  الحجم: {selectedProduct.unitSize}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className={`p-3 rounded-xl border text-right transition-all ${
                  !isWholesaleQualify 
                    ? 'bg-white/10 border-teal-500 ring-1 ring-teal-400' 
                    : 'bg-slate-900/60 border-slate-800 opacity-70'
                }`}>
                  <span className="text-[11px] text-slate-300 block">سعر القطاعي (1 - {selectedProduct.minWholesaleQty - 1} قطع)</span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl font-extrabold text-white">{selectedProduct.price}</span>
                    <span className="text-xs text-slate-300">ج.م/قطعة</span>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border text-right transition-all ${
                  isWholesaleQualify 
                    ? 'bg-teal-900/60 border-teal-400 ring-1 ring-teal-300' 
                    : 'bg-slate-900/60 border-slate-800'
                }`}>
                  <span className="text-[11px] text-amber-300 font-bold block flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-amber-400" />
                    سعر الجملة ({selectedProduct.minWholesaleQty}+ قطع)
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-xl font-black text-amber-300">{selectedProduct.wholesalePrice}</span>
                    <span className="text-xs text-amber-200">ج.م/قطعة</span>
                  </div>
                </div>
              </div>

              {isWholesaleQualify && (
                <p className="text-xs text-teal-300 font-bold pt-1 flex items-center gap-1">
                  <Check className="w-4 h-4 text-teal-400" />
                  مبروك! تم تطبيق خصم الجملة التلقائي لشرائك {quantity} قطع!
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">الوصف والتفاصيل:</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                {selectedProduct.description}
              </p>
            </div>

            {/* Specifications Table */}
            {selectedProduct.specs && (
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">المواصفات الفنية:</h3>
                <div className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200 text-xs">
                  {Object.entries(selectedProduct.specs).map(([key, val]) => (
                    <div key={key} className="p-2.5 flex justify-between">
                      <span className="font-bold text-slate-700">{key}:</span>
                      <span className="text-slate-600">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Counter & Total Price Summary */}
            <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">حدد الكمية المطلوب طلبها:</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {quantity < selectedProduct.minWholesaleQty ? (
                      <span className="text-amber-800">أضف {selectedProduct.minWholesaleQty - quantity} قطع إضافية للحصول على سعر الجملة!</span>
                    ) : (
                      <span className="text-teal-700 font-bold">مؤهل لسعر الجملة 👍</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white shadow-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-slate-100 text-slate-700 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-extrabold text-sm text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-slate-100 text-slate-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <span className="text-xs font-bold text-slate-700">الإجمالي الصافي:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-900">{totalPrice}</span>
                  <span className="text-xs font-bold text-slate-600">ج.م</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className={`py-3.5 px-4 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${
                    addedEffect 
                      ? 'bg-slate-900 text-teal-400' 
                      : 'bg-teal-600 hover:bg-teal-700 text-white'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>{addedEffect ? 'تمت الإضافة بنجاح! 🎉' : 'إضافة إلى سلة المشتريات'}</span>
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="bg-teal-950 hover:bg-slate-900 text-teal-300 border border-teal-800 py-3.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <PhoneCall className="w-4 h-4 text-teal-400" />
                  <span>طلب مباشر عبر الواتساب</span>
                </button>
              </div>

            </div>

            {/* Real Store Guarantee Notice */}
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 text-xs text-teal-900 space-y-1.5 flex items-start gap-3">
              <Store className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold">ضمان وموثوقية محلات الصفا:</p>
                <p className="text-[11px] text-teal-800 leading-relaxed">
                  هذا المنتج متاح فعلياً في مخازن ومحلات الصفا بالقاهرة والجيزة. يتم فحص وتغليف الشحنة بعناية قبل خروجها مع المندوب.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900">منتجات ذات صلة بـ {selectedProduct.arName}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
