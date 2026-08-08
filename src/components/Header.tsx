import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  PhoneCall, 
  Building2, 
  Package, 
  ShieldCheck, 
  Menu, 
  X, 
  Store, 
  Sparkles,
  ArrowLeft,
  SlidersHorizontal,
  ChevronDown,
  Lock,
  Heart,
  Tag,
  Truck,
  Calculator,
  History,
  TrendingUp,
  ShoppingCart,
  Command,
  Check
} from 'lucide-react';
import { useStore, ActiveView } from '../context/StoreContext';
import { CategoryId, Product } from '../types';

interface HeaderProps {
  onOpenWishlist?: () => void;
  onOpenCalculator?: () => void;
}

// Helper to normalize Arabic text (for flexible matching e.g. أ/ا/إ/آ, ة/ه, ى/ي)
const normalizeArabicText = (str: string = '') => {
  return str
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u0652]/g, '')
    .trim();
};

const POPULAR_SEARCH_TAGS = [
  'مناديل فاين',
  'معطر فريدال',
  'ديتول مطهر',
  'أكواب ورقية 8 أونص',
  'أكياس قمامة 70x90',
  'جل غسيل اريال',
  'أطباق فوم'
];

export const Header: React.FC<HeaderProps> = ({ onOpenWishlist, onOpenCalculator }) => {
  const { 
    cartTotalItems, 
    cartSubtotal, 
    setCartDrawerOpen, 
    activeView, 
    setActiveView, 
    filterState, 
    setFilterState,
    products,
    categories,
    openProductDetails,
    addToCart,
    orders,
    wishlist,
    isAdminMode,
    setIsAdminMode
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedSearchCategory, setSelectedSearchCategory] = useState<string>('all');
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Recent search history
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('safa_recent_searches');
      return saved ? JSON.parse(saved) : ['مناديل فاين', 'ديتول', 'معطر فريدال'];
    } catch {
      return ['مناديل فاين', 'ديتول', 'معطر فريدال'];
    }
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Global Ctrl+K / Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchFocused(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const saveRecentSearch = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(q => q !== trimmed);
      const updated = [trimmed, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('safa_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('safa_recent_searches');
    } catch (e) {
      console.error(e);
    }
  };

  // Filter products for search popup with normalized Arabic matching
  const normalizedQuery = normalizeArabicText(filterState.searchQuery || '');
  
  const searchResults = normalizedQuery
    ? products.filter(p => {
        // Category filter inside search popup
        if (selectedSearchCategory !== 'all' && p.categoryId !== selectedSearchCategory) {
          return false;
        }

        const normArName = normalizeArabicText(p.arName);
        const normName = normalizeArabicText(p.name);
        const normBrand = normalizeArabicText(p.brand);
        const normSku = normalizeArabicText(p.sku);
        const normDesc = normalizeArabicText(p.arDescription || p.description);

        return normArName.includes(normalizedQuery) ||
               normName.includes(normalizedQuery) ||
               normBrand.includes(normalizedQuery) ||
               normSku.includes(normalizedQuery) ||
               normDesc.includes(normalizedQuery);
      }).slice(0, 6)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (catId: CategoryId | 'all') => {
    setFilterState(prev => ({ ...prev, categoryId: catId, subcategory: 'all' }));
    setActiveView('catalog');
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filterState.searchQuery?.trim()) {
      saveRecentSearch(filterState.searchQuery);
      setActiveView('catalog');
      setSearchFocused(false);
    }
  };

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 border-b border-slate-200 ${
      isScrolled ? 'shadow-lg' : 'shadow-xs'
    }`}>
      {/* 1. Top Announcement Bar */}
      <div className={`bg-slate-900 text-white text-xs transition-all duration-300 overflow-hidden ${
        isScrolled ? 'max-h-0 py-0 opacity-0 hidden sm:block sm:max-h-8 sm:py-1 sm:opacity-100' : 'max-h-12 py-2 opacity-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 text-teal-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>منتجات أصلية 100% - ضمان الصفا</span>
            </span>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Truck className="w-3.5 h-3.5 text-teal-400" />
              <span>شحن وتوصيل لجميع المحافظات | أسعار قطاعي وجملة</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="https://wa.me/201012345678" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 text-slate-300 hover:text-teal-400 transition-colors text-[11px] font-medium"
            >
              <PhoneCall className="w-3.5 h-3.5 text-teal-400" />
              <span>خدمة العملاء: <span className="font-sans font-bold dir-ltr inline-block">01012345678</span></span>
            </a>

            <span className="text-slate-700">|</span>

            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`text-[11px] px-2.5 py-0.5 rounded-md font-bold transition-all flex items-center gap-1 ${
                isAdminMode 
                  ? 'bg-amber-500 text-slate-950 shadow-xs' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <Lock className="w-3 h-3" />
              <span>{isAdminMode ? 'الإدارة مفعلة' : 'دخول الإدارة'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Header Bar */}
      <div className={`max-w-7xl mx-auto px-4 transition-all duration-300 ${isScrolled ? 'py-2 sm:py-2.5' : 'py-3'}`}>
        <div className="flex items-center justify-between gap-3 md:gap-5">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button 
              onClick={() => setActiveView('home')} 
              className="flex items-center gap-3 text-right group focus:outline-none"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-tr from-slate-900 via-slate-800 to-teal-950 rounded-xl flex items-center justify-center text-white shadow-sm border border-slate-700/50 group-hover:border-teal-500/80 group-hover:shadow-md transition-all">
                <Store className="w-5 h-5 text-teal-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-teal-700 transition-colors">الصفا</span>
                  <span className="bg-teal-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md shadow-2xs uppercase tracking-wider">
                    ستور
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-semibold tracking-tight leading-none mt-0.5">
                  الورقيات • المنظفات • التغليف
                </p>
              </div>
            </button>
          </div>

          {/* Predictive Search Bar */}
          <div className="hidden md:block flex-1 max-w-xl relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="relative group">
              <input
                ref={searchInputRef}
                type="text"
                value={filterState.searchQuery || ''}
                onChange={e => setFilterState(prev => ({ ...prev, searchQuery: e.target.value }))}
                onFocus={() => setSearchFocused(true)}
                placeholder="ابحث باسم المنتج، الماركة (فريدال، فاين، ديتول...) أو القسم..."
                className="w-full bg-slate-100/90 border border-slate-200/90 focus:border-teal-600 focus:bg-white rounded-xl py-2.5 pr-11 pl-28 text-xs sm:text-sm text-slate-800 placeholder-slate-400 transition-all outline-none shadow-2xs focus:shadow-md"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-4 top-3.5 group-focus-within:text-teal-600 transition-colors" />
              
              {/* Keyboard Shortcut Badge or Clear Button */}
              <div className="absolute left-16 top-2.5 flex items-center gap-1">
                {filterState.searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                    className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-700 transition-colors"
                    title="مسح البحث"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-200/80 rounded border border-slate-300">
                    <Command className="w-2.5 h-2.5" /> K
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="absolute left-1.5 top-1.5 bottom-1.5 px-3.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 shadow-2xs"
              >
                <span>بحث</span>
              </button>
            </form>

            {/* Predictive Results & Discovery Dropdown */}
            {searchFocused && (
              <div className="absolute top-full right-0 left-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-right">
                
                {/* Search Popup Category Filter Pills */}
                {filterState.searchQuery?.trim() !== '' && (
                  <div className="p-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                      <button
                        type="button"
                        onClick={() => setSelectedSearchCategory('all')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                          selectedSearchCategory === 'all'
                            ? 'bg-teal-600 text-white shadow-2xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        الكل
                      </button>
                      {categories.map(cat => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedSearchCategory(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                            selectedSearchCategory === cat.id
                              ? 'bg-teal-600 text-white shadow-2xs'
                              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {cat.arName}
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] font-extrabold text-teal-700 bg-teal-50 border border-teal-200/60 px-2 py-0.5 rounded-md shrink-0">
                      {searchResults.length} نتائج
                    </span>
                  </div>
                )}

                {/* Case 1: Searching with active Query */}
                {filterState.searchQuery?.trim() !== '' ? (
                  searchResults.length > 0 ? (
                    <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                      {searchResults.map(product => (
                        <div
                          key={product.id}
                          className="w-full p-2.5 hover:bg-slate-50/90 text-right flex items-center gap-3 transition-colors group cursor-pointer"
                          onClick={() => {
                            saveRecentSearch(filterState.searchQuery || '');
                            openProductDetails(product);
                            setSearchFocused(false);
                          }}
                        >
                          <img 
                            src={product.image} 
                            alt={product.arName} 
                            className="w-12 h-12 object-cover rounded-xl border border-slate-200 bg-slate-50 shrink-0 group-hover:scale-105 transition-transform"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-800 truncate group-hover:text-teal-700 transition-colors">
                              {product.arName}
                            </p>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                              <span className="bg-slate-100 px-1.5 py-0.2 rounded font-medium text-slate-700">{product.brand}</span>
                              <span>• {product.unitSize}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="text-left">
                              <span className="text-xs font-black text-teal-700 block">{product.price} ج.م</span>
                              {product.wholesalePrice < product.price && (
                                <span className="text-[10px] text-amber-800 bg-amber-50 px-1.5 rounded font-bold block mt-0.5">
                                  جملة: {product.wholesalePrice} ج.م
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart(product, 1);
                                saveRecentSearch(filterState.searchQuery || '');
                              }}
                              className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-lg font-bold text-xs flex items-center gap-1 shadow-2xs active:scale-95 transition-all"
                              title="إضافة سريعة للسلة"
                            >
                              <ShoppingCart className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline text-[11px]">شراء</span>
                            </button>
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={() => {
                          saveRecentSearch(filterState.searchQuery || '');
                          setActiveView('catalog');
                          setSearchFocused(false);
                        }}
                        className="w-full py-2.5 text-center text-xs font-bold text-teal-700 bg-teal-50/80 hover:bg-teal-100 transition-colors flex items-center justify-center gap-1"
                      >
                        <span>عرض جميع النتائج ({searchResults.length}) في الكتالوج</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="p-6 text-center text-xs text-slate-500 space-y-2">
                      <p className="font-bold text-slate-700">لم نجد منتجات تطابق "{filterState.searchQuery}"</p>
                      <p className="text-slate-400">جرب البحث بكلمات أخرى مثل: "مناديل"، "ديتول"، "فريدال" أو اختر أحد الأقسام.</p>
                    </div>
                  )
                ) : (
                  /* Case 2: Input Empty -> Recent Searches & Popular Tags */
                  <div className="p-4 space-y-4">
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-2">
                          <span className="flex items-center gap-1 text-slate-700">
                            <History className="w-3.5 h-3.5 text-teal-600" />
                            <span>عمليات البحث الأخيرة</span>
                          </span>
                          <button
                            type="button"
                            onClick={clearRecentSearches}
                            className="text-[11px] text-slate-400 hover:text-rose-600 transition-colors"
                          >
                            مسح السجل
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((q, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setFilterState(prev => ({ ...prev, searchQuery: q }));
                                saveRecentSearch(q);
                              }}
                              className="bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-slate-700 text-xs px-2.5 py-1 rounded-lg border border-slate-200 transition-colors flex items-center gap-1 font-medium"
                            >
                              <span>{q}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Popular Trending Tags */}
                    <div>
                      <div className="flex items-center gap-1 text-xs text-slate-700 font-bold mb-2">
                        <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                        <span>الأكثر بحثاً وتداولاً اليوم</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {POPULAR_SEARCH_TAGS.map((tag, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setFilterState(prev => ({ ...prev, searchQuery: tag }));
                              saveRecentSearch(tag);
                            }}
                            className="bg-amber-50/80 hover:bg-amber-100 text-amber-900 border border-amber-200/80 text-xs px-2.5 py-1 rounded-lg transition-colors font-bold flex items-center gap-1"
                          >
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            <span>{tag}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl border border-slate-200/90 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-1.5 text-xs font-bold active:scale-95"
              title="المفضلة والمنتجات المحفوظة"
            >
              <Heart className={`w-4 h-4 ${wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : 'text-slate-600'}`} />
              <span className="hidden xl:inline">المفضلة</span>
              {wishlist.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center shadow-2xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* B2B Wholesale Hub Toggle */}
            <button
              onClick={() => setActiveView('b2b')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-extrabold transition-all active:scale-95 ${
                activeView === 'b2b'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-amber-500/10 text-amber-900 border-amber-300/80 hover:bg-amber-500/20'
              }`}
            >
              <Building2 className="w-4 h-4 text-amber-600" />
              <span>طلبات الجملة B2B</span>
            </button>

            {/* My Orders Button */}
            <button
              onClick={() => setActiveView('my_orders')}
              className={`relative p-2.5 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-bold active:scale-95 ${
                activeView === 'my_orders'
                  ? 'bg-teal-50 border-teal-300 text-teal-800'
                  : 'border-slate-200/90 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
              title="طلباتي وحالات الشحن"
            >
              <Package className="w-4 h-4 text-slate-600" />
              <span className="hidden lg:inline">طلباتي</span>
              {orders.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] font-black flex items-center justify-center shadow-2xs">
                  {orders.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white p-2.5 sm:px-4 rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartTotalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-950 font-black text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-teal-600 shadow-2xs">
                    {cartTotalItems}
                  </span>
                )}
              </div>
              <div className="hidden sm:block text-right">
                <span className="block text-[10px] text-teal-100 font-medium leading-tight">سلة الشراء</span>
                <span className="block text-xs font-black">{cartSubtotal} ج.م</span>
              </div>
            </button>

          </div>
        </div>

        {/* Mobile Search Input & Popup */}
        <div className="mt-2.5 md:hidden relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={filterState.searchQuery || ''}
              onChange={e => setFilterState(prev => ({ ...prev, searchQuery: e.target.value }))}
              onFocus={() => setSearchFocused(true)}
              placeholder="ابحث باسم المنتج، الماركة أو القسم..."
              className="w-full bg-slate-100/90 border border-slate-200/90 rounded-xl py-2 pr-10 pl-10 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-600 focus:bg-white transition-all shadow-2xs"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-2.5" />
            
            {filterState.searchQuery && (
              <button
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                className="p-1 text-slate-400 hover:text-slate-700 absolute left-3 top-2"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Mobile Predictive Dropdown */}
          {searchFocused && (
            <div className="absolute top-full right-0 left-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 text-right animate-in fade-in slide-in-from-top-2">
              {filterState.searchQuery?.trim() !== '' ? (
                searchResults.length > 0 ? (
                  <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                    {searchResults.map(product => (
                      <div
                        key={product.id}
                        className="p-2.5 hover:bg-slate-50 flex items-center gap-2.5 text-right cursor-pointer"
                        onClick={() => {
                          saveRecentSearch(filterState.searchQuery || '');
                          openProductDetails(product);
                          setSearchFocused(false);
                        }}
                      >
                        <img 
                          src={product.image} 
                          alt={product.arName} 
                          className="w-9 h-9 object-cover rounded-lg border border-slate-200 bg-slate-50 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate">{product.arName}</p>
                          <span className="text-[10px] text-teal-700 font-extrabold">{product.price} ج.م</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product, 1);
                            saveRecentSearch(filterState.searchQuery || '');
                          }}
                          className="bg-teal-600 text-white p-1.5 rounded-md font-bold text-[10px]"
                        >
                          شراء
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => {
                        saveRecentSearch(filterState.searchQuery || '');
                        setActiveView('catalog');
                        setSearchFocused(false);
                      }}
                      className="w-full py-2 text-center text-xs font-bold text-teal-700 bg-teal-50"
                    >
                      عرض في الكتالوج ({searchResults.length})
                    </button>
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-500">
                    لم نجد نتائج تطابق "{filterState.searchQuery}"
                  </div>
                )
              ) : (
                <div className="p-3 space-y-3">
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold mb-1">
                        <span>عمليات البحث الأخيرة</span>
                        <button onClick={clearRecentSearches} className="text-slate-400">مسح</button>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {recentSearches.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setFilterState(prev => ({ ...prev, searchQuery: q }));
                              saveRecentSearch(q);
                            }}
                            className="bg-slate-100 text-slate-700 text-[11px] px-2 py-0.5 rounded border border-slate-200"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="text-[11px] text-slate-700 font-bold mb-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-amber-500" />
                      <span>الأكثر طلباً</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {POPULAR_SEARCH_TAGS.slice(0, 5).map((tag, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setFilterState(prev => ({ ...prev, searchQuery: tag }));
                            saveRecentSearch(tag);
                          }}
                          className="bg-amber-50 text-amber-900 border border-amber-200 text-[11px] px-2 py-0.5 rounded font-bold"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 3. Category Sub-header Navigation */}
      <nav className="bg-slate-900 text-slate-200 text-xs font-semibold border-t border-slate-800 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 py-1">
          <button
            onClick={() => handleCategoryClick('all')}
            className={`px-3 py-2 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 ${
              activeView === 'catalog' && filterState.categoryId === 'all'
                ? 'bg-teal-600 text-white font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>جميع المنتجات</span>
          </button>

          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`px-3 py-2 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                filterState.categoryId === cat.id
                  ? 'bg-teal-600 text-white font-bold'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <span>{cat.arName}</span>
            </button>
          ))}

          <button
            onClick={onOpenCalculator}
            className="mr-auto px-3 py-2 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 text-emerald-400 hover:bg-slate-800 font-bold bg-slate-800/60 border border-emerald-500/30"
          >
            <Calculator className="w-3.5 h-3.5 text-emerald-400" />
            <span>حاسبة توفير الجملة</span>
          </button>

          <button
            onClick={() => setActiveView('store_photos')}
            className={`px-3 py-2 rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 text-amber-400 hover:bg-slate-800 font-bold ${
              activeView === 'store_photos' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : ''
            }`}
          >
            <Store className="w-3.5 h-3.5 text-amber-400" />
            <span>معرض صور وفروع المحل</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 p-4 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400 px-2 mb-2">الأقسام الرئيسية</p>
            <button
              onClick={() => handleCategoryClick('all')}
              className="w-full text-right py-2.5 px-3 rounded-lg hover:bg-slate-100 font-bold text-slate-800 flex justify-between items-center"
            >
              <span>كل المنتجات والكتالوج</span>
              <ArrowLeft className="w-4 h-4 text-slate-400" />
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="w-full text-right py-2.5 px-3 rounded-lg hover:bg-slate-100 font-medium text-slate-700 flex justify-between items-center"
              >
                <span>{cat.arName}</span>
                <span className="text-[11px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{cat.productCount}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => { setActiveView('b2b'); setMobileMenuOpen(false); }}
              className="w-full py-2.5 px-3 bg-amber-50 text-amber-900 border border-amber-200 rounded-xl font-bold text-xs text-right flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-600" />
                طلبات الجملة B2B للمطاعم والشركات
              </span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => { setActiveView('store_photos'); setMobileMenuOpen(false); }}
              className="w-full py-2.5 px-3 bg-slate-100 text-slate-800 rounded-xl font-bold text-xs text-right flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Store className="w-4 h-4 text-emerald-600" />
                صور وفروع المحل الحقيقي
              </span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
