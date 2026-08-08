import React from 'react';
import { 
  ShoppingBag, 
  PhoneCall, 
  ShieldCheck, 
  Sparkles, 
  Award, 
  Building2, 
  Truck, 
  CheckCircle2,
  ArrowLeft,
  Store
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import safaHeroImg from '../assets/images/safa_store_hero_1786221577942.jpg';

export const HeroSection: React.FC = () => {
  const { setActiveView, setFilterState } = useStore();

  const handleBrowseCatalog = () => {
    setFilterState(prev => ({ ...prev, categoryId: 'all' }));
    setActiveView('catalog');
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden py-12 md:py-16 px-4">
      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-emerald-600/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Egyptian Local Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-teal-950/80 border border-teal-500/30 text-teal-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>علامة تجارية مصرية محلية موثوقة - محلات الصفا الأصلية</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
              كل احتياجات بيتك وشغلك... <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-teal-400 via-teal-300 to-teal-200">
                في مكان واحد وبأقل سعر مصنع
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
              نوفر لك جودة أصلية 100% من أشهر الماركات (فريدال، فاين، زينة، ديتول، أريال، وفيري) مع نظام بيع قطاعي وجملة يناسب المنازل والمطاعم والشركات.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={handleBrowseCatalog}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-teal-900/20 hover:shadow-teal-900/40 transition-all flex items-center gap-2 group"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>تصفح الكتالوج والمنتجات</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveView('b2b')}
                className="bg-slate-800/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 font-bold text-sm px-5 py-3.5 rounded-xl transition-all flex items-center gap-2"
              >
                <Building2 className="w-4 h-4 text-amber-400" />
                <span>طلب كميات وجملة B2B</span>
              </button>

              <a
                href="https://wa.me/201012345678?text=السلام%20عليهم،%20حابب%20أستفسر%20عن%20منتجات%20الصفا"
                target="_blank"
                rel="noreferrer"
                className="bg-teal-950/60 hover:bg-teal-900/80 text-teal-300 border border-teal-800/60 font-semibold text-xs px-4 py-3.5 rounded-xl transition-all flex items-center gap-1.5"
              >
                <PhoneCall className="w-4 h-4 text-teal-400" />
                <span>تواصل مباشرة عبر الواتساب</span>
              </a>
            </div>

            {/* Quick Micro Trust Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>منتجات أصلية 100%</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>أسعار قطاعي وجملة</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>محل ومخازن فعلية</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>شحن لكل المحافظات</span>
              </div>
            </div>

          </div>

          {/* Hero Visual Showcase */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative rounded-2xl p-2 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border border-teal-500/30 shadow-2xl overflow-hidden group">
              
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={safaHeroImg}
                  alt="معرض ومخازن محلات الصفا للورقيات والمنظفات"
                  className="w-full h-72 sm:h-80 md:h-96 object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                
                {/* Store Identity Watermark Badge */}
                <div className="absolute bottom-3 right-3 bg-slate-950/80 border border-teal-500/40 px-3 py-1.5 rounded-lg text-right backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-black text-white">
                    <Store className="w-4 h-4 text-teal-400" />
                    <span>محلات الصفا - صرح الورقيات والمنظفات</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 - Wholesale Discount */}
              <div className="absolute top-6 right-6 bg-slate-950/90 border border-amber-500/40 text-white p-3 rounded-xl shadow-xl backdrop-blur-md flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-black text-lg">
                  %
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-amber-300">خصم الجملة والتجار</p>
                  <p className="text-[11px] text-slate-300">أسعار خاصة للمطاعم والشركات</p>
                </div>
              </div>

              {/* Floating Badge 2 - Express Shipping */}
              <div className="absolute -bottom-2 left-6 bg-slate-950/95 border border-teal-500/50 text-white p-3 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-black">
                  <Truck className="w-5 h-5 text-teal-400" />
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-teal-300">توصيل سريع لكل مصر</p>
                  <p className="text-[11px] text-slate-300">شحن مباشر من مخازن الصفا</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
