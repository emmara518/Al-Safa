import React from 'react';
import { useStore } from '../context/StoreContext';
import { CategoryId } from '../types';
import { ArrowLeft } from 'lucide-react';

export const CategoryGrid: React.FC = () => {
  const { categories, setFilterState, setActiveView } = useStore();

  const handleSelectCategory = (id: CategoryId) => {
    setFilterState(prev => ({
      ...prev,
      categoryId: id,
      subcategory: 'all'
    }));
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-6 sm:py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="text-teal-800 font-extrabold text-[10px] bg-teal-100/80 border border-teal-200 px-2.5 py-0.5 rounded-full uppercase">
              التنقل حسب الأقسام
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 border-r-3 border-teal-600 pr-2.5">
              تسوق احتياجاتك بسهولة
            </h2>
          </div>

          <button
            onClick={() => {
              setFilterState(prev => ({ ...prev, categoryId: 'all' }));
              setActiveView('catalog');
            }}
            className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs hover:border-teal-400 transition-all"
          >
            <span>عرض كافة الأقسام</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleSelectCategory(cat.id)}
              className="group bg-white border border-slate-200 hover:border-teal-500 rounded-xl p-2.5 text-right transition-all hover:shadow-md flex flex-col justify-between overflow-hidden relative"
            >
              {/* Category Image */}
              <div className="w-full h-22 rounded-lg overflow-hidden mb-2 relative bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.arName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                
                <span className="absolute bottom-1.5 right-1.5 bg-teal-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded">
                  {cat.productCount} منتج
                </span>
              </div>

              {/* Category Meta */}
              <div>
                <h3 className="font-bold text-slate-900 text-sm group-hover:text-teal-600 transition-colors leading-snug">
                  {cat.arName}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-teal-700">
                <span>تصفح الآن</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
