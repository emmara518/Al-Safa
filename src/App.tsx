import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FlashDealsBanner } from './components/FlashDealsBanner';
import { WishlistDrawer } from './components/WishlistDrawer';
import { WholesaleCalculatorModal } from './components/WholesaleCalculatorModal';
import { TrustSection } from './components/TrustSection';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { ProductSliderSection } from './components/ProductSliderSection';
import { ProductListing } from './components/ProductListing';
import { ProductDetailsView } from './components/ProductDetailsView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { OrderConfirmationView } from './components/OrderConfirmationView';
import { CustomerOrdersView } from './components/CustomerOrdersView';
import { StoreContentSection } from './components/StoreContentSection';
import { WholesaleHubView } from './components/WholesaleHubView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { Footer } from './components/Footer';
import { ArrowLeft, Building2, Sparkles, Store, ShieldCheck, Flame, FileText, Package, Calculator } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    products, 
    setFilterState,
    isAdminMode
  } = useStore();

  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);

  const featuredProducts = products.filter(p => p.isFeatured || p.isBestSeller);
  const detergentsProducts = products.filter(p => p.categoryId === 'detergents');
  const paperProducts = products.filter(p => p.categoryId === 'paper_products');
  const packagingProducts = products.filter(p => p.categoryId === 'packaging');

  if (isAdminMode) {
    return <AdminDashboardView />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-['Cairo',sans-serif] selection:bg-emerald-500 selection:text-white">
      {/* Persistent Navigation Header */}
      <Header 
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCalculator={() => setCalculatorOpen(true)}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      {/* Slide-over Wishlist Drawer */}
      <WishlistDrawer 
        isOpen={wishlistOpen} 
        onClose={() => setWishlistOpen(false)} 
      />

      {/* Wholesale Calculator Modal */}
      <WholesaleCalculatorModal 
        isOpen={calculatorOpen} 
        onClose={() => setCalculatorOpen(false)} 
      />

      {/* Dynamic View Controller */}
      <main className="flex-1">
        
        {/* VIEW 1: HOME PAGE */}
        {activeView === 'home' && (
          <div className="space-y-0">
            {/* 1. Hero Section */}
            <HeroSection />

            {/* 2. Flash Deals Banner */}
            <FlashDealsBanner />

            {/* 3. Trust Pillars Section ("ليه الصفا؟") */}
            <TrustSection />

            {/* 4. Categories Navigation Grid */}
            <CategoryGrid />

            {/* 5. Horizontal Product Sliders Showcase */}
            <div className="space-y-2 py-4">
              {/* Slider 1: Best Sellers */}
              <ProductSliderSection
                title="أفضل المنتجات والأكثر طلباً"
                subtitle="منتجات أصلية يثق بها آلاف العملاء ومطلوبة يومياً"
                badge="الأكثر مبيعاً"
                icon={<Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
                products={featuredProducts}
                onViewAll={() => {
                  setFilterState(prev => ({ ...prev, categoryId: 'all', sortBy: 'best_seller' }));
                  setActiveView('catalog');
                }}
                viewAllLabel={`عرض كافة العروض (${products.length} منتج)`}
              />

              {/* Slider 2: Detergents Category */}
              <ProductSliderSection
                title="قسم المنظفات والمطهرات"
                subtitle="أقوى سوائل الغسيل، المطهرات، ومعطرات الجو للمنازل والشركات"
                badge="أعلى جودة"
                icon={<Sparkles className="w-3.5 h-3.5 text-teal-600" />}
                products={detergentsProducts}
                onViewAll={() => {
                  setFilterState(prev => ({ ...prev, categoryId: 'detergents', subcategory: 'all' }));
                  setActiveView('catalog');
                }}
                viewAllLabel="تصفح المنظفات"
              />

              {/* Slider 3: Paper Products */}
              <ProductSliderSection
                title="قسم المنتجات الورقية والمناديل"
                subtitle="مناديل وجه، سحب، بكر تواليت، وبكر مطبخ بامتصاص عالي"
                badge="نعومة ونظافة"
                icon={<FileText className="w-3.5 h-3.5 text-teal-600" />}
                products={paperProducts}
                onViewAll={() => {
                  setFilterState(prev => ({ ...prev, categoryId: 'paper_products', subcategory: 'all' }));
                  setActiveView('catalog');
                }}
                viewAllLabel="تصفح الورقيات"
              />

              {/* Slider 4: Packaging & Disposables */}
              <ProductSliderSection
                title="قسم مستلزمات التغليف والأدوات"
                subtitle="أكواب ورقية وبلاستيك، أكياس قمامة، وأطباق فوم للمطاعم والمنزل"
                badge="تغليف متكامل"
                icon={<Package className="w-3.5 h-3.5 text-teal-600" />}
                products={packagingProducts}
                onViewAll={() => {
                  setFilterState(prev => ({ ...prev, categoryId: 'packaging', subcategory: 'all' }));
                  setActiveView('catalog');
                }}
                viewAllLabel="تصفح مستلزمات التغليف"
              />
            </div>

            {/* 6. B2B Wholesale Banner Teaser */}
            <section className="py-12 bg-slate-950 text-white relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4">
                <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border border-amber-800/60 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                  <div className="space-y-3 text-right max-w-xl">
                    <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-lg text-xs font-bold border border-amber-500/30">
                      <Building2 className="w-4 h-4" />
                      <span>تجهيز مطاعم، كافيهات، وشركات</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-white">
                      صاحب مطعم أو شركة وعاوز أسعار جملة كراتين؟
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      نوفر لك أكياس التغليف، مناديل السفرة، الأكواب الورقية، والمنظفات بالكميات الكبيرة وبخصم جملة مباشر يناسب ميزانية مشروعك.
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-wrap gap-3">
                    <button
                      onClick={() => setCalculatorOpen(true)}
                      className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold text-xs px-5 py-3.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                    >
                      <Calculator className="w-4 h-4" />
                      <span>حاسبة توفير الجملة</span>
                    </button>

                    <button
                      onClick={() => setActiveView('b2b')}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2"
                    >
                      <span>دخول قسم الجملة B2B</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. Real Store Content Preview */}
            <StoreContentSection />
          </div>
        )}

        {/* VIEW 2: CATALOG */}
        {activeView === 'catalog' && <ProductListing />}

        {/* VIEW 3: PRODUCT DETAILS */}
        {activeView === 'product_details' && <ProductDetailsView />}

        {/* VIEW 4: CHECKOUT */}
        {activeView === 'checkout' && <CheckoutView />}

        {/* VIEW 5: ORDER CONFIRMATION */}
        {activeView === 'order_confirmation' && <OrderConfirmationView />}

        {/* VIEW 6: CUSTOMER ORDERS */}
        {activeView === 'my_orders' && <CustomerOrdersView />}

        {/* VIEW 7: B2B WHOLESALE HUB */}
        {activeView === 'b2b' && <WholesaleHubView />}

        {/* VIEW 8: STORE PHOTOS & BRANCHES */}
        {activeView === 'store_photos' && <StoreContentSection />}

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}
