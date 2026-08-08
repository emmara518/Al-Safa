import React from 'react';
import { 
  Store, 
  MapPin, 
  Phone, 
  Clock, 
  Heart, 
  ThumbsUp, 
  Sparkles, 
  Video, 
  ExternalLink,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';
import { STORE_BRANCHES, STORE_POSTS } from '../data/mockData';
import { useStore } from '../context/StoreContext';

export const StoreContentSection: React.FC = () => {
  const { setActiveView } = useStore();

  return (
    <div className="py-10 bg-slate-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-950 border border-emerald-500/30 text-emerald-300 px-3.5 py-1 rounded-full text-xs font-bold">
            <Store className="w-4 h-4 text-emerald-400" />
            <span>من قلب المحل والمخازن</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            الصفا مش مجرد موقع على النت.. <br />
            <span className="text-emerald-400">الصفا محل ومكان حقيقي في الخدمة!</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            نجمع بين ثقة المحل الحقيقي وسهولة التجارة الإلكترونية. تقدر تشوف منتجاتنا بالصور والفيديوهات الواقعية أو تشرفنا في فروعنا.
          </p>
        </div>

        {/* Real Store Posts Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {STORE_POSTS.map(post => (
            <div key={post.id} className="bg-slate-800/90 border border-slate-700/80 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
              <div>
                <div className="relative h-56 bg-slate-950 overflow-hidden">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {post.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-2xl backdrop-blur-md">
                        <Video className="w-7 h-7" />
                      </div>
                    </div>
                  )}

                  <span className="absolute top-3 right-3 bg-slate-900/90 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-slate-700">
                    {post.date}
                  </span>
                </div>

                <div className="p-5 space-y-2 text-right">
                  <h3 className="font-bold text-base text-white">{post.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{post.caption}</p>
                </div>
              </div>

              <div className="p-4 bg-slate-900/80 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                <span className="text-emerald-400 font-bold">بواسطة: {post.author}</span>
                <span className="flex items-center gap-1 text-rose-400 font-bold">
                  <Heart className="w-3.5 h-3.5 fill-rose-400" />
                  {post.likesCount} تفاعل
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Physical Store Branches List */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700">
            <div>
              <h2 className="text-2xl font-black text-white flex items-center gap-2">
                <MapPin className="w-6 h-6 text-emerald-400" />
                <span>فروع وعناوين محلات الصفا</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                تشرفنا بزيارتك يومياً لمعاينة واستلام مستلزمات بيتك أو مشروعك
              </p>
            </div>

            <a
              href="https://wa.me/201012345678"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>استفسار عن موقع الفرع</span>
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {STORE_BRANCHES.map(branch => (
              <div key={branch.id} className="bg-slate-900 border border-slate-700/80 rounded-2xl p-5 space-y-4">
                <div className="h-40 rounded-xl overflow-hidden relative">
                  <img src={branch.imageUrl} alt={branch.name} className="w-full h-full object-cover" />
                  {branch.isMainBranch && (
                    <span className="absolute top-2.5 right-2.5 bg-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-md flex items-center gap-1">
                      <Store className="w-3 h-3 text-slate-950" />
                      <span>الفرع الرئيسي والمخازن</span>
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-xs text-right">
                  <h3 className="font-extrabold text-white text-base">{branch.name}</h3>
                  <p className="text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="text-slate-300 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>الهاتف: {branch.phone}</span>
                  </p>
                  <p className="text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>مواعيد العمل: {branch.workingHours}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
