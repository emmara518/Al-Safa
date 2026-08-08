import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  Category, 
  Brand, 
  CartItem, 
  EgyptianGovernorate, 
  Order, 
  Coupon, 
  WholesaleInquiry, 
  FilterState,
  CategoryId,
  OrderStatus
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  CATEGORIES, 
  BRANDS, 
  EGYPTIAN_GOVERNORATES, 
  INITIAL_COUPONS, 
  STORE_BRANCHES, 
  STORE_POSTS 
} from '../data/mockData';

export type ActiveView = 
  | 'home' 
  | 'catalog' 
  | 'product_details' 
  | 'cart' 
  | 'checkout' 
  | 'order_confirmation' 
  | 'my_orders' 
  | 'b2b' 
  | 'store_photos' 
  | 'admin';

interface StoreContextType {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  governorates: EgyptianGovernorate[];
  coupons: Coupon[];
  
  // Filter state
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredProducts: Product[];
  
  // Cart state
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, isWholesaleRate?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartTotalItems: number;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  
  // Checkout & Governorate
  selectedGovernorate: EgyptianGovernorate;
  setSelectedGovernorate: (gov: EgyptianGovernorate) => void;
  appliedCoupon: Coupon | null;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  finalOrderTotal: number;
  
  // Navigation & View
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  openProductDetails: (product: Product) => void;
  
  // Orders
  orders: Order[];
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  createOrder: (customerData: any, paymentMethod: any) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;
  reorderItems: (order: Order) => void;
  
  // B2B Inquiries
  wholesaleInquiries: WholesaleInquiry[];
  submitWholesaleInquiry: (data: Omit<WholesaleInquiry, 'id' | 'date' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: WholesaleInquiry['status']) => void;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  
  // Admin Mode
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
  addProduct: (newProd: Omit<Product, 'id'>) => void;
  updateProduct: (updatedProd: Product) => void;
  deleteProduct: (productId: string) => void;
  addCoupon: (coupon: Coupon) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_CART = 'al_safa_cart_v1';
const LOCAL_STORAGE_ORDERS = 'al_safa_orders_v1';
const LOCAL_STORAGE_PRODUCTS = 'al_safa_products_v1';
const LOCAL_STORAGE_INQUIRIES = 'al_safa_inquiries_v1';
const LOCAL_STORAGE_WISHLIST = 'al_safa_wishlist_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Products State
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Failed saving products to localstorage', e);
    }
  }, [products]);

  // 2. Categories & Brands
  const [categories] = useState<Category[]>(CATEGORIES);
  const [brands] = useState<Brand[]>(BRANDS);
  const [governorates] = useState<EgyptianGovernorate[]>(EGYPTIAN_GOVERNORATES);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);

  // 3. Filter State
  const [filterState, setFilterState] = useState<FilterState>({
    categoryId: 'all',
    subcategory: 'all',
    brand: 'all',
    searchQuery: '',
    priceRange: [0, 1000],
    inStockOnly: false,
    wholesaleOnly: false,
    sortBy: 'featured'
  });

  const resetFilters = () => {
    setFilterState({
      categoryId: 'all',
      subcategory: 'all',
      brand: 'all',
      searchQuery: '',
      priceRange: [0, 1000],
      inStockOnly: false,
      wholesaleOnly: false,
      sortBy: 'featured'
    });
  };

  // 4. Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed saving cart to localstorage', e);
    }
  }, [cart]);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const addToCart = (product: Product, quantity = 1, isWholesaleRate = false) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        // Check if new quantity triggers wholesale rate
        const qualifiesWholesale = isWholesaleRate || newQty >= product.minWholesaleQty;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          isWholesaleRate: qualifiesWholesale
        };
        return updated;
      } else {
        const qualifiesWholesale = isWholesaleRate || quantity >= product.minWholesaleQty;
        return [...prev, { product, quantity, isWholesaleRate: qualifiesWholesale }];
      }
    });
    setCartDrawerOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          const qualifiesWholesale = newQty >= item.product.minWholesaleQty;
          return {
            ...item,
            quantity: newQty,
            isWholesaleRate: qualifiesWholesale
          };
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartSubtotal = cart.reduce((acc, item) => {
    const unitPrice = (item.isWholesaleRate || item.quantity >= item.product.minWholesaleQty)
      ? item.product.wholesalePrice
      : item.product.price;
    return acc + (unitPrice * item.quantity);
  }, 0);

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 5. Governorate & Shipping
  const [selectedGovernorate, setSelectedGovernorate] = useState<EgyptianGovernorate>(EGYPTIAN_GOVERNORATES[0]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const applyCouponCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    const found = coupons.find(c => c.code === trimmed && c.isActive);
    if (!found) {
      return { success: false, message: 'كود الخصم غير صحيح أو غير مفعل' };
    }
    if (found.minSpend && cartSubtotal < found.minSpend) {
      return { 
        success: false, 
        message: `هذا الكود يتطلب إجمالي مشتريات لا تقل عن ${found.minSpend} ج.م` 
      };
    }
    setAppliedCoupon(found);
    return { success: true, message: `تم تطبيق الخصم بنجاح! (${found.description})` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const discountAmount = appliedCoupon
    ? Math.min(
        (cartSubtotal * appliedCoupon.discountPercentage) / 100,
        appliedCoupon.maxDiscount || Infinity
      )
    : 0;

  const finalOrderTotal = Math.max(0, cartSubtotal - discountAmount + selectedGovernorate.shippingFee);

  // 6. Navigation & View
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setActiveView('product_details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 7. Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ORDERS);
      if (saved) return JSON.parse(saved);
      // Mock initial demo order
      return [
        {
          id: 'ord-1024',
          orderNumber: 'SAFA-1024',
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
          customer: {
            fullName: 'أحمد محمود العبد',
            phone: '01098765432',
            governorateId: 'cairo',
            governorateName: 'القاهرة',
            city: 'المعادي',
            district: 'شارع النصر',
            addressDetails: 'عمارة 14، الدور الثالث، شقة 6',
            notes: 'يرجى الاتصال قبل الوصول بـ 15 دقيقة'
          },
          items: [
            { product: INITIAL_PRODUCTS[0], quantity: 2, isWholesaleRate: false },
            { product: INITIAL_PRODUCTS[1], quantity: 1, isWholesaleRate: false },
            { product: INITIAL_PRODUCTS[3], quantity: 2, isWholesaleRate: false }
          ],
          subtotal: 510,
          shippingFee: 35,
          discount: 50,
          total: 495,
          paymentMethod: 'cod',
          paymentStatus: 'paid_on_delivery',
          status: 'out_for_delivery',
          trackingHistory: [
            { status: 'pending', label: 'تم استلام الطلب بنجاح', timestamp: 'أمس 02:30 م', completed: true },
            { status: 'confirmed', label: 'تم تأكيد البيانات وتجهيز الفاتورة', timestamp: 'أمس 04:15 م', completed: true },
            { status: 'preparing', label: 'جاري التجميع والتغليف بمخازن الصفا', timestamp: 'اليوم 09:00 ص', completed: true },
            { status: 'out_for_delivery', label: 'خرج مع مندوب توصيل الصفا', timestamp: 'اليوم 11:30 ص', completed: true },
            { status: 'delivered', label: 'تم التسليم للعميل', timestamp: 'قريباً', completed: false }
          ],
          adminNotes: 'عميل مميز في منطقة المعادي'
        }
      ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed saving orders', e);
    }
  }, [orders]);

  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  const createOrder = (customerData: any, paymentMethod: any): Order => {
    const orderNum = `SAFA-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      customer: customerData,
      items: [...cart],
      subtotal: cartSubtotal,
      shippingFee: selectedGovernorate.shippingFee,
      discount: discountAmount,
      total: finalOrderTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'unpaid' : 'paid_wallet',
      status: 'pending',
      trackingHistory: [
        { status: 'pending', label: 'تم استقبال الطلب بنجاح', timestamp: 'الآن', completed: true },
        { status: 'confirmed', label: 'جاري مراجعة الطلب بواسطة فريق الصفا', timestamp: 'قريباً', completed: false },
        { status: 'preparing', label: 'جاري تجهيز الشحنة والتغليف', timestamp: 'قريباً', completed: false },
        { status: 'out_for_delivery', label: 'جاري الشحن مع المندوب', timestamp: 'قريباً', completed: false },
        { status: 'delivered', label: 'تم الاستلام بنجاح', timestamp: 'قريباً', completed: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    clearCart();
    setAppliedCoupon(null);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    setOrders(prev => prev.map(ord => {
      if (ord.id === orderId) {
        const updatedTracking = ord.trackingHistory.map(step => {
          if (step.status === newStatus) {
            return { ...step, completed: true, timestamp: 'الآن', note };
          }
          return step;
        });
        return {
          ...ord,
          status: newStatus,
          trackingHistory: updatedTracking,
          adminNotes: note ? `${ord.adminNotes || ''} | ${note}` : ord.adminNotes
        };
      }
      return ord;
    }));
  };

  const reorderItems = (order: Order) => {
    order.items.forEach(item => {
      addToCart(item.product, item.quantity, item.isWholesaleRate);
    });
    setActiveView('cart');
  };

  // 8. B2B Inquiries
  const [wholesaleInquiries, setWholesaleInquiries] = useState<WholesaleInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_INQUIRIES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const submitWholesaleInquiry = (data: Omit<WholesaleInquiry, 'id' | 'date' | 'status'>) => {
    const newInquiry: WholesaleInquiry = {
      ...data,
      id: `inq-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'new'
    };
    setWholesaleInquiries(prev => [newInquiry, ...prev]);
  };

  const updateInquiryStatus = (id: string, status: WholesaleInquiry['status']) => {
    setWholesaleInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));
  };

  // 9. Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      const updated = exists ? prev.filter(id => id !== productId) : [...prev, productId];
      try {
        localStorage.setItem(LOCAL_STORAGE_WISHLIST, JSON.stringify(updated));
      } catch (e) { console.error(e); }
      return updated;
    });
  };

  // 10. Admin Control
  const [isAdminMode, setIsAdminMode] = useState(false);

  const addProduct = (newProdData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...newProdData,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [newProd, ...prev]);
  };

  const updateProduct = (updatedProd: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProd.id ? updatedProd : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const addCoupon = (newCoupon: Coupon) => {
    setCoupons(prev => [newCoupon, ...prev]);
  };

  // Filter Computation
  const filteredProducts = products.filter(product => {
    // Category match
    if (filterState.categoryId && filterState.categoryId !== 'all') {
      if (product.categoryId !== filterState.categoryId) return false;
    }
    // Subcategory match
    if (filterState.subcategory && filterState.subcategory !== 'all') {
      if (product.subcategory !== filterState.subcategory) return false;
    }
    // Brand match
    if (filterState.brand && filterState.brand !== 'all') {
      if (product.brand !== filterState.brand) return false;
    }
    // Search query match (Arabic & English name, brand, SKU, description)
    if (filterState.searchQuery && filterState.searchQuery.trim() !== '') {
      const q = filterState.searchQuery.toLowerCase().trim();
      const matchName = product.name.toLowerCase().includes(q) || product.arName.toLowerCase().includes(q);
      const matchBrand = product.brand.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchSku = product.sku.toLowerCase().includes(q);
      const matchTag = product.tags?.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchBrand && !matchDesc && !matchSku && !matchTag) return false;
    }
    // Stock filter
    if (filterState.inStockOnly && product.stock <= 0) return false;
    // Wholesale filter
    if (filterState.wholesaleOnly && !product.isWholesaleOnly && product.wholesalePrice >= product.price) return false;
    // Price range
    if (product.price < filterState.priceRange[0] || product.price > filterState.priceRange[1]) return false;

    return true;
  }).sort((a, b) => {
    if (filterState.sortBy === 'price_low') return a.price - b.price;
    if (filterState.sortBy === 'price_high') return b.price - a.price;
    if (filterState.sortBy === 'best_seller') return (b.reviewsCount || 0) - (a.reviewsCount || 0);
    if (filterState.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    // Featured default
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        brands,
        governorates,
        coupons,
        filterState,
        setFilterState,
        resetFilters,
        filteredProducts,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartTotalItems,
        cartDrawerOpen,
        setCartDrawerOpen,
        selectedGovernorate,
        setSelectedGovernorate,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        discountAmount,
        finalOrderTotal,
        activeView,
        setActiveView,
        selectedProduct,
        setSelectedProduct,
        openProductDetails,
        orders,
        activeOrder,
        setActiveOrder,
        createOrder,
        updateOrderStatus,
        reorderItems,
        wholesaleInquiries,
        submitWholesaleInquiry,
        updateInquiryStatus,
        wishlist,
        toggleWishlist,
        isAdminMode,
        setIsAdminMode,
        addProduct,
        updateProduct,
        deleteProduct,
        addCoupon
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
