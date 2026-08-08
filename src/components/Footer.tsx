import React from 'react';
import { 
  Store, 
  MapPin, 
  PhoneCall, 
  Building2, 
  ShieldCheck, 
  Lock, 
  MessageCircle,
  Truck,
  Sparkles,
  FileText,
  Package,
  CreditCard,
  Smartphone,
  Banknote
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_BRANCHES } from '../data/mockData';

export const Footer: React.FC = () => {
  const { setActiveView, setFilterState } = useStore();

  return (
    <footer className="bg-slate-950 text-slate-300 text-xs border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-right">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-extrabold shadow-md">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white">الصفا ستور | Al Safa</span>
                <p className="text-[11px] text-slate-400">المنظفات والورقيات ومستلزمات التجارة (قطاعي وجملة)</p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              المتجر الرقمي الرسمي لمحلات الصفا. نوفر احتياجات البيوت والمطاعم والشركات من كبرى الماركات الأصلية مع توصيل سريع لجميع المحافظات.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a 
                href="https://wa.me/201012345678" 
                target="_blank" 
                rel="noreferrer"
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل على الواتساب</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white text-sm border-b border-slate-800 pb-2">روابط سريعة</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => { setFilterState(prev => ({ ...prev, categoryId: 'all' })); setActiveView('catalog'); }} className="hover:text-teal-400 transition-colors">
                  الكتالوج الشامل
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('b2b')} className="hover:text-amber-400 transition-colors">
                  قسم طلبات الجملة B2B
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('store_photos')} className="hover:text-teal-400 transition-colors">
                  معاينة صور وفيديوهات المحل
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('my_orders')} className="hover:text-teal-400 transition-colors">
                  متابعة طلباتي وشحناتي
                </button>
              </li>
            </ul>
          </div>

          {/* Categories Quick Links */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white text-sm border-b border-slate-800 pb-2">الأقسام الأكثر طلباً</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => { setFilterState(prev => ({ ...prev, categoryId: 'detergents' })); setActiveView('catalog'); }} className="hover:text-teal-400 transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                  <span>المنظفات والمطهرات</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setFilterState(prev => ({ ...prev, categoryId: 'paper_products' })); setActiveView('catalog'); }} className="hover:text-teal-400 transition-colors flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-teal-500" />
                  <span>المنتجات الورقية والمناديل</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setFilterState(prev => ({ ...prev, categoryId: 'packaging' })); setActiveView('catalog'); }} className="hover:text-teal-400 transition-colors flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-teal-500" />
                  <span>مستلزمات التغليف والأدوات</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setFilterState(prev => ({ ...prev, categoryId: 'b2b_wholesale' })); setActiveView('catalog'); }} className="hover:text-teal-400 transition-colors flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>كراتين وجملة المطاعم</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Branches & Contact Info */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white text-sm border-b border-slate-800 pb-2">فروع الصفا والمواعيد</h4>
            <div className="space-y-2 text-slate-400">
              {STORE_BRANCHES.map(b => (
                <div key={b.id} className="text-[11px] space-y-0.5">
                  <p className="font-bold text-slate-200">{b.name}</p>
                  <p className="text-slate-400">{b.address}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Payment Methods & Bottom Copy */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>الصفا ستور — جميع الحقوق محفوظة © 2026. جمهورية مصر العربية</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-md flex items-center gap-1.5">
              <Banknote className="w-3.5 h-3.5 text-emerald-400" />
              <span>الدفع عند الاستلام</span>
            </span>
            <span className="bg-slate-900 border border-slate-800 text-rose-400 px-2.5 py-1 rounded-md font-bold flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-rose-400" />
              <span>فودافون كاش</span>
            </span>
            <span className="bg-slate-900 border border-slate-800 text-blue-400 px-2.5 py-1 rounded-md font-bold flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-blue-400" />
              <span>بطاقات فيزا / ماستر كارد</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
