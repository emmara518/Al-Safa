import React, { useState } from 'react';
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  Users, 
  Tag, 
  Building2, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  SlidersHorizontal,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, OrderStatus } from '../types';

export const AdminDashboardView: React.FC = () => {
  const { 
    products, 
    orders, 
    wholesaleInquiries, 
    coupons, 
    categories,
    addProduct, 
    updateProduct, 
    deleteProduct, 
    updateOrderStatus,
    updateInquiryStatus,
    addCoupon,
    setIsAdminMode
  } = useStore();

  const [activeTab, setActiveTab] = useState<'stats' | 'orders' | 'products' | 'coupons' | 'inquiries'>('stats');

  // Stats calculation
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const lowStockProducts = products.filter(p => p.stock <= 10);

  // New Product Modal State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [prodForm, setProdForm] = useState({
    arName: '',
    name: '',
    brand: 'فريدال',
    categoryId: 'detergents' as any,
    subcategory: 'منظفات أرضيات',
    description: '',
    price: 100,
    wholesalePrice: 85,
    minWholesaleQty: 3,
    unitSize: '1 كجم',
    stock: 50,
    sku: `SAFA-${Math.floor(100 + Math.random() * 900)}`,
    image: 'https://images.unsplash.com/photo-1585832770485-e68a5fc88280?auto=format&fit=crop&w=800&q=80'
  });

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...prodForm
      });
    } else {
      addProduct({
        ...prodForm,
        rating: 5.0,
        reviewsCount: 1
      });
    }
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleEditClick = (p: Product) => {
    setEditingProduct(p);
    setProdForm({
      arName: p.arName,
      name: p.name,
      brand: p.brand,
      categoryId: p.categoryId,
      subcategory: p.subcategory,
      description: p.description,
      price: p.price,
      wholesalePrice: p.wholesalePrice,
      minWholesaleQty: p.minWholesaleQty,
      unitSize: p.unitSize,
      stock: p.stock,
      sku: p.sku,
      image: p.image
    });
    setShowProductModal(true);
  };

  // Coupon Form State
  const [couponCode, setCouponCode] = useState('');
  const [couponPercent, setCouponPercent] = useState(10);
  const [couponMinSpend, setCouponMinSpend] = useState(200);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    addCoupon({
      code: couponCode.toUpperCase(),
      discountPercentage: Number(couponPercent),
      minSpend: Number(couponMinSpend),
      description: `خصم ${couponPercent}% كود إدارة`,
      isActive: true
    });
    setCouponCode('');
  };

  return (
    <div className="py-8 bg-slate-900 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        
        {/* Admin Top Navigation */}
        <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 font-black flex items-center justify-center">
              ⚙️
            </div>
            <div>
              <h1 className="text-xl font-black text-white">لوحة تحكم وإدارة الصفا ستور</h1>
              <p className="text-xs text-slate-400">إدارة الكتالوج، المبيعات، الشحن، وطلبات الجملة</p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminMode(false)}
            className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <ArrowRight className="w-4 h-4" />
            <span>الخروج من الإدارة والعودة للمتجر</span>
          </button>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'stats' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>الإحصائيات والأداء</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'orders' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>إدارة الطلبات ({orders.length})</span>
            {pendingOrders.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'products' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>إدارة المنتجات ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'inquiries' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>طلبات الجملة B2B ({wholesaleInquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('coupons')}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'coupons' ? 'bg-amber-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>الكوبونات والعروض</span>
          </button>
        </div>

        {/* TAB 1: STATS OVERVIEW */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-right">
              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
                <span className="text-slate-400 text-xs block font-medium">إجمالي الإيرادات</span>
                <p className="text-2xl font-black text-teal-400">{totalRevenue} ج.م</p>
                <span className="text-[10px] text-slate-500">من كافة الطلبات المقبولة</span>
              </div>

              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
                <span className="text-slate-400 text-xs block font-medium">عدد الطلبات الإجمالي</span>
                <p className="text-2xl font-black text-amber-400">{orders.length} طلبات</p>
                <span className="text-[10px] text-slate-500">{pendingOrders.length} طلب ينتظر التأكيد</span>
              </div>

              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
                <span className="text-slate-400 text-xs block font-medium">طلبات الجملة B2B</span>
                <p className="text-2xl font-black text-blue-400">{wholesaleInquiries.length} طلبات</p>
                <span className="text-[10px] text-slate-500">طلبات التوريد للمطاعم والشركات</span>
              </div>

              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 space-y-2">
                <span className="text-slate-400 text-xs block font-medium">المنتجات القريبة من النفاد</span>
                <p className="text-2xl font-black text-rose-400">{lowStockProducts.length} منتجات</p>
                <span className="text-[10px] text-slate-500">كمية أقل من 10 قطع بالمخزن</span>
              </div>
            </div>

            {/* Low Stock Alerts Table */}
            {lowStockProducts.length > 0 && (
              <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700 space-y-3">
                <h3 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>تنبيهات المخزون - يفضل إعادة طلب التوريد لمخازن الصفا</span>
                </h3>
                <div className="divide-y divide-slate-700 text-xs">
                  {lowStockProducts.map(p => (
                    <div key={p.id} className="py-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={p.image} alt={p.arName} className="w-8 h-8 object-contain rounded bg-white p-0.5" />
                        <span className="font-bold text-white">{p.arName}</span>
                      </div>
                      <span className="text-rose-400 font-bold">المتبقي: {p.stock} قطعة</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4 text-right">
            <h2 className="text-lg font-bold text-white">جدول إدارة ومعالجة الطلبات</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-700">
                    <th className="p-3">رقم الطلب</th>
                    <th className="p-3">اسم العميل والهاتف</th>
                    <th className="p-3">المحافظة والعنوان</th>
                    <th className="p-3">الإجمالي</th>
                    <th className="p-3">حالة الشحن</th>
                    <th className="p-3">تغيير الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700 text-slate-200">
                  {orders.map(ord => (
                    <tr key={ord.id} className="hover:bg-slate-750">
                      <td className="p-3 font-mono font-bold text-amber-400">#{ord.orderNumber}</td>
                      <td className="p-3">
                        <p className="font-bold text-white">{ord.customer.fullName}</p>
                        <p className="text-[11px] text-slate-400 font-mono">{ord.customer.phone}</p>
                      </td>
                      <td className="p-3">
                        <p className="font-bold">{ord.customer.governorateName} - {ord.customer.city}</p>
                        <p className="text-[10px] text-slate-400 truncate max-w-xs">{ord.customer.addressDetails}</p>
                      </td>
                      <td className="p-3 font-bold text-teal-400">{ord.total} ج.م</td>
                      <td className="p-3">
                        <span className="bg-slate-900 border border-slate-600 px-2.5 py-1 rounded-lg text-[11px] font-bold text-amber-300">
                          {ord.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <select
                          value={ord.status}
                          onChange={e => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                          className="bg-slate-900 border border-slate-600 rounded-lg p-1.5 text-xs text-white font-bold focus:outline-none"
                        >
                          <option value="pending">قيد المراجعة (Pending)</option>
                          <option value="confirmed">تم التأكيد (Confirmed)</option>
                          <option value="preparing">جاري التجهيز (Preparing)</option>
                          <option value="out_for_delivery">خرج للتوصيل (Out for Delivery)</option>
                          <option value="delivered">تم التسليم (Delivered)</option>
                          <option value="cancelled">ملغي (Cancelled)</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4 text-right">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">كتالوج المنتجات والأسعار</h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowProductModal(true);
                }}
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة منتج جديد</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-700">
                    <th className="p-3">المنتج والماركة</th>
                    <th className="p-3">سعر القطاعي</th>
                    <th className="p-3">سعر الجملة</th>
                    <th className="p-3">المخزون</th>
                    <th className="p-3">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-slate-750">
                      <td className="p-3 flex items-center gap-2.5">
                        <img src={p.image} alt={p.arName} className="w-10 h-10 object-contain bg-white rounded p-0.5" />
                        <div>
                          <p className="font-bold text-white">{p.arName}</p>
                          <p className="text-[10px] text-slate-400">{p.brand} • {p.unitSize}</p>
                        </div>
                      </td>
                      <td className="p-3 font-bold text-white">{p.price} ج.م</td>
                      <td className="p-3 font-bold text-amber-400">{p.wholesalePrice} ج.م</td>
                      <td className="p-3 font-bold text-teal-400">{p.stock} قطعة</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-1.5 bg-slate-700 hover:bg-slate-600 text-amber-300 rounded-lg"
                            title="تعديل المنتج"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 bg-slate-700 hover:bg-rose-900 text-rose-400 rounded-lg"
                            title="حذف المنتج"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: B2B INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4 text-right">
            <h2 className="text-lg font-bold text-white">طلبات عروض الأسعار والتوريدات التجاري B2B</h2>
            <div className="divide-y divide-slate-700">
              {wholesaleInquiries.map(inq => (
                <div key={inq.id} className="py-4 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-amber-400 text-sm">{inq.companyName} ({inq.contactPerson})</span>
                    <span className="text-slate-400">{inq.governorate} • {inq.phone}</span>
                  </div>
                  <p className="text-xs text-slate-300 bg-slate-900 p-3 rounded-xl border border-slate-700">
                    {inq.requiredItemsDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: COUPONS */}
        {activeTab === 'coupons' && (
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-6 text-right">
            <h2 className="text-lg font-bold text-white">إدارة أكواد الخصم والعروض</h2>
            <form onSubmit={handleCreateCoupon} className="grid sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                placeholder="كود الخصم (مثل SAFA20)"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white font-bold uppercase"
              />
              <input
                type="number"
                placeholder="نسبة الخصم %"
                value={couponPercent}
                onChange={e => setCouponPercent(Number(e.target.value))}
                className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white font-bold"
              />
              <input
                type="number"
                placeholder="الحد الأدنى للشراء"
                value={couponMinSpend}
                onChange={e => setCouponMinSpend(Number(e.target.value))}
                className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white font-bold"
              />
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs py-3 rounded-xl"
              >
                إضافة الكود
              </button>
            </form>

            <div className="space-y-2">
              {coupons.map(c => (
                <div key={c.code} className="bg-slate-900 p-3 rounded-xl border border-slate-700 flex justify-between text-xs text-slate-200">
                  <span className="font-mono font-bold text-teal-400">{c.code}</span>
                  <span>خصم {c.discountPercentage}% (حد أدنى: {c.minSpend} ج.م)</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MODAL: ADD / EDIT PRODUCT */}
        {showProductModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 max-w-lg w-full space-y-4 text-right max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                <h3 className="font-bold text-white text-base">
                  {editingProduct ? 'تعديل بيانات المنتج' : 'إضافة منتج جديد للكتالوج'}
                </h3>
                <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-300 font-bold block mb-1">اسم المنتج بالعربية *</label>
                  <input
                    type="text"
                    required
                    value={prodForm.arName}
                    onChange={e => setProdForm({ ...prodForm, arName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">الماركة</label>
                    <input
                      type="text"
                      value={prodForm.brand}
                      onChange={e => setProdForm({ ...prodForm, brand: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">الحجم / العبوة</label>
                    <input
                      type="text"
                      value={prodForm.unitSize}
                      onChange={e => setProdForm({ ...prodForm, unitSize: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">سعر القطاعي (ج.م) *</label>
                    <input
                      type="number"
                      required
                      value={prodForm.price}
                      onChange={e => setProdForm({ ...prodForm, price: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">سعر الجملة (ج.م) *</label>
                    <input
                      type="number"
                      required
                      value={prodForm.wholesalePrice}
                      onChange={e => setProdForm({ ...prodForm, wholesalePrice: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">الكمية بالمخزن *</label>
                    <input
                      type="number"
                      required
                      value={prodForm.stock}
                      onChange={e => setProdForm({ ...prodForm, stock: Number(e.target.value) })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">رابط الصورة</label>
                    <input
                      type="text"
                      value={prodForm.image}
                      onChange={e => setProdForm({ ...prodForm, image: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 font-bold block mb-1">وصف المنتج</label>
                  <textarea
                    rows={2}
                    value={prodForm.description}
                    onChange={e => setProdForm({ ...prodForm, description: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 rounded-xl"
                >
                  حفظ المنتجات
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
