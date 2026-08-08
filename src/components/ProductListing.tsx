import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  Search, 
  X, 
  RotateCcw, 
  Grid, 
  ListFilter, 
  Building2, 
  Check, 
  ChevronDown,
  Sparkles,
  Rows,
  LayoutGrid,
  MoveRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { CategoryId } from '../types';

export const ProductListing: React.FC = () => {
  const { 
    filteredProducts, 
    categories, 
    brands, 
    filterState, 
    setFilterState, 
    resetFilters,
    products
  } = useStore();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'horizontal' | 'compact' | 'grid'>('horizontal');

  const activeCategory = categories.find(c => c.id === filterState.categoryId);

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Top Header & Breadcrumb */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <span>الرئيسية</span>
                <span>/</span>
                <span className="text-slate-800 font-bold">
                  {activeCategory ? activeCategory.arName : 'جميع منتجات المتجر'}
                </span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                <span>{activeCategory ? activeCategory.arName : 'كتالوج الصفا ستور'}</span>
                <span className="text-xs bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full font-extrabold">
                  {filteredProducts.length} منتج
                </span>
              </h1>
            </div>

            {/* Sort & View Mode Toggle */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Layout Mode Toggles */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setViewMode('horizontal')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'horizontal'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="عرض سحب أفقي متجاور"
                >
                  <MoveRight className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">أفقي سريع</span>
                </button>

                <button
                  onClick={() => setViewMode('compact')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'compact'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="عرض كروت أفقية مدمجة"
                >
                  <Rows className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">صفوف مدمجة</span>
                </button>

                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'grid'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="عرض شبكة كلاسيكية"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">شبكة</span>
                </button>
              </div>

              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-slate-200"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-700" />
                <span>تصفية</span>
              </button>

              <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 text-xs">
                <span className="text-slate-500 font-medium">الترتيب:</span>
                <select
                  value={filterState.sortBy}
                  onChange={e => setFilterState(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="featured">الأبرز والمميز ⭐</option>
                  <option value="best_seller">الأكثر مبيعاً 🔥</option>
                  <option value="price_low">السعر: من الأقل للأعلى ⬆️</option>
                  <option value="price_high">السعر: من الأعلى للأقل ⬇️</option>
                  <option value="newest">الأحدث وصولاً ✨</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Badges */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100 text-xs">
            <span className="text-slate-400 font-medium">الفلاتر النشطة:</span>
            
            {filterState.categoryId && filterState.categoryId !== 'all' && (
              <span className="bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                <span>قسم: {categories.find(c => c.id === filterState.categoryId)?.arName}</span>
                <button onClick={() => setFilterState(prev => ({ ...prev, categoryId: 'all' }))} className="hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filterState.brand && filterState.brand !== 'all' && (
              <span className="bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                <span>الماركة: {filterState.brand}</span>
                <button onClick={() => setFilterState(prev => ({ ...prev, brand: 'all' }))} className="hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filterState.searchQuery && (
              <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                <span>البحث: "{filterState.searchQuery}"</span>
                <button onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))} className="hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {filterState.wholesaleOnly && (
              <span className="bg-slate-900 text-amber-300 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                <span>عروض الجملة فقط</span>
                <button onClick={() => setFilterState(prev => ({ ...prev, wholesaleOnly: false }))} className="hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {(filterState.categoryId !== 'all' || filterState.brand !== 'all' || filterState.searchQuery || filterState.wholesaleOnly) && (
              <button
                onClick={resetFilters}
                className="text-rose-600 hover:text-rose-700 font-bold underline mr-2 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                إعادة ضبط
              </button>
            )}
          </div>
        </div>

        {/* Catalog Main Layout */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Desktop Filter Sidebar */}
          <aside className={`lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-6 ${
            mobileFilterOpen ? 'block' : 'hidden lg:block'
          }`}>
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-teal-600" />
                <span>خيارات التصفية</span>
              </h2>
              <button
                onClick={resetFilters}
                className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                إعادة ضبط
              </button>
            </div>

            {/* Categories Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">الأقسام الرئيسية</label>
              <div className="space-y-1">
                <button
                  onClick={() => setFilterState(prev => ({ ...prev, categoryId: 'all', subcategory: 'all' }))}
                  className={`w-full text-right px-3 py-2 rounded-xl text-xs font-bold transition-colors flex justify-between items-center ${
                    filterState.categoryId === 'all'
                      ? 'bg-teal-600 text-white'
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span>كافة الأقسام</span>
                  <span className="text-[10px] opacity-80">{products.length}</span>
                </button>

                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setFilterState(prev => ({ ...prev, categoryId: cat.id, subcategory: 'all' }))}
                    className={`w-full text-right px-3 py-2 rounded-xl text-xs transition-colors flex justify-between items-center ${
                      filterState.categoryId === cat.id
                        ? 'bg-teal-600 text-white font-bold'
                        : 'hover:bg-slate-100 text-slate-700 font-medium'
                    }`}
                  >
                    <span>{cat.arName}</span>
                    <span className="text-[10px] opacity-70">{cat.productCount}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subcategories (If Category Selected) */}
            {activeCategory && activeCategory.subcategories.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-700 block">القسم الفرعي</label>
                <div className="space-y-1">
                  <button
                    onClick={() => setFilterState(prev => ({ ...prev, subcategory: 'all' }))}
                    className={`w-full text-right px-2.5 py-1.5 rounded-lg text-xs ${
                      filterState.subcategory === 'all'
                        ? 'bg-slate-900 text-white font-bold'
                        : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    الكل في {activeCategory.arName}
                  </button>
                  {activeCategory.subcategories.map(sub => (
                    <button
                      key={sub}
                      onClick={() => setFilterState(prev => ({ ...prev, subcategory: sub }))}
                      className={`w-full text-right px-2.5 py-1.5 rounded-lg text-xs ${
                        filterState.subcategory === sub
                          ? 'bg-teal-100 text-teal-900 font-bold border border-teal-300'
                          : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Brands Filter */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 block">الماركة والعلامة التجارية</label>
              <select
                value={filterState.brand}
                onChange={e => setFilterState(prev => ({ ...prev, brand: e.target.value }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-teal-600"
              >
                <option value="all">كل الماركات المتاحة</option>
                {brands.map(b => (
                  <option key={b.id} value={b.name}>{b.arName} ({b.name})</option>
                ))}
              </select>
            </div>

            {/* Special Toggles */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 block">خيارات خاصة</label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium">
                <input
                  type="checkbox"
                  checked={filterState.inStockOnly}
                  onChange={e => setFilterState(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                />
                <span>عرض المنتجات المتوفرة فقط</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-amber-900 bg-amber-50 p-2 rounded-xl border border-amber-200 font-bold">
                <input
                  type="checkbox"
                  checked={filterState.wholesaleOnly}
                  onChange={e => setFilterState(prev => ({ ...prev, wholesaleOnly: e.target.checked }))}
                  className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
                />
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-amber-700" />
                  خصومات الجملة B2B فقط
                </span>
              </label>
            </div>

          </aside>

          {/* Product Listing Main Area */}
          <main className="lg:col-span-9 space-y-6">
            {filteredProducts.length > 0 ? (
              <>
                {/* MODE 1: HORIZONTAL SCROLL SLIDER */}
                {viewMode === 'horizontal' && (
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
                        <h3 className="font-extrabold text-slate-900 text-sm">
                          تصفح أفقي سريع ({filteredProducts.length} منتج)
                        </h3>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">
                        اسحب يميناً ويساراً أو استخدم التمرير باللمس
                      </span>
                    </div>

                    <div className="flex items-stretch gap-4 overflow-x-auto py-2 px-1 scroll-smooth no-scrollbar snap-x snap-mandatory">
                      {filteredProducts.map(product => (
                        <div key={product.id} className="w-[260px] sm:w-[280px] shrink-0 snap-start flex">
                          <div className="w-full">
                            <ProductCard product={product} layout="vertical" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* MODE 2: COMPACT HORIZONTAL CARDS */}
                {viewMode === 'compact' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredProducts.map(product => (
                      <ProductCard key={product.id} product={product} layout="horizontal" />
                    ))}
                  </div>
                )}

                {/* MODE 3: STANDARD VERTICAL GRID */}
                {viewMode === 'grid' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filteredProducts.map(product => (
                      <ProductCard key={product.id} product={product} layout="vertical" />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">لم نجد منتجات تطابق الفلاتر المحددة</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  جرب تغيير كلمات البحث أو إلغاء تحديد بعض الفلاتر لعرض نتائج أكثر في متجر الصفا.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-xs"
                >
                  إعادة ضبط الفلاتر والبحث
                </button>
              </div>
            )}
          </main>

        </div>

      </div>
    </div>
  );
};
