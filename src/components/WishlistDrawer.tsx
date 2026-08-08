import React from 'react';
import { Heart, X, ShoppingCart, Trash2, ArrowLeft, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ isOpen, onClose }) => {
  const { wishlist, toggleWishlist, products, addToCart, openProductDetails } = useStore();

  if (!isOpen) return null;

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs flex justify-end transition-opacity">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-left duration-300">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">المفضلة والمنتجات المحفوظة</h2>
              <p className="text-xs text-slate-400">{wishlistProducts.length} منتجات في قائمتك</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto border border-rose-100">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">قائمة المفضلة فارغة حالياً</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                يمكنك إضافة أية منتجات تعجبك إلى المفضلة بالنقر على أيقونة القلب على كارت المنتج
              </p>
            </div>
          ) : (
            wishlistProducts.map(product => (
              <div 
                key={product.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-3 hover:border-teal-400 transition-all group"
              >
                <img 
                  src={product.image} 
                  alt={product.arName} 
                  className="w-16 h-16 object-cover rounded-lg bg-white shrink-0 border border-slate-200"
                />

                <div className="flex-1 min-w-0 text-right">
                  <h4 
                    onClick={() => {
                      openProductDetails(product);
                      onClose();
                    }}
                    className="font-bold text-slate-900 text-xs truncate hover:text-teal-600 cursor-pointer"
                  >
                    {product.arName}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{product.brand} - {product.unitSize}</p>
                  
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="font-extrabold text-teal-700 text-sm">{product.price} ج.م</span>
                    {product.wholesalePrice < product.price && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                        جملة: {product.wholesalePrice} ج.م
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="p-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                    title="إضافة للسلة"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-400 transition-colors"
                    title="حذف من المفضلة"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistProducts.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
            <button
              onClick={() => {
                wishlistProducts.forEach(p => addToCart(p, 1));
                onClose();
              }}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>إضافة كافة المنتجات المفضلة إلى السلة</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
