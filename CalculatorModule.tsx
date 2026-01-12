
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calculator, DollarSign, TrendingUp, TrendingDown, Info, 
  Plus, Minus, Save, Trash2, Star, Copy, Share2, 
  RotateCcw, ShieldCheck, Zap, AlertTriangle, CheckCircle2,
  Package, Truck, PieChart, FileText, ArrowRight, ArrowLeft,
  ChevronDown, Search, Filter, History, Download, MapPin,
  Lock, Unlock, Target, Activity, Tag
} from 'lucide-react';
import { CalcProduct, Language, StoreSettings } from './types';
import { formatPrice } from './App';

interface CalculatorModuleProps {
  lang: Language;
  settings: StoreSettings;
}

const inputClasses = "w-full bg-[#FFFFFF] !text-[#000000] border-2 border-gray-200 p-5 rounded-2xl font-bold outline-none transition-all focus:border-black shadow-sm placeholder:text-gray-300 text-lg";

const calcTranslations = {
  ar: {
    title: 'BDN Profit – حاسبة ربح التاجر',
    subtitle: 'حلل أرباحك وافهم جدوى منتجاتك بدقة واحترافية',
    newCalc: 'حساب جديد',
    savedCalcs: 'الحسابات المحفوظة',
    purchasePrice: 'سعر شراء المنتج',
    shippingCost: 'تكلفة التوصيل',
    adCost: 'تكلفة الإعلان للطلبية',
    commission: 'عمولة المنصة',
    sellingPrice: 'سعر البيع للزبون',
    calculate: 'احسب الربح الآن',
    results: 'نتائج التحليل',
    totalCost: 'التكلفة الإجمالية',
    netProfit: 'صافي الربح',
    profitMargin: 'نسبة الربح',
    breakEven: 'نقطة التعادل',
    evaluation: 'التقييم النهائي',
    advice: 'نصيحة التاجر الذكي',
    codSettings: 'إعدادات الدفع عند الاستلام (COD)',
    deliveryRate: 'نسبة التوصيل الحقيقية (%)',
    actualProfit: 'الربح الحقيقي بعد المرتجعات',
    saveResult: 'حفظ النتائج',
    share: 'مشاركة النتائج',
    reset: 'إعادة ضبط',
    notes: 'ملاحظات إضافية',
    fixed: 'مبلغ ثابت',
    percentage: 'نسبة مئوية',
    loser: 'منتج خاسر ❌',
    lowProfit: 'ربح ضعيف ⚠️',
    profitable: 'منتج مربح ✅',
    evalLoser: 'هذا المنتج يستنزف ميزانيتك. التكاليف أعلى من سعر البيع!',
    evalLow: 'الربح ضئيل جداً. الهامش أقل من 20%، يفضل مراجعة التكاليف.',
    evalGood: 'منتج رائع! الربح ممتاز وجاهز للإطلاق والتوسيع.',
    adviceAds: 'حاول تقليل تكلفة الإعلان لزيادة هامش الربح.',
    advicePrice: 'فكر في رفع السعر قليلاً لتعويض تكاليف الشحن.',
    adviceCod: 'نسبة التوصيل هي مفتاح النجاح في نظام COD.',
    searchPlaceholder: 'ابحث عن منتج محفوظ...',
    globalComm: 'العملة العامة للمتجر',
    copySuccess: 'تم نسخ النتائج!'
  },
  en: {
    title: 'Profit Calculator',
    subtitle: 'Analyze your product viability professionally',
    newCalc: 'New Calc',
    savedCalcs: 'History',
    purchasePrice: 'Purchase Price',
    shippingCost: 'Shipping Cost',
    adCost: 'Ads Cost',
    commission: 'Commission',
    sellingPrice: 'Selling Price',
    calculate: 'Calculate Now',
    results: 'Analysis Results',
    totalCost: 'Total Cost',
    netProfit: 'Net Profit',
    profitMargin: 'Profit Margin',
    breakEven: 'Break-even Point',
    evaluation: 'Evaluation',
    advice: 'Merchant Advice',
    codSettings: 'COD Mode',
    deliveryRate: 'Delivery Rate (%)',
    actualProfit: 'Actual Profit',
    saveResult: 'Save',
    share: 'Share',
    reset: 'Reset',
    notes: 'Notes',
    fixed: 'Fixed',
    percentage: '%',
    loser: 'Loser ❌',
    lowProfit: 'Low Margin ⚠️',
    profitable: 'Profitable ✅',
    evalLoser: 'Product is losing money. Costs exceed price!',
    evalLow: 'Thin margins. Review your expenses.',
    evalGood: 'Excellent! Ready to scale.',
    adviceAds: 'Optimize ads to improve margin.',
    advicePrice: 'Consider raising the price.',
    adviceCod: 'Delivery rate is crucial for COD.',
    searchPlaceholder: 'Search history...',
    globalComm: 'Store Default Currency',
    copySuccess: 'Copied!'
  }
};

const CalculatorModule: React.FC<CalculatorModuleProps> = ({ lang, settings }) => {
  const t = (calcTranslations as any)[lang] || calcTranslations.ar;
  const isAr = lang === 'ar';
  const defaultCur = settings.globalCurrency || (lang === 'ar' ? 'دج' : 'DA');

  const [activeTab, setActiveTab] = useState<'calc' | 'history'>('calc');
  const [showResults, setShowResults] = useState(false);
  const [lockedFields, setLockedFields] = useState<Set<string>>(new Set());
  
  const [current, setCurrent] = useState<CalcProduct>({
    id: '',
    name: '',
    purchasePrice: 0,
    shippingCost: 0,
    adCost: 0,
    commissionType: 'percentage',
    commissionValue: 0,
    sellingPrice: 0,
    isCOD: true,
    deliveryRate: 85,
    notes: '',
    isFavorite: false,
    timestamp: Date.now()
  });

  const [savedItems, setSavedItems] = useState<CalcProduct[]>(() => {
    try {
      const saved = localStorage.getItem('bdn_profit_data');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const toggleLock = (field: string) => {
    const newLocked = new Set(lockedFields);
    if (newLocked.has(field)) newLocked.delete(field);
    else newLocked.add(field);
    setLockedFields(newLocked);
  };

  const handleIncrement = (field: keyof CalcProduct, amount: number) => {
    if (lockedFields.has(field as string)) return;
    const val = (current[field] as number) || 0;
    setCurrent({ ...current, [field]: Math.max(0, val + amount) });
  };

  const stats = useMemo(() => {
    const commission = current.commissionType === 'percentage' 
      ? (current.sellingPrice * (current.commissionValue / 100))
      : current.commissionValue;

    const totalCost = current.purchasePrice + current.shippingCost + current.adCost + commission;
    const netProfit = current.sellingPrice - totalCost;
    const profitMargin = current.sellingPrice > 0 ? (netProfit / current.sellingPrice) * 100 : 0;
    const breakEven = totalCost;
    
    const dRate = current.deliveryRate / 100;
    const actualProfit = (current.sellingPrice * dRate) - (current.purchasePrice * dRate) - current.adCost - (current.shippingCost * (1 + (1 - dRate)));

    let evaluation = t.profitable;
    let evalColor = 'text-green-600';
    let evalBg = 'bg-green-50';
    let evalDesc = t.evalGood;

    if (netProfit < 0) {
      evaluation = t.loser;
      evalColor = 'text-red-600';
      evalBg = 'bg-red-50';
      evalDesc = t.evalLoser;
    } else if (profitMargin < 20) {
      evaluation = t.lowProfit;
      evalColor = 'text-amber-600';
      evalBg = 'bg-amber-50';
      evalDesc = t.evalLow;
    }

    return { 
      commission, totalCost, netProfit, profitMargin, 
      actualProfit, evaluation, evalColor, evalBg, evalDesc, breakEven
    };
  }, [current, t]);

  const InputWrapper = ({ label, field, icon: Icon, children }: any) => (
    <div className="space-y-3">
      <div className="flex justify-between items-center px-2">
        <label className="text-sm font-black text-gray-900 flex items-center gap-2">
          <Icon className="w-4 h-4 text-gray-400" />
          {label}
        </label>
        <button onClick={() => toggleLock(field)} className="text-gray-300 hover:text-black transition-colors">
          {lockedFields.has(field) ? <Lock className="w-4 h-4 text-amber-500" /> : <Unlock className="w-4 h-4" />}
        </button>
      </div>
      <div className="relative group">
        <input 
          type="number" 
          disabled={lockedFields.has(field)}
          className={`${inputClasses} ${lockedFields.has(field) ? 'bg-gray-50 opacity-70 cursor-not-allowed' : ''}`} 
          value={current[field as keyof CalcProduct] === 0 ? '' : current[field as keyof CalcProduct] as number}
          onChange={e => setCurrent({...current, [field]: Math.max(0, parseFloat(e.target.value) || 0)})}
          placeholder="0.00"
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex gap-1">
          <span className="text-xs font-black text-gray-300 uppercase">
             {defaultCur}
          </span>
        </div>
      </div>
      {!lockedFields.has(field) && (
        <div className="flex gap-2">
          {[100, 500, 1000].map(amount => (
            <button 
              key={amount}
              onClick={() => handleIncrement(field, amount)}
              className="flex-1 py-2 bg-white border border-gray-100 rounded-xl text-[10px] font-black text-gray-400 hover:border-black hover:text-black transition-all shadow-sm"
            >
              +{amount}
            </button>
          ))}
          <button onClick={() => handleIncrement(field, -100)} className="px-3 py-2 bg-white border border-gray-100 rounded-xl text-red-400 hover:border-red-500 transition-all shadow-sm">
            <Minus className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10 p-2 md:p-6 animate-in fade-in duration-700">
      {/* Tab Switcher */}
      <div className="flex bg-white p-2 rounded-[2.5rem] shadow-xl border-4 border-white w-fit mx-auto lg:mx-0">
        <button 
          onClick={() => setActiveTab('calc')}
          className={`px-10 py-4 rounded-[2rem] font-black text-lg transition-all flex items-center gap-3 ${activeTab === 'calc' ? 'bg-black text-white shadow-2xl scale-105' : 'text-gray-400 hover:text-black'}`}
        >
          <Calculator className="w-6 h-6" /> {t.newCalc}
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`px-10 py-4 rounded-[2rem] font-black text-lg transition-all flex items-center gap-3 ${activeTab === 'history' ? 'bg-black text-white shadow-2xl scale-105' : 'text-gray-400 hover:text-black'}`}
        >
          <History className="w-6 h-6" /> {t.savedCalcs}
        </button>
      </div>

      {activeTab === 'calc' ? (
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Main Calculator Body */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[4rem] border-4 border-gray-50 shadow-3xl space-y-10">
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-sm font-black text-gray-900 px-2 flex items-center gap-2">
                  <Package className="w-4 h-4 text-blue-500" /> اسم المنتج (اختياري)
                </label>
                <input 
                  className={inputClasses} 
                  placeholder="مثلاً: ساعة ذكية الترا..."
                  value={current.name}
                  onChange={e => setCurrent({...current, name: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <InputWrapper label={t.purchasePrice} field="purchasePrice" icon={DollarSign} />
                <InputWrapper label={t.shippingCost} field="shippingCost" icon={Truck} />
                <InputWrapper label={t.adCost} field="adCost" icon={Activity} />
                <InputWrapper label={t.sellingPrice} field="sellingPrice" icon={Tag} />
              </div>

              <div className="bg-gray-50 p-8 rounded-[3rem] space-y-6 border-2 border-white shadow-inner">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg flex items-center gap-2"><PieChart className="w-5 h-5 text-purple-500"/> {t.commission}</h4>
                  <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
                    <button onClick={() => setCurrent({...current, commissionType: 'fixed'})} className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${current.commissionType === 'fixed' ? 'bg-black text-white shadow-lg' : 'text-gray-400'}`}>{t.fixed}</button>
                    <button onClick={() => setCurrent({...current, commissionType: 'percentage'})} className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${current.commissionType === 'percentage' ? 'bg-black text-white shadow-lg' : 'text-gray-400'}`}>{t.percentage}</button>
                  </div>
                </div>
                <input 
                  type="number" 
                  className={inputClasses} 
                  value={current.commissionValue || ''}
                  onChange={e => setCurrent({...current, commissionValue: parseFloat(e.target.value) || 0})}
                  placeholder="القيمة..."
                />
              </div>

              <div className="bg-black text-white p-8 rounded-[3rem] space-y-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                <div className="flex items-center justify-between relative z-10">
                  <h4 className="font-black text-lg flex items-center gap-2"><Zap className="w-5 h-5 text-amber-400"/> {t.codSettings}</h4>
                  <button 
                    onClick={() => setCurrent({...current, isCOD: !current.isCOD})}
                    className={`w-14 h-7 rounded-full transition-all relative ${current.isCOD ? 'bg-green-500' : 'bg-gray-700'}`}
                  >
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${current.isCOD ? (isAr ? 'right-8' : 'left-8') : (isAr ? 'right-1' : 'left-1')}`} />
                  </button>
                </div>
                {current.isCOD && (
                  <div className="space-y-4 animate-in slide-in-from-top-2 relative z-10">
                    <div className="flex justify-between items-center text-xs font-black text-white/40 uppercase">
                      <span>{t.deliveryRate}</span>
                      <span className="text-white text-xl">{current.deliveryRate}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-green-500" 
                      value={current.deliveryRate}
                      onChange={e => setCurrent({...current, deliveryRate: parseInt(e.target.value)})}
                    />
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={() => { setShowResults(true); window.scrollTo({ top: document.getElementById('results-section')?.offsetTop || 0, behavior: 'smooth' }); }}
              className="w-full bg-[#6BB42F] text-white py-8 rounded-[2.5rem] font-black text-2xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4"
            >
              <Calculator className="w-8 h-8" /> {t.calculate}
            </button>
          </div>

          {/* Results Side Panel */}
          <div id="results-section" className={`lg:col-span-5 space-y-8 lg:sticky lg:top-10 transition-all duration-500 ${showResults ? 'opacity-100 translate-y-0' : 'opacity-50 blur-sm pointer-events-none'}`}>
            <div className="bg-white p-10 rounded-[4rem] border-4 border-gray-50 shadow-3xl space-y-8">
              <div className="text-center space-y-4">
                <h3 className="text-lg font-black text-gray-400 uppercase tracking-widest">{t.results}</h3>
                <div className={`inline-block px-10 py-5 rounded-full font-black text-xl shadow-xl animate-pulse ${stats.evalBg} ${stats.evalColor} border-2 border-white`}>
                  {stats.evaluation}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-[2.5rem] text-center border-2 border-white shadow-sm hover:shadow-md transition-all">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-1">{t.totalCost}</p>
                  <p className="text-2xl font-black text-black">{formatPrice(stats.totalCost, '', settings, lang)}</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-[2.5rem] text-center border-2 border-white shadow-sm hover:shadow-md transition-all">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-1">{t.profitMargin}</p>
                  <p className={`text-2xl font-black ${stats.evalColor}`}>{stats.profitMargin.toFixed(1)}%</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-[2.5rem] text-center border-2 border-white shadow-sm hover:shadow-md transition-all col-span-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-1 flex items-center justify-center gap-2">
                    <Target className="w-3 h-3" /> {t.breakEven}
                  </p>
                  <p className="text-2xl font-black text-black">{formatPrice(stats.breakEven, '', settings, lang)} <span className="text-[10px] opacity-40">للوصول لصفر خسارة</span></p>
                </div>
              </div>

              <div className="bg-black text-white p-10 rounded-[3.5rem] text-center shadow-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-xs font-black text-white/40 uppercase tracking-widest mb-4">{t.netProfit} (لكل طلبية)</p>
                <p className="text-6xl font-black text-green-400 tabular-nums">
                  {formatPrice(stats.netProfit, '', settings, lang)}
                </p>
              </div>

              {current.isCOD && (
                <div className="bg-amber-50 p-10 rounded-[3.5rem] border-2 border-amber-100 space-y-4 shadow-lg">
                  <p className="text-xs font-black text-amber-900/40 uppercase tracking-widest text-center">{t.actualProfit} (المرتجعات)</p>
                  <p className="text-4xl font-black text-amber-900 text-center tabular-nums">{formatPrice(stats.actualProfit, '', settings, lang)}</p>
                  <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-amber-700 bg-white/50 py-2 rounded-full">
                    <ShieldCheck className="w-4 h-4" /> يشمل خسائر الشحن المرتجع
                  </div>
                </div>
              )}

              <div className={`${stats.evalBg} p-8 rounded-[3rem] space-y-4 border-4 border-white shadow-xl`}>
                <h4 className={`font-black flex items-center gap-2 text-lg ${stats.evalColor}`}><Zap className="w-5 h-5"/> {t.advice}</h4>
                <p className="text-md font-bold leading-relaxed text-black/80">{stats.evalDesc}</p>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center gap-3 text-sm font-bold text-black/60"><CheckCircle2 className="w-4 h-4 text-green-500"/> {t.adviceAds}</div>
                  <div className="flex items-center gap-3 text-sm font-bold text-black/60"><CheckCircle2 className="w-4 h-4 text-green-500"/> {t.advicePrice}</div>
                  <div className="flex items-center gap-3 text-sm font-bold text-black/60"><CheckCircle2 className="w-4 h-4 text-green-500"/> {t.adviceCod}</div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    const newItem = { ...current, id: Math.random().toString(36).substr(2, 9), timestamp: Date.now() };
                    setSavedItems([newItem, ...savedItems]);
                    localStorage.setItem('bdn_profit_data', JSON.stringify([newItem, ...savedItems]));
                    alert(t.copySuccess);
                  }}
                  className="flex-1 py-6 bg-black text-white rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all"
                >
                  <Save className="w-5 h-5" /> {t.saveResult}
                </button>
                <button 
                  onClick={() => {
                    setCurrent({
                      id: '', name: '', purchasePrice: 0, shippingCost: 0, adCost: 0, 
                      commissionType: 'percentage', commissionValue: 0, sellingPrice: 0, 
                      isCOD: true, deliveryRate: 80, notes: '', isFavorite: false, timestamp: Date.now()
                    });
                    setShowResults(false);
                    setLockedFields(new Set());
                  }}
                  className="p-6 bg-gray-100 text-gray-400 rounded-2xl hover:bg-gray-200 transition-all shadow-md"
                >
                  <RotateCcw className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* History Section */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-10">
          {savedItems.length === 0 ? (
            <div className="col-span-full py-40 text-center bg-white rounded-[4rem] border-4 border-dashed border-gray-100 space-y-6">
              <Package className="w-24 h-24 text-gray-100 mx-auto" />
              <p className="text-2xl font-black text-gray-300">لا يوجد سجل حسابات حالياً</p>
            </div>
          ) : savedItems.map(item => (
            <div key={item.id} className="bg-white p-10 rounded-[3.5rem] shadow-2xl border-2 border-transparent hover:border-black/5 transition-all group relative overflow-hidden">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-2xl font-black text-gray-900 group-hover:text-black transition-colors truncate max-w-[200px]">{item.name || 'منتج بدون اسم'}</h4>
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{new Date(item.timestamp).toLocaleDateString(lang)}</p>
                  </div>
                  <button onClick={() => setSavedItems(savedItems.filter(i => i.id !== item.id))} className="p-3 text-red-100 group-hover:text-red-500 transition-all"><Trash2 className="w-5 h-5"/></button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-2xl text-center">
                    <p className="text-[9px] font-black text-gray-400 uppercase">التكلفة</p>
                    <p className="font-black text-sm">{formatPrice(item.purchasePrice + item.shippingCost + item.adCost, '', settings, lang)}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl text-center">
                    <p className="text-[9px] font-black text-gray-400 uppercase">البيع</p>
                    <p className="font-black text-sm">{formatPrice(item.sellingPrice, '', settings, lang)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => { setCurrent(item); setActiveTab('calc'); setShowResults(true); }}
                  className="w-full py-4 rounded-2xl bg-black text-white font-black text-sm shadow-xl active:scale-95 transition-all"
                >
                  استعادة الحساب
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CalculatorModule;
