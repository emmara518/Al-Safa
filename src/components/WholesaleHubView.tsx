import React, { useState } from 'react';
import { 
  Building2, 
  Send, 
  PhoneCall, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  TrendingUp, 
  Truck, 
  ShieldCheck,
  Tag
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const WholesaleHubView: React.FC = () => {
  const { products, submitWholesaleInquiry, governorates } = useStore();

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState<any>('restaurant');
  const [governorate, setGovernorate] = useState(governorates[0].arName);
  const [requiredItemsDescription, setRequiredItemsDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const wholesaleProducts = products.filter(p => p.isWholesaleOnly || p.wholesalePrice < p.price);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !phone || !requiredItemsDescription) return;

    submitWholesaleInquiry({
      companyName,
      contactPerson,
      phone,
      businessType,
      governorate,
      requiredItemsDescription
    });

    setSubmitted(true);
  };

  const handleWhatsAppQuote = () => {
    const text = encodeURIComponent(
      `السلام عليكم فريق جملة الصفا\nأنا أطلب عرض سعر تجاري لـ:\n- المنشأة/الشركة: ${companyName || 'مطعم/شركة'}\n- المسؤول: ${contactPerson || 'العميل'}\n- الهاتف: ${phone}\n- النشاط: ${businessType}\n- المحافظة: ${governorate}\n- المستلزمات المطلوبة:\n${requiredItemsDescription}`
    );
    window.open(`https://wa.me/201012345678?text=${text}`, '_blank');
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        
        {/* Header Hero */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 text-white rounded-3xl p-8 sm:p-10 border border-amber-800/60 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl space-y-3 relative z-10 text-right">
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-xs px-3.5 py-1 rounded-full inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>قسم توريدات الشركات والمطاعم B2B</span>
            </span>

            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              محتاج كراتين وكميات كبيرة لشغلك؟ <br />
              <span className="text-amber-400">الصفا شريكك الموثوق بأسعار الجملة المباشرة!</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              نوفر جميع مستلزمات التغليف والورقيات والمنظفات بكراتين الجملة والكميات الضخمة للمطاعم، الكافيهات، المحلات، الشركات، والمكاتب مع توصيل دوري وسريع.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-3 gap-4 text-right">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Tag className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">أسعار جملة المصنع المباشرة</h3>
            <p className="text-xs text-slate-500">وفر حتى 25% من مصاريف التوريد الدورية لمشروعك بدون وسطاء.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">توريد دوري وسريع</h3>
            <p className="text-xs text-slate-500">نصلك في أوقات محددة دون أن تعطّل نشاط مطعمك أو شركتك.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">فواتير ضريبية وأسعار موحدة</h3>
            <p className="text-xs text-slate-500">نوفر جميع الأوراق الثبوتية والفواتير الخاصة بالشركات والمؤسسات.</p>
          </div>
        </div>

        {/* Quote Request Form & Info Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Area (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 text-right">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">طلب عرض سعر / طلبيات جملة B2B</h2>
              <p className="text-xs text-slate-500 mt-1">
                اكتب مستلزماتك المطلوبة وسيتواصل معك مسؤول توريدات الصفا فوراً بتفاصيل الأسعار والكميات المتاحة.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">اسم المنشأة / المحل / الشركة *</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: مطعم الأكابر، كافيه الأنتيكة..."
                      value={companyName}
                      onChange={e => setCompanyName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">اسم المسؤول والتواصل *</label>
                    <input
                      type="text"
                      required
                      placeholder="أستاذ/ أحمد محمود"
                      value={contactPerson}
                      onChange={e => setContactPerson(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-amber-600"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">رقم الواتساب للتواصل *</label>
                    <input
                      type="tel"
                      required
                      placeholder="01012345678"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">نوع النشاط التجارية</label>
                    <select
                      value={businessType}
                      onChange={e => setBusinessType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-800 focus:outline-none focus:border-amber-600"
                    >
                      <option value="restaurant">مطعم / كافيه</option>
                      <option value="supermarket">سوبر ماركت / محلات تجارية</option>
                      <option value="office">شركة / مكتب / مؤسسة</option>
                      <option value="hotel">فندق / قرية سياحية</option>
                      <option value="other">نشاط آخر</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">المحافظة</label>
                  <select
                    value={governorate}
                    onChange={e => setGovernorate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-800 focus:outline-none focus:border-amber-600"
                  >
                    {governorates.map(gov => (
                      <option key={gov.id} value={gov.arName}>{gov.arName}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">تفاصيل المنتجات والكميات المطلوبة *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="مثال: محتاجين 10 كرتونة مناديل سفرة مطاعم، 5 جالونات صابون 20 لتر، و 20 ربطة أكواب ورقية..."
                    value={requiredItemsDescription}
                    onChange={e => setRequiredItemsDescription(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال الطلب لمسؤول التوريدات</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppQuote}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-black text-xs py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>تواصل فوري عبر الواتساب</span>
                  </button>
                </div>

              </form>
            ) : (
              <div className="bg-teal-50 border border-teal-300 rounded-2xl p-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto" />
                <h3 className="font-black text-teal-900 text-base">تم استلام طلب التوريد بنجاح!</h3>
                <p className="text-xs text-teal-800 leading-relaxed">
                  سيتواصل معك مسؤول المبيعات والجملة في الصفا عبر الرقم ({phone}) خلال ساعات عمل المحل.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-teal-700 text-white font-bold text-xs px-5 py-2 rounded-xl"
                >
                  إرسال طلب تجاري آخر
                </button>
              </div>
            )}
          </div>

          {/* Featured Wholesale Products (5 cols) */}
          <div className="lg:col-span-5 space-y-4 text-right">
            <h3 className="font-extrabold text-slate-900 text-lg">أبرز كراتين وعروض الجملة في الصفا</h3>
            <div className="space-y-4">
              {wholesaleProducts.slice(0, 3).map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
