import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Phone, 
  User, 
  CreditCard, 
  Wallet, 
  Banknote, 
  CheckCircle2, 
  ArrowRight,
  Truck,
  Building2,
  Lock
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PaymentMethod } from '../types';

export const CheckoutView: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    selectedGovernorate, 
    setSelectedGovernorate, 
    governorates, 
    discountAmount, 
    finalOrderTotal,
    createOrder,
    setActiveView
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [addressDetails, setAddressDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [isBusiness, setIsBusiness] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto px-4">
        <h2 className="text-xl font-bold text-slate-800">السلة فارغة، لا يوجد عناصر لإتمام الطلب</h2>
        <button
          onClick={() => setActiveView('catalog')}
          className="bg-emerald-600 text-white font-bold text-xs px-6 py-3 rounded-xl"
        >
          العودة للكتالوج الشامل
        </button>
      </div>
    );
  }

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'الرجاء كتابة الاسم بالكامل';
    if (!phone.trim() || phone.length < 10) errs.phone = 'الرجاء إدخال رقم هاتف واتساب صحيح مكون من 11 رقم';
    if (!city.trim()) errs.city = 'يرجى كتابة المدينة أو المركز';
    if (!addressDetails.trim()) errs.addressDetails = 'يرجى كتابة الشارع والعنوان بالتفصيل';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const customerData = {
      fullName,
      phone,
      email,
      governorateId: selectedGovernorate.id,
      governorateName: selectedGovernorate.arName,
      city,
      district,
      addressDetails,
      notes,
      isBusinessAccount: isBusiness,
      businessName: isBusiness ? businessName : undefined
    };

    const newOrd = createOrder(customerData, paymentMethod);
    setActiveView('order_confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header Breadcrumb */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-900">إتمام طلب الشراء</h1>
            <p className="text-xs text-slate-500 mt-1">
              أدخل بيانات التوصيل بدقة لضمان سرعة التوصيل مع مندوب الصفا
            </p>
          </div>

          <button
            onClick={() => setActiveView('cart')}
            className="text-xs font-bold text-slate-600 hover:text-teal-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl flex items-center gap-1.5"
          >
            <ArrowRight className="w-4 h-4" />
            <span>مراجعة السلة</span>
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Form Fields (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Account & Contact Section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-extrabold text-base">
                <User className="w-5 h-5 text-teal-600" />
                <h3>1. بيانات العميل والتواصل</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">الاسم بالكامل *</label>
                  <input
                    type="text"
                    placeholder="مثال: أحمد محمد علي"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className={`w-full bg-slate-50 border rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-teal-600 ${
                      errors.fullName ? 'border-rose-500 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.fullName && <p className="text-rose-600 text-[11px] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">رقم هاتف الواتساب *</label>
                  <input
                    type="tel"
                    placeholder="01012345678"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className={`w-full bg-slate-50 border rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-teal-600 ${
                      errors.phone ? 'border-rose-500 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.phone && <p className="text-rose-600 text-[11px] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-800 focus:outline-none focus:border-teal-600"
                />
              </div>

              {/* B2B Commercial Account Toggle */}
              <div className="pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-amber-900 bg-amber-50 p-3 rounded-xl border border-amber-200">
                  <input
                    type="checkbox"
                    checked={isBusiness}
                    onChange={e => setIsBusiness(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
                  />
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-amber-700" />
                    طلب لحساب نشاط تجاري / شركة / مطعم؟
                  </span>
                </label>

                {isBusiness && (
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="اسم الشركة / المحل / المطعم"
                      value={businessName}
                      onChange={e => setBusinessName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-teal-600"
                    />
                  </div>
                )}
              </div>

            </div>

            {/* 2. Address & Delivery Section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-extrabold text-base">
                <MapPin className="w-5 h-5 text-teal-600" />
                <h3>2. عنوان التوصيل في مصر</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">المحافظة *</label>
                  <select
                    value={selectedGovernorate.id}
                    onChange={e => {
                      const g = governorates.find(gov => gov.id === e.target.value);
                      if (g) setSelectedGovernorate(g);
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-800 focus:outline-none focus:border-teal-600"
                  >
                    {governorates.map(gov => (
                      <option key={gov.id} value={gov.id}>
                        {gov.arName} (شحن {gov.shippingFee} ج.م)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">المدينة / المركز *</label>
                  <input
                    type="text"
                    placeholder="مثال: مدينة نصر، المعادي، فيصل..."
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className={`w-full bg-slate-50 border rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-teal-600 ${
                      errors.city ? 'border-rose-500 bg-rose-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.city && <p className="text-rose-600 text-[11px] mt-1">{errors.city}</p>}
                </div>
              </div>

              <div className="text-xs">
                <label className="font-bold text-slate-700 block mb-1">العنوان التفصيلي (الشارع، العمارة، الدور، الشقة) *</label>
                <textarea
                  rows={2}
                  placeholder="مثال: شارع عباس العقاد، عمارة 24، الدور الرابع، شقة 8 بجوار..."
                  value={addressDetails}
                  onChange={e => setAddressDetails(e.target.value)}
                  className={`w-full bg-slate-50 border rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-teal-600 ${
                    errors.addressDetails ? 'border-rose-500 bg-rose-50' : 'border-slate-200'
                  }`}
                />
                {errors.addressDetails && <p className="text-rose-600 text-[11px] mt-1">{errors.addressDetails}</p>}
              </div>

              <div className="text-xs">
                <label className="font-bold text-slate-700 block mb-1">ملاحظات للمندوب (اختياري)</label>
                <input
                  type="text"
                  placeholder="مثال: الاتصال قبل الوصول بـ 15 دقيقة، أو التسليم بالأمن"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-teal-600"
                />
              </div>

            </div>

            {/* 3. Payment Method Section */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-extrabold text-base">
                <CreditCard className="w-5 h-5 text-teal-600" />
                <h3>3. طريقة الدفع المتاحة</h3>
              </div>

              <div className="space-y-3">
                
                {/* COD */}
                <label className={`block border p-4 rounded-2xl cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-teal-600 bg-teal-50/60 ring-2 ring-teal-100'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center font-bold">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm block">الدفع نقداً عند الاستلام (COD)</span>
                      <span className="text-xs text-slate-500 block">ادفع للمندوب عند معاينة واستلام شحنة الصفا</span>
                    </div>
                  </div>
                </label>

                {/* Vodafone Cash / E-Wallets */}
                <label className={`block border p-4 rounded-2xl cursor-pointer transition-all ${
                  paymentMethod === 'vodafone_cash'
                    ? 'border-teal-600 bg-teal-50/60 ring-2 ring-teal-100'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="vodafone_cash"
                      checked={paymentMethod === 'vodafone_cash'}
                      onChange={() => setPaymentMethod('vodafone_cash')}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm block">فودافون كاش / المحافظ الإلكترونية</span>
                      <span className="text-xs text-slate-500 block">تحويل فوري إلى رقم محفظة الصفا الرسمية (01012345678)</span>
                    </div>
                  </div>

                  {paymentMethod === 'vodafone_cash' && (
                    <div className="mt-3 p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 space-y-1">
                      <p className="font-bold text-rose-700">توجيهات التحويل عبر فودافون كاش:</p>
                      <p>قم بتحويل المبلغ <strong>({finalOrderTotal} ج.م)</strong> لرقم المحفظة: <strong className="text-slate-900 font-mono">01012345678</strong> وسيتم تأكيد الطلب فوراً.</p>
                    </div>
                  )}
                </label>

                {/* Credit Card */}
                <label className={`block border p-4 rounded-2xl cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-teal-600 bg-teal-50/60 ring-2 ring-teal-100'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm block">بطاقة ائتمانية (فيزا / ماستر كارد)</span>
                      <span className="text-xs text-slate-500 block">دفع آمن ومشفر 100%</span>
                    </div>
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* Right Order Summary & Confirm Action (5 cols) */}
          <div className="lg:col-span-5 space-y-6 sticky top-24">
            
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
              <h3 className="text-lg font-black border-b border-slate-800 pb-3 flex items-center justify-between">
                <span>ملخص الطلب</span>
                <span className="text-xs bg-teal-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                  {cart.length} منتجات
                </span>
              </h3>

              {/* Items List Preview */}
              <div className="max-h-52 overflow-y-auto divide-y divide-slate-800 pr-1 no-scrollbar space-y-2">
                {cart.map(item => {
                  const unitPrice = (item.isWholesaleRate || item.quantity >= item.product.minWholesaleQty)
                    ? item.product.wholesalePrice
                    : item.product.price;
                  return (
                    <div key={item.product.id} className="pt-2 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 bg-slate-800 rounded text-slate-300 font-bold flex items-center justify-center text-[10px]">
                          {item.quantity}x
                        </span>
                        <span className="font-bold text-slate-200 max-w-[180px] truncate">{item.product.arName}</span>
                      </div>
                      <span className="font-mono text-teal-400 font-bold">{unitPrice * item.quantity} ج.م</span>
                    </div>
                  );
                })}
              </div>

              {/* Summary Calculations */}
              <div className="pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>إجمالي المنتجات:</span>
                  <span className="font-bold text-white">{cartSubtotal} ج.م</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-teal-400 font-bold">
                    <span>خصم الكود:</span>
                    <span>- {discountAmount} ج.م</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>الشحن إلى ({selectedGovernorate.arName}):</span>
                  <span className="font-bold text-white">{selectedGovernorate.shippingFee} ج.م</span>
                </div>

                <div className="flex justify-between items-baseline text-white pt-3 border-t border-slate-800">
                  <span className="font-extrabold text-sm">المبلغ المطلوب سداده:</span>
                  <span className="text-2xl font-black text-amber-400">{finalOrderTotal} ج.م</span>
                </div>
              </div>

              {/* Submit Order Action Button */}
              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-500 text-white font-black text-sm py-4 rounded-xl shadow-lg shadow-teal-950 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>تأكيد وإرسال الطلب الآن</span>
              </button>

              <div className="pt-2 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1">
                <Lock className="w-3.5 h-3.5 text-teal-400" />
                <span>بياناتك محمية ومشفرة بمعايير الأمان</span>
              </div>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
};
