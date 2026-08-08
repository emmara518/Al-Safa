import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Building2, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    cartSubtotal, 
    cartTotalItems,
    cartDrawerOpen, 
    setCartDrawerOpen,
    setActiveView,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    discountAmount,
    selectedGovernorate,
    setSelectedGovernorate,
    governorates,
    finalOrderTotal
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ success: boolean; text: string } | null>(null);

  if (!cartDrawerOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const result = applyCouponCode(couponInput);
    setCouponMsg({ success: result.success, text: result.message });
  };

  const handleProceedCheckout = () => {
    setCartDrawerOpen(false);
    setActiveView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-y-0 left-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between text-right">
          
          {/* Cart Header */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-teal-400" />
              <h2 className="font-extrabold text-base">سلة المشتريات</h2>
              <span className="bg-teal-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartTotalItems} عناصر
              </span>
            </div>

            <button 
              onClick={() => setCartDrawerOpen(false)}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-slate-100">
            {cart.length > 0 ? (
              cart.map(item => {
                const isWholesaleApplied = item.isWholesaleRate || item.quantity >= item.product.minWholesaleQty;
                const unitPrice = isWholesaleApplied ? item.product.wholesalePrice : item.product.price;
                const itemTotal = unitPrice * item.quantity;

                return (
                  <div key={item.product.id} className="pt-4 first:pt-0 flex items-start gap-3">
                    <img 
                      src={item.product.image} 
                      alt={item.product.arName} 
                      className="w-16 h-16 object-contain rounded-xl border border-slate-200 bg-slate-50 p-1 shrink-0"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-bold text-xs text-slate-900 line-clamp-2 leading-tight">
                          {item.product.arName}
                        </h4>
                        <button 
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                          title="حذف من السلة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[11px] text-slate-500">
                        {item.product.brand} • {item.product.unitSize}
                      </p>

                      {isWholesaleApplied && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-900 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                          <Building2 className="w-3 h-3 text-amber-700" />
                          تطبيق خصم الجملة!
                        </span>
                      )}

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, -1)}
                            className="p-1 hover:bg-slate-200 text-slate-700"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center font-bold text-xs text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, 1)}
                            className="p-1 hover:bg-slate-200 text-slate-700"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-left">
                          <span className="text-xs font-extrabold text-slate-900">{itemTotal} ج.م</span>
                          <span className="text-[10px] text-slate-400 block">({unitPrice} ج.م / قطعة)</span>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm">سلة المشتريات فارغة حالياً</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  تصفح المنتجات وأضف ما تحتاجه لبيتك أو عملك إلى السلة.
                </p>
                <button
                  onClick={() => {
                    setCartDrawerOpen(false);
                    setActiveView('catalog');
                  }}
                  className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl"
                >
                  تصفح الكتالوج الآن
                </button>
              </div>
            )}
          </div>

          {/* Cart Footer Calculation */}
          {cart.length > 0 && (
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
              
              {/* Coupon Code Input */}
              <div>
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="كود الخصم (مثل SAFA10)"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold uppercase placeholder:normal-case placeholder:font-normal focus:outline-none focus:border-teal-600"
                    />
                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors"
                    >
                      تطبيق
                    </button>
                  </form>
                ) : (
                  <div className="bg-teal-100 border border-teal-300 p-2 rounded-xl flex items-center justify-between text-xs text-teal-900 font-bold">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5 text-teal-700" />
                      تم تطبيق الكود ({appliedCoupon.code})
                    </span>
                    <button onClick={removeCoupon} className="text-rose-700 underline text-[11px]">
                      إلغاء الكود
                    </button>
                  </div>
                )}

                {couponMsg && (
                  <p className={`text-[11px] mt-1 font-bold ${couponMsg.success ? 'text-teal-700' : 'text-rose-600'}`}>
                    {couponMsg.text}
                  </p>
                )}
              </div>

              {/* Governorate Delivery Selection */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 block">اختر المحافظة لحساب الشحن:</label>
                <select
                  value={selectedGovernorate.id}
                  onChange={e => {
                    const found = governorates.find(g => g.id === e.target.value);
                    if (found) setSelectedGovernorate(found);
                  }}
                  className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-teal-600"
                >
                  {governorates.map(gov => (
                    <option key={gov.id} value={gov.id}>
                      {gov.arName} (شحن {gov.shippingFee} ج.م - {gov.estimatedDays})
                    </option>
                  ))}
                </select>
              </div>

              {/* Breakdown */}
              <div className="space-y-1.5 text-xs pt-2 border-t border-slate-200">
                <div className="flex justify-between text-slate-600">
                  <span>مجموع المنتجات:</span>
                  <span className="font-bold text-slate-900">{cartSubtotal} ج.م</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-teal-700 font-bold">
                    <span>خصم الكود:</span>
                    <span>- {discountAmount} ج.م</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-600">
                  <span>مصاريف الشحن ({selectedGovernorate.arName}):</span>
                  <span className="font-bold text-slate-900">{selectedGovernorate.shippingFee} ج.م</span>
                </div>

                <div className="flex justify-between text-slate-900 text-sm font-black pt-2 border-t border-slate-300">
                  <span>الإجمالي النهائي:</span>
                  <span className="text-teal-700 text-lg">{finalOrderTotal} ج.م</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleProceedCheckout}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg shadow-teal-900/20 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>المتابعة لإتمام الطلب</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
