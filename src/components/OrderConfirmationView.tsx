import React from 'react';
import { 
  CheckCircle2, 
  Package, 
  MapPin, 
  PhoneCall, 
  Printer, 
  ArrowRight, 
  Truck, 
  Clock, 
  Building2,
  Copy,
  Check
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OrderConfirmationView: React.FC = () => {
  const { activeOrder, setActiveView } = useStore();
  const [copied, setCopied] = React.useState(false);

  if (!activeOrder) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto px-4">
        <h2 className="text-xl font-bold text-slate-800">لا يوجد طلب حديث لعرضه</h2>
        <button
          onClick={() => setActiveView('catalog')}
          className="bg-teal-600 text-white font-bold text-xs px-6 py-3 rounded-xl"
        >
          تصفح الكتالوج الشامل
        </button>
      </div>
    );
  }

  const handleCopyOrderNumber = () => {
    navigator.clipboard.writeText(activeOrder.orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `السلام عليكم فريق الصفا 👋\nأنا قمت بإتمام طلب جديد على المتجر الرقمي:\n- رقم الطلب: ${activeOrder.orderNumber}\n- الاسم: ${activeOrder.customer.fullName}\n- الهاتف: ${activeOrder.customer.phone}\n- العنوان: ${activeOrder.customer.governorateName} - ${activeOrder.customer.city}\n- الإجمالي: ${activeOrder.total} ج.م\n\nيرجى تأكيد الاستلام وتحديد موعد الشحن. شكراً لكم!`
    );
    window.open(`https://wa.me/201012345678?text=${text}`, '_blank');
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        
        {/* Success Banner */}
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl border border-teal-700/50">
          <div className="w-16 h-16 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto border border-teal-400/40">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="bg-teal-500/20 text-teal-300 text-xs font-bold px-3 py-1 rounded-full border border-teal-500/30">
              تم استلام طلبك بنجاح ✅
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-2">شكراً لثقتك في محلات الصفا!</h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mt-1 leading-relaxed">
              تم تسجيل الطلب في نظام الصفا وجاري مراجعته الآن لتجهيزه للشحن فوراً.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 bg-slate-900/80 px-4 py-2.5 rounded-xl border border-slate-700 font-mono text-sm text-amber-300">
            <span>رقم الطلب: <strong>#{activeOrder.orderNumber}</strong></span>
            <button
              onClick={handleCopyOrderNumber}
              className="p-1 hover:text-white transition-colors"
              title="نسخ رقم الطلب"
            >
              {copied ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Live Order Tracking Progress Stepper */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-600" />
            <span>تتبع حالة الشحن والتسليم المباشر</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2 text-center text-xs">
            {activeOrder.trackingHistory.map((step, idx) => (
              <div 
                key={idx} 
                className={`p-3 rounded-2xl border transition-all ${
                  step.completed 
                    ? 'bg-teal-50 border-teal-300 text-teal-900 font-bold' 
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 font-bold ${
                  step.completed ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-500'
                }`}>
                  {step.completed ? '✓' : idx + 1}
                </div>
                <p className="font-bold">{step.label}</p>
                <p className="text-[10px] text-slate-500 mt-1">{step.timestamp}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Order Details & Summary Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Products Summary */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-slate-900 text-base pb-3 border-b border-slate-100 flex justify-between items-center">
              <span>المنتجات المطلوبة</span>
              <span className="text-xs text-slate-500 font-normal">{activeOrder.items.length} أصناف</span>
            </h3>

            <div className="space-y-3 divide-y divide-slate-100">
              {activeOrder.items.map((item, idx) => {
                const unitPrice = (item.isWholesaleRate || item.quantity >= item.product.minWholesaleQty)
                  ? item.product.wholesalePrice
                  : item.product.price;
                return (
                  <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <img 
                        src={item.product.image} 
                        alt={item.product.arName} 
                        className="w-10 h-10 object-contain rounded-lg border border-slate-200 p-1"
                      />
                      <div>
                        <p className="font-bold text-slate-900 leading-tight">{item.product.arName}</p>
                        <p className="text-[11px] text-slate-500">{item.quantity} قطعة × {unitPrice} ج.م</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-slate-900">{unitPrice * item.quantity} ج.م</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>المجموع الفرعي:</span>
                <span className="font-bold text-slate-900">{activeOrder.subtotal} ج.م</span>
              </div>
              {activeOrder.discount > 0 && (
                <div className="flex justify-between text-teal-700 font-bold">
                  <span>الخصم المطبق:</span>
                  <span>- {activeOrder.discount} ج.م</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>مصاريف الشحن ({activeOrder.customer.governorateName}):</span>
                <span className="font-bold text-slate-900">{activeOrder.shippingFee} ج.م</span>
              </div>
              <div className="flex justify-between text-slate-900 font-black text-base pt-2 border-t border-slate-200">
                <span>الإجمالي النهائي:</span>
                <span className="text-teal-700">{activeOrder.total} ج.م</span>
              </div>
            </div>
          </div>

          {/* Delivery & Customer Info */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-slate-900 text-base pb-3 border-b border-slate-100">
              بيانات التوصيل والعنوان
            </h3>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <span className="text-slate-400 block font-medium">اسم العميل:</span>
                <p className="font-extrabold text-slate-900 text-sm mt-0.5">{activeOrder.customer.fullName}</p>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">رقم الهاتف والواتساب:</span>
                <p className="font-bold text-slate-900 font-mono text-sm dir-ltr text-right mt-0.5">
                  {activeOrder.customer.phone}
                </p>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">العنوان بالكامل:</span>
                <p className="font-bold text-slate-800 leading-relaxed mt-0.5">
                  {activeOrder.customer.governorateName}، {activeOrder.customer.city}، {activeOrder.customer.addressDetails}
                </p>
              </div>

              {activeOrder.customer.notes && (
                <div>
                  <span className="text-slate-400 block font-medium">ملاحظات التوصيل:</span>
                  <p className="bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-amber-900 font-medium">
                    {activeOrder.customer.notes}
                  </p>
                </div>
              )}

              <div>
                <span className="text-slate-400 block font-medium">طريقة الدفع المختارة:</span>
                <p className="font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200 inline-block mt-1">
                  {activeOrder.paymentMethod === 'cod' ? '💵 الدفع عند الاستلام' : activeOrder.paymentMethod === 'vodafone_cash' ? '📱 فودافون كاش' : '💳 بطاقة ائتمانية'}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Actions Bar */}
        <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleWhatsAppSend}
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>إرسال تأكيد الطلب للواتساب</span>
          </button>

          <button
            onClick={handlePrint}
            className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 px-4 rounded-xl flex items-center gap-2 transition-colors border border-slate-200"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة الفاتورة</span>
          </button>

          <button
            onClick={() => setActiveView('my_orders')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center gap-2 transition-colors"
          >
            <Package className="w-4 h-4" />
            <span>متابعة كافة طلباتي</span>
          </button>
        </div>

      </div>
    </div>
  );
};
