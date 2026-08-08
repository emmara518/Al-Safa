import React from 'react';
import { 
  Package, 
  RotateCcw, 
  Clock, 
  Truck, 
  CheckCircle2, 
  ChevronDown, 
  ExternalLink,
  MapPin,
  ShoppingBag
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';

export const CustomerOrdersView: React.FC = () => {
  const { orders, reorderItems, setActiveOrder, setActiveView } = useStore();

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900">سجل طلباتي ومتابعة الشحن</h1>
            <p className="text-xs text-slate-500 mt-1">
              جميع الطلبات التي تم إجراؤها على حسابك في الصفا ستور
            </p>
          </div>

          <button
            onClick={() => setActiveView('catalog')}
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs"
          >
            طلب جديد من الكتالوج
          </button>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map(order => {
              const statusColor = 
                order.status === 'delivered' ? 'bg-teal-100 text-teal-900 border-teal-300' :
                order.status === 'out_for_delivery' ? 'bg-amber-100 text-amber-900 border-amber-300' :
                order.status === 'preparing' ? 'bg-blue-100 text-blue-900 border-blue-300' :
                'bg-slate-100 text-slate-800 border-slate-300';

              const statusLabel = 
                order.status === 'delivered' ? 'تم التسليم بنجاح ✅' :
                order.status === 'out_for_delivery' ? 'خرج للتوصيل مع المندوب 🚚' :
                order.status === 'preparing' ? 'جاري التجهيز والتغليف 📦' :
                'قيد المراجعة والتأكيد ⏳';

              return (
                <div key={order.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                  
                  {/* Order Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-black text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
                        #{order.orderNumber}
                      </span>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${statusColor}`}>
                        {statusLabel}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 font-medium">
                      تاريخ الطلب: {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2.5">
                        <img 
                          src={item.product.image} 
                          alt={item.product.arName} 
                          className="w-10 h-10 object-contain rounded-lg border border-slate-200 p-0.5 bg-white"
                        />
                        <div className="min-w-0 text-xs">
                          <p className="font-bold text-slate-800 truncate">{item.product.arName}</p>
                          <p className="text-[11px] text-slate-500">الكمية: {item.quantity} قطعة</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer Actions & Reorder Button */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-700">
                      <span>إجمالي الطلب: </span>
                      <strong className="text-teal-700 text-sm font-black">{order.total} ج.م</strong>
                      <span className="text-slate-400 mr-2">({order.customer.governorateName})</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setActiveOrder(order);
                          setActiveView('order_confirmation');
                        }}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2 px-3.5 rounded-xl border border-slate-200 transition-colors"
                      >
                        عرض تفاصيل الفاتورة
                      </button>

                      {/* 1-CLICK REORDER BUTTON */}
                      <button
                        onClick={() => reorderItems(order)}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs py-2 px-4 rounded-xl shadow-xs transition-all flex items-center gap-1.5 active:scale-95"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>إعادة الطلب بنقرة واحدة 🔄</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">لا توجد طلبات سابقة في هذا المتصفح</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              عند إتمام أي طلب في الصفا ستور سيظهر هنا لمتابعة حالة الشحن وإعادة الطلب بسهولة.
            </p>
            <button
              onClick={() => setActiveView('catalog')}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-xs"
            >
              تصفح الكتالوج والبدء بالشراء
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
