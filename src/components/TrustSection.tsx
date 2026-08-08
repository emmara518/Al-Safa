import React from 'react';
import { 
  ShieldCheck, 
  Tag, 
  Store, 
  Layers, 
  MessageSquare, 
  CheckCircle,
  MapPin,
  ExternalLink,
  ArrowLeft
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_BRANCHES } from '../data/mockData';

export const TrustSection: React.FC = () => {
  const { setActiveView } = useStore();

  const trustPillars = [
    {
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      title: 'منتجات أصلية 100%',
      desc: 'جميع المنظفات والورقيات ومستلزمات العناية مصنعة وموردة من كبرى العلامات التجارية المعتمده مباشرة.'
    },
    {
      icon: Tag,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      title: 'أسعار مناسبة (قطاعي وجملة)',
      desc: 'تدرج أسعار شفاف؛ اشتري بالقطعة لاحتياج بيتك، أو احصل على سعر الجملة عند الشراء بالكمية لشغلك.'
    },
    {
      icon: Store,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      title: 'محل حقيقي ومخازن فعلية',
      desc: 'لسنا متجراً وهمياً؛ يمكنك زيارتنا في فروع محلات الصفا بالعتبة والموسكي والجيزة والمعاينة بنفسك.'
    },
    {
      icon: Layers,
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      title: 'تنوع شامل لكل الاحتياجات',
      desc: 'تشكيلة واسعة تغطي نظافة المنزل، المعطرات، الورقيات، ومستلزمات التغليف للمطاعم والمكاتب.'
    },
    {
      icon: MessageSquare,
      color: 'bg-teal-50 text-teal-700 border-teal-200',
      title: 'خدمة وتواصل مباشر',
      desc: 'فريق الصفا جاهز للرد على استفساراتك، تأكيد التوافر، وترتيب الشحن مباشرة عبر الواتساب.'
    }
  ];

  return (
    <section className="py-6 sm:py-8 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        
        {/* Compact Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="text-right">
            <span className="text-teal-800 font-extrabold text-[11px] bg-teal-100/80 border border-teal-200 px-3 py-0.5 rounded-full uppercase inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>الثقة والشفافية</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
              ليه تختار الشراء من <span className="text-teal-600">الصفا ستور</span>؟
            </h2>
          </div>
          <p className="text-slate-500 text-xs max-w-md text-right hidden sm:block">
            اسم موثوق في السوق المصري عبر سنوات من التنوع والجودة والخدمة المباشرة.
          </p>
        </div>

        {/* Compact Pillars Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {trustPillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-50/80 border border-slate-200 hover:border-teal-400 rounded-xl p-3 text-right transition-all hover:shadow-sm group flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${item.color}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs line-clamp-1">{item.title}</h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal line-clamp-2">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Compact Physical Store Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-xl p-4 sm:p-5 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl text-right z-10">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-amber-400 font-bold text-[11px] bg-amber-950/70 border border-amber-700/50 px-2.5 py-0.5 rounded-md">
                <MapPin className="w-3 h-3" />
                <span>فروعنا الفعلية</span>
              </span>
              <h3 className="text-sm sm:text-base font-black text-white">
                تحب تشرفنا وتشتري من المحل بنفسك؟
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              {STORE_BRANCHES.map(branch => (
                <div key={branch.id} className="bg-slate-800/90 border border-slate-700 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="font-bold text-slate-200">{branch.name}:</span>
                  <span className="text-slate-400">{branch.address}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 z-10 w-full md:w-auto">
            <button
              onClick={() => setActiveView('store_photos')}
              className="w-full md:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              <span>معاينة صور وفروع المحل</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
