import React, { useState, useEffect, useRef } from 'react';
import { Flame, Clock, ShoppingCart, Sparkles, ChevronRight, ChevronLeft, Eye, Zap, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

// Interactive 3D Card Component with depth layers & specular glare
const DealCard3D: React.FC<{
  product: Product;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}> = ({ product, onOpenDetails, onAddToCart }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (-12 to +12 degrees)
    const rotY = ((x - centerX) / centerX) * 14;
    const rotX = -((y - centerY) / centerY) * 14;

    setRotateX(rotX);
    setRotateY(rotY);

    // Calculate glare position
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setGlarePos({ x: glareX, y: glareY, opacity: 0.25 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setGlarePos({ x: 50, y: 50, opacity: 0 });
  };

  // Discount percentage
  const originalPrice = Math.round(product.price * 1.22);
  const discountPercent = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div 
      className="perspective-1000 w-full sm:w-[320px] shrink-0 my-2"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={cardRef}
        onClick={() => onOpenDetails(product)}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? '1.03, 1.03, 1.03' : '1, 1, 1'})`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
          transformStyle: 'preserve-3d'
        }}
        className="relative bg-gradient-to-b from-slate-900/95 via-slate-900 to-slate-950 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-4 text-right cursor-pointer shadow-2xl overflow-hidden group select-none"
      >
        {/* Specular glare overlay */}
        <div 
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-30 rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,${glarePos.opacity}) 0%, transparent 60%)`,
          }}
        />

        {/* Dynamic 3D Ambient Backlight Glow */}
        <div 
          className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-teal-500/20 to-amber-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
        />

        {/* 3D Floating Discount Badge */}
        <div 
          style={{ transform: 'translateZ(45px)', transformStyle: 'preserve-3d' }}
          className="absolute top-3 right-3 z-20 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[11px] px-2.5 py-1 rounded-lg shadow-lg border border-amber-300/50 flex items-center gap-1 animate-pulse"
        >
          <Zap className="w-3 h-3 fill-slate-950" />
          <span>وفر {discountPercent}%</span>
        </div>

        {/* 3D Floating Brand Tag */}
        <div 
          style={{ transform: 'translateZ(35px)' }}
          className="absolute top-3 left-3 z-20 bg-slate-950/80 border border-slate-700/80 text-teal-300 font-bold text-[10px] px-2 py-0.5 rounded-md backdrop-blur-md"
        >
          {product.brand}
        </div>

        {/* 3D Pop-out Product Image */}
        <div 
          style={{ transform: 'translateZ(30px)' }}
          className="relative w-full h-40 rounded-xl overflow-hidden mb-3 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/60 flex items-center justify-center p-2 group-hover:shadow-2xl transition-all"
        >
          <img 
            src={product.image} 
            alt={product.arName} 
            className="h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.6)] group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          
          <div className="absolute bottom-2 right-2 text-[10px] text-slate-300 font-semibold bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
            الحجم: {product.unitSize}
          </div>
        </div>

        {/* 3D Title & Details */}
        <div style={{ transform: 'translateZ(25px)' }} className="space-y-1 mb-3">
          <h4 className="font-extrabold text-white text-sm leading-snug line-clamp-1 group-hover:text-amber-300 transition-colors">
            {product.arName}
          </h4>
          <p className="text-[11px] text-slate-400 line-clamp-1">{product.arDescription}</p>
        </div>

        {/* 3D Price & Action Bar */}
        <div 
          style={{ transform: 'translateZ(35px)' }}
          className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2"
        >
          <div className="text-right">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-black text-amber-400">{product.price} ج.م</span>
              <span className="text-xs text-slate-500 line-through font-mono">{originalPrice} ج.م</span>
            </div>
            {product.wholesalePrice < product.price && (
              <span className="text-[10px] text-teal-400 font-bold block">
                سعر جملة الشركات: {product.wholesalePrice} ج.م
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            style={{ transform: 'translateZ(10px)' }}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-lg active:scale-95 transition-all"
            title="أضف للسلة"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>شراء</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export const FlashDealsBanner: React.FC = () => {
  const { products, openProductDetails, addToCart } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Flash sale countdown timer (sets to 4 hours from load)
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 38,
    seconds: 24
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter deal products
  const dealProducts = products.filter(p => p.isBestSeller || p.isFeatured || p.wholesalePrice < p.price);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-8 px-4 border-y border-amber-500/30 overflow-hidden shadow-2xl">
      
      {/* 3D Background Lighting Grid Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-teal-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-6 relative z-10">
        
        {/* Section 3D Header & Timer Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-slate-900/80 border border-amber-500/30 p-4 sm:p-5 rounded-2xl backdrop-blur-md shadow-xl">
          
          {/* Title Branding */}
          <div className="flex items-center gap-3 text-right">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-lg border border-amber-300">
                <Flame className="w-7 h-7 fill-slate-950 animate-pulse" />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                  عرض ثلاثي الأبعاد
                </span>
                <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                  عروض الصفا الخاطفة <span className="text-amber-400">اليومية</span>
                </h2>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                تصفح أقوى التخفيضات على أطنان الورقيات والمنظفات بأسعار القطاعي والجملة
              </p>
            </div>
          </div>

          {/* 3D Glass Countdown Cubes */}
          <div className="flex items-center gap-2 bg-slate-950/90 border border-amber-500/40 p-2 sm:p-2.5 rounded-2xl shadow-inner">
            <div className="flex items-center gap-1 text-amber-400 font-bold text-xs ml-2">
              <Clock className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="hidden sm:inline">ينتهي العرض خلال:</span>
            </div>

            {/* Hours Cube */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-b from-slate-800 to-slate-900 border border-amber-500/40 rounded-xl flex items-center justify-center text-amber-300 font-mono font-black text-base shadow-md">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <span className="text-[9px] text-slate-400 font-bold mt-1">ساعة</span>
            </div>

            <span className="text-amber-400 font-black text-sm pb-3">:</span>

            {/* Minutes Cube */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-b from-slate-800 to-slate-900 border border-amber-500/40 rounded-xl flex items-center justify-center text-amber-300 font-mono font-black text-base shadow-md">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <span className="text-[9px] text-slate-400 font-bold mt-1">دقيقة</span>
            </div>

            <span className="text-amber-400 font-black text-sm pb-3">:</span>

            {/* Seconds Cube */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-b from-amber-500 to-amber-600 border border-amber-300 rounded-xl flex items-center justify-center text-slate-950 font-mono font-black text-base shadow-md">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <span className="text-[9px] text-amber-400 font-bold mt-1">ثانية</span>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              onClick={scrollRight}
              className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white flex items-center justify-center transition-all hover:border-amber-400 active:scale-95 shadow-md"
              aria-label="السابق"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={scrollLeft}
              className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white flex items-center justify-center transition-all hover:border-amber-400 active:scale-95 shadow-md"
              aria-label="التالي"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* 3D Products Carousel Strip */}
        <div 
          ref={scrollContainerRef}
          className="flex items-center gap-4 overflow-x-auto pb-4 pt-2 scrollbar-none scroll-smooth px-1"
        >
          {dealProducts.map(product => (
            <DealCard3D
              key={product.id}
              product={product}
              onOpenDetails={openProductDetails}
              onAddToCart={(p) => addToCart(p, 1)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

