import React, { useState } from 'react';
import { Calculator, Building2, CheckCircle2, ArrowLeft, X, Sparkles, DollarSign } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface WholesaleCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WholesaleCalculatorModal: React.FC<WholesaleCalculatorModalProps> = ({ isOpen, onClose }) => {
  const { setActiveView } = useStore();

  const [businessType, setBusinessType] = useState<'restaurant' | 'cafe' | 'supermarket' | 'office'>('restaurant');
  const [estimatedMonthlySpend, setEstimatedMonthlySpend] = useState<number>(10000);

  if (!isOpen) return null;

  // Calculate estimated savings (approx 15-22% wholesale discount from market retail)
  const savingsRate = businessType === 'restaurant' ? 0.20 : businessType === 'cafe' ? 0.18 : businessType === 'supermarket' ? 0.22 : 0.15;
  const monthlySavings = Math.round(estimatedMonthlySpend * savingsRate);
  const yearlySavings = monthlySavings * 12;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 text-right animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-5 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base text-white">حاسبة توفير الجملة للمؤسسات</h3>
              <p className="text-xs text-slate-300">احسب مقدار الوفر الشهري والسنوي لمطعمك أو شركتك</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Business Type Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">نوع النشاط التجاري:</label>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              {[
                { id: 'restaurant', label: 'مطعم / كافيه', icon: '🍔' },
                { id: 'cafe', label: 'كوفي شوب / كشك', icon: '☕' },
                { id: 'supermarket', label: 'سوبرماركت / محل', icon: '🛒' },
                { id: 'office', label: 'شركة / مكتب / فندق', icon: '🏢' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setBusinessType(item.id as any)}
                  className={`p-3 rounded-xl border transition-all text-right flex items-center gap-2 ${
                    businessType === item.id
                      ? 'bg-amber-50 border-amber-500 text-slate-950 font-extrabold shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Spend Slider */}
          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>متوسط ميزانية المستلزمات الشهرية:</span>
              <span className="text-amber-600 font-black text-sm">{estimatedMonthlySpend.toLocaleString()} ج.م</span>
            </div>
            <input 
              type="range"
              min="2000"
              max="100000"
              step="1000"
              value={estimatedMonthlySpend}
              onChange={(e) => setEstimatedMonthlySpend(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>2,000 ج.م</span>
              <span>50,000 ج.م</span>
              <span>100,000 ج.م</span>
            </div>
          </div>

          {/* Savings Result Card */}
          <div className="bg-gradient-to-br from-teal-950 via-slate-900 to-teal-950 text-white p-5 rounded-2xl border border-teal-500/40 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-teal-300 font-bold text-xs">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>نتيجة التوفير المتوقعة عند التعامل مع الصفا:</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-slate-900/80 border border-teal-500/30 p-3 rounded-xl">
                <p className="text-[11px] text-slate-300">التوفير الشهري المتوقع</p>
                <p className="text-xl font-black text-amber-400 mt-1">{monthlySavings.toLocaleString()} ج.م</p>
              </div>

              <div className="bg-slate-900/80 border border-teal-500/30 p-3 rounded-xl">
                <p className="text-[11px] text-slate-300">التوفير السنوي المتوقع</p>
                <p className="text-xl font-black text-emerald-400 mt-1">{yearlySavings.toLocaleString()} ج.م</p>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed text-right">
              💡 بالتعامل المباشر مع الصفا ستور، تحصل على خصومات كبار المشترين وفواتير ضريبية معتمدة مع توصيل مباشر لمقر منشأتك.
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold"
          >
            إغلاق
          </button>

          <button
            onClick={() => {
              onClose();
              setActiveView('b2b');
            }}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2"
          >
            <Building2 className="w-4 h-4" />
            <span>طلب عرض سعر تجاري الآن</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
