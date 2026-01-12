
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Image as ImageIcon, Camera, Film, Check, Truck, Zap, MousePointerClick, AlignCenter, Copy as CopyIcon, PlayCircle, Tag, Type, List, FileText, CloudUpload, Layout, Palette, Type as FontIcon, HelpCircle, Globe, Video as VideoIcon, Sparkle, Settings2, MapIcon, CheckCircle2, Sliders, BoxSelect, Search, Percent, DollarSign, ArrowRightLeft, Scissors, Paintbrush, X, Coins } from 'lucide-react';
import { Product, Language, LandingTemplateType, Region, QuantityDiscount, ProductColor, StoreSettings } from './types';
import { formatPrice } from './App';

interface ProductManagerProps {
  products: Product[];
  regions: Region[];
  onUpdate: (newProducts: Product[]) => void;
  lang: Language;
  storeId: string;
  settings?: StoreSettings;
}

const inputBaseClasses = "w-full bg-white border-2 border-gray-100 p-5 rounded-[1.5rem] font-bold outline-none transition-all focus:border-black";

const SafeImage: React.FC<{ 
  src?: string; 
  alt?: string; 
  className?: string; 
  style?: React.CSSProperties;
}> = ({ src, alt, className, style }) => {
  const FALLBACK = 'https://placehold.co/600x600/f3f4f6/9ca3af?text=Image+Unavailable';
  const [imgSrc, setImgSrc] = useState(src || FALLBACK);

  useEffect(() => {
    setImgSrc(src || FALLBACK);
  }, [src]);

  return (
    <img 
      src={imgSrc} 
      alt={alt || "Product Image"} 
      className={className} 
      style={style}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK) setImgSrc(FALLBACK);
      }}
    />
  );
};

const ProductManager: React.FC<ProductManagerProps> = ({ products, regions, onUpdate, lang, settings }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTab, setEditTab] = useState<'info' | 'media' | 'variants' | 'design' | 'delivery' | 'discounts'>('info');
  const [transLang, setTransLang] = useState<Language>(lang);

  const updateProduct = (id: string, updates: Partial<Product>) => {
    onUpdate(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const addMedia = async (id: string, type: 'image' | 'video', file: File) => {
    if (!file) return;
    const MAX_IMG_SIZE = 0.8 * 1024 * 1024;
    const MAX_VID_SIZE = 15 * 1024 * 1024;

    if (type === 'image') {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        alert(lang === 'ar' ? 'صيغة الصورة غير مدعومة' : 'Unsupported image format'); return;
      }
      if (file.size > MAX_IMG_SIZE) {
        alert(lang === 'ar' ? 'حجم الصورة كبير جداً (الأقصى 800 كيلوبايت لضمان استقرار المتجر)' : 'Image too large (Max 800KB for stability)'); return;
      }
    } else {
      if (file.size > MAX_VID_SIZE) { alert(lang === 'ar' ? 'حجم الفيديو كبير جداً' : 'Video file too large'); return; }
    }

    try {
      const base64 = await fileToBase64(file);
      const p = products.find(p => p.id === id);
      if (!p) return;
      if (type === 'image') updateProduct(id, { images: [...(p.images || []), base64] });
      else updateProduct(id, { videoUrls: [...(p.videoUrls || []), base64] });
    } catch (err) { alert(lang === 'ar' ? 'فشل معالجة الملف' : 'File processing failed'); }
  };

  const removeMedia = (id: string, type: 'image' | 'video', index: number) => {
    const p = products.find(p => p.id === id);
    if (!p) return;
    if (type === 'image') { const updated = [...(p.images || [])]; updated.splice(index, 1); updateProduct(id, { images: updated }); }
    else { const updated = [...(p.videoUrls || [])]; updated.splice(index, 1); updateProduct(id, { videoUrls: updated }); }
  };

  const toggleFreeWilaya = (pId: string, wId: string) => {
    const p = products.find(prod => prod.id === pId);
    if (!p) return;
    const current = p.freeDeliveryWilayas || [];
    const updated = current.includes(wId) ? current.filter(id => id !== wId) : [...current, wId];
    updateProduct(pId, { freeDeliveryWilayas: updated });
  };

  const addDiscountTier = (id: string) => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const current = p.quantityDiscounts || [];
    const nextFrom = current.length > 0 ? (current[current.length - 1].to || current[current.length - 1].from) + 1 : 2;
    const newTier: QuantityDiscount = {
      id: Math.random().toString(36).substr(2, 9),
      from: nextFrom,
      to: nextFrom + 1,
      type: 'percentage',
      value: 10
    };
    updateProduct(id, { quantityDiscounts: [...current, newTier] });
  };

  const removeDiscountTier = (id: string, tierId: string) => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    updateProduct(id, { quantityDiscounts: p.quantityDiscounts?.filter(t => t.id !== tierId) });
  };

  const addSizeOption = (id: string, size: string) => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const current = p.sizes?.options || [];
    if (current.includes(size)) return;
    updateProduct(id, { sizes: { enabled: true, options: [...current, size] } });
  };

  const addColorOption = (id: string) => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const newColor: ProductColor = {
      id: Math.random().toString(36).substr(2, 9),
      name: { ar: 'لون جديد', en: 'New Color', fr: 'Nouvelle Couleur' },
      hex: '#000000'
    };
    const current = p.colors?.options || [];
    updateProduct(id, { colors: { enabled: true, options: [...current, newColor] } });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-white p-8 rounded-[3rem] shadow-xl border-4 border-white">
        <h2 className="text-3xl font-black">إدارة المخزون</h2>
        <button onClick={() => {
          const p: Product = { 
            id: Date.now().toString(), name: { ar: 'منتج جديد', en: 'New Product', fr: 'Nouveau Produit' }, price: 0, description: { ar: '', en: '', fr: '' }, images: [], videoUrls: [], features: { ar: [], en: [], fr: [] }, badges: [], category: 'عام', stock: 10, manageStock: true, freeDelivery: false, freeDeliveryWilayas: [], allowHomeDelivery: true, allowOfficeDelivery: true, landingPageTemplate: 'classic', templateConfig: { faq: [] }, orderButtonConfig: { text: { ar: 'اطلب الآن', en: 'Order Now', fr: 'Commander' }, animation: 'pulse', isSticky: true }, quantityDiscounts: [], isQuantityDiscountEnabled: false,
            sizes: { enabled: false, options: [] },
            colors: { enabled: false, options: [] }
          };
          onUpdate([p, ...products]); setEditingId(p.id);
        }} className="bg-black text-white px-10 py-5 rounded-2xl font-black shadow-xl active:scale-95 transition-all">إضافة منتج</button>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-[3.5rem] shadow-2xl border-4 border-white overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-0">
              <div className="lg:w-80 aspect-square bg-gray-50 overflow-hidden relative">
                {p.images && p.images[0] ? <SafeImage src={p.images[0]} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-200"><ImageIcon className="w-16 h-16" /></div>}
              </div>
              
              <div className="flex-1 p-6 lg:p-10 space-y-10">
                {editingId === p.id ? (
                  <div className="space-y-10 animate-in slide-in-from-top-4">
                    <div className="flex flex-wrap gap-4 p-2 bg-gray-100 rounded-[2rem]">
                       {[
                         { id: 'info', label: 'المعلومات', icon: FileText }, 
                         { id: 'media', label: 'الميديا', icon: ImageIcon }, 
                         { id: 'variants', label: 'القياسات والألوان', icon: Scissors },
                         { id: 'design', label: 'التصميم', icon: Layout }, 
                         { id: 'delivery', label: 'التوصيل', icon: Truck }, 
                         { id: 'discounts', label: 'تخفيضات الكمية', icon: Tag }
                       ].map(t => (
                         <button key={t.id} onClick={() => setEditTab(t.id as any)} className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.5rem] font-black transition-all ${editTab === t.id ? 'bg-white text-black shadow-lg' : 'text-gray-400'}`}>
                           <t.icon className="w-5 h-5" /> {t.label}
                         </button>
                       ))}
                    </div>

                    {editTab === 'info' && (
                      <div className="space-y-8 animate-in fade-in">
                        <div className="flex gap-2 p-1 bg-gray-50 rounded-2xl w-fit">
                           {['ar', 'en', 'fr'].map(l => (
                             <button key={l} onClick={() => setTransLang(l as Language)} className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${transLang === l ? 'bg-black text-white' : 'text-gray-400'}`}>{l.toUpperCase()}</button>
                           ))}
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                             <label className="text-xs font-black text-gray-400">الاسم ({transLang})</label>
                             <input className={inputBaseClasses} value={p.name[transLang]} onChange={e => updateProduct(p.id, { name: { ...p.name, [transLang]: e.target.value } })} />
                           </div>
                           
                           {/* حقل العملة الجديد */}
                           <div className="space-y-2">
                             <label className="text-xs font-black text-gray-400 flex items-center gap-2">
                               <Coins className="w-3 h-3" /> عملة المنتج (اختياري)
                             </label>
                             <input 
                               placeholder="مثلاً: SAR, DZD, $, ريال..."
                               className={`${inputBaseClasses} uppercase`} 
                               value={p.currency || ''} 
                               onChange={e => updateProduct(p.id, { currency: e.target.value })} 
                             />
                           </div>

                           <div className="grid grid-cols-2 gap-4 md:col-span-2">
                             <div className="space-y-2">
                               <label className="text-xs font-black text-gray-400">السعر الحالي</label>
                               <input type="number" className={inputBaseClasses} value={p.price} onChange={e => updateProduct(p.id, { price: parseInt(e.target.value) })} />
                             </div>
                             <div className="space-y-2">
                               <label className="text-xs font-black text-gray-400">السعر القديم</label>
                               <input type="number" className={inputBaseClasses} value={p.oldPrice || ''} onChange={e => updateProduct(p.id, { oldPrice: parseInt(e.target.value) || undefined })} />
                             </div>
                           </div>
                        </div>
                        
                        <div className="space-y-4">
                           <label className="font-black flex items-center gap-2"><List className="w-5 h-5" /> مميزات المنتج ({transLang})</label>
                           <div className="space-y-3">
                              {(p.features[transLang] || []).map((f, i) => (
                                <div key={i} className="flex gap-3">
                                   <input className={inputBaseClasses} value={f} onChange={e => { const updated = [...p.features[transLang]]; updated[i] = e.target.value; updateProduct(p.id, { features: { ...p.features, [transLang]: updated } }); }} />
                                   <button onClick={() => { const updated = [...p.features[transLang]]; updated.splice(i, 1); updateProduct(p.id, { features: { ...p.features, [transLang]: updated } }); }} className="p-4 bg-red-50 text-red-500 rounded-2xl"><Trash2 /></button>
                                </div>
                              ))}
                              <button onClick={() => { const updated = [...(p.features[transLang] || []), '']; updateProduct(p.id, { features: { ...p.features, [transLang]: updated } }); }} className="flex items-center gap-2 font-black text-sm text-gray-400 hover:text-black transition-all">
                                 <Plus className="w-4 h-4" /> إضافة ميزة جديدة
                              </button>
                           </div>
                        </div>
                        <div className="space-y-4">
                           <label className="font-black flex items-center gap-2"><Sparkle className="w-5 h-5"/> العروض والملصقات</label>
                           <div className="flex flex-wrap gap-4">
                              {[{ id: 'discount', label: 'تخفيض' }, { id: 'limited_discount', label: 'تخفيض محدود' }, { id: 'limited_quantity', label: 'كمية محدودة' }, { id: 'free_delivery', label: 'توصيل مجاني' }].map(b => (
                                <button key={b.id} onClick={() => { const current = p.badges || []; const updated = current.includes(b.id as any) ? current.filter(x => x !== b.id) : [...current, b.id as any]; updateProduct(p.id, { badges: updated }); }} className={`px-6 py-3 rounded-xl border-4 font-black transition-all ${p.badges?.includes(b.id as any) ? 'border-black bg-black text-white' : 'bg-gray-50 border-transparent text-gray-300'}`}>
                                  {b.label}
                                </button>
                              ))}
                           </div>
                        </div>
                        <div className="space-y-2">
                          <label className="font-black flex items-center gap-2"><Globe className="w-5 h-5"/> الوصف ({transLang})</label>
                          <textarea className={`${inputBaseClasses} min-h-[150px]`} value={p.description[transLang]} onChange={e => updateProduct(p.id, { description: { ...p.description, [transLang]: e.target.value } })} />
                        </div>
                      </div>
                    )}
                    
                    {editTab === 'media' && (
                      <div className="space-y-8 animate-in fade-in">
                        <div className="space-y-4">
                           <h4 className="font-black flex items-center gap-2 text-lg"><ImageIcon className="w-6 h-6" /> صور المنتج</h4>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              {(p.images || []).map((img, i) => (
                                <div key={i} className="aspect-square bg-gray-50 rounded-2xl relative group overflow-hidden border">
                                   <SafeImage src={img} className="w-full h-full object-cover" />
                                   <button onClick={() => removeMedia(p.id, 'image', i)} className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"><Trash2 className="w-4 h-4" /></button>
                                </div>
                              ))}
                              <label className="aspect-square bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-2 border-4 border-dashed border-gray-100 cursor-pointer hover:bg-gray-100 transition-all">
                                 <Plus className="w-8 h-8 text-gray-300" />
                                 <span className="text-[10px] font-black text-gray-300">إضافة صورة</span>
                                 <input type="file" className="hidden" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => { if (e.target.files) Array.from(e.target.files).forEach(f => addMedia(p.id, 'image', f as File)); }} />
                              </label>
                           </div>
                        </div>
                        <div className="space-y-4">
                           <h4 className="font-black flex items-center gap-2 text-lg"><VideoIcon className="w-6 h-6" /> فيديوهات المنتج</h4>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {p.videoUrls?.map((v, i) => (
                                <div key={i} className="aspect-video bg-black rounded-2xl relative group overflow-hidden">
                                   <video src={v} className="w-full h-full object-contain" controls />
                                   <button onClick={() => removeMedia(p.id, 'video', i)} className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"><Trash2 className="w-4 h-4" /></button>
                                </div>
                              ))}
                              <label className="aspect-video bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-2 border-4 border-dashed border-gray-100 cursor-pointer hover:bg-gray-100 transition-all">
                                 <Plus className="w-8 h-8 text-gray-300" />
                                 <span className="text-[10px] font-black text-gray-300">إضافة فيديو</span>
                                 <input type="file" className="hidden" accept="video/*" multiple onChange={(e) => { if (e.target.files) Array.from(e.target.files).forEach(f => addMedia(p.id, 'video', f as File)); }} />
                              </label>
                           </div>
                        </div>
                      </div>
                    )}

                    {editTab === 'variants' && (
                      <div className="space-y-12 animate-in fade-in">
                        <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 space-y-8 shadow-sm">
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                 <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600"><Scissors className="w-6 h-6" /></div>
                                 <h4 className="font-black text-xl">تفعيل اختيار القياس</h4>
                              </div>
                              <button 
                                onClick={() => updateProduct(p.id, { sizes: { ...p.sizes, enabled: !p.sizes?.enabled, options: p.sizes?.options || [] } })} 
                                className={`w-16 h-8 rounded-full transition-all relative ${p.sizes?.enabled ? 'bg-green-500' : 'bg-gray-200'}`}
                              >
                                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${p.sizes?.enabled ? (lang === 'ar' ? 'right-9' : 'left-9') : (lang === 'ar' ? 'right-1' : 'left-1')}`} />
                              </button>
                           </div>
                           
                           {p.sizes?.enabled && (
                             <div className="space-y-6 animate-in slide-in-from-top-4">
                                <div className="flex flex-wrap gap-2">
                                  {['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44'].map(s => (
                                    <button 
                                      key={s} 
                                      onClick={() => addSizeOption(p.id, s)}
                                      className={`px-4 py-2 rounded-xl border-2 font-bold text-xs ${p.sizes?.options.includes(s) ? 'bg-black text-white border-black' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
                                    >
                                      {s}
                                    </button>
                                  ))}
                                </div>
                                <div className="space-y-4">
                                   <label className="text-xs font-black text-gray-400">القياسات المضافة</label>
                                   <div className="flex flex-wrap gap-3">
                                      {p.sizes?.options.map((s, idx) => (
                                        <div key={idx} className="bg-gray-100 px-4 py-2 rounded-xl flex items-center gap-3 font-black group">
                                          <span>{s}</span>
                                          <button onClick={() => {
                                            const updated = p.sizes?.options.filter((_, i) => i !== idx) || [];
                                            updateProduct(p.id, { sizes: { ...p.sizes, options: updated } });
                                          }} className="text-red-400 hover:text-red-600 transition-all"><X className="w-4 h-4"/></button>
                                        </div>
                                      ))}
                                      <input 
                                        placeholder="أضف قياس يدوي..."
                                        className="bg-gray-50 border-2 border-dashed border-gray-200 px-4 py-2 rounded-xl font-bold text-xs outline-none focus:border-black"
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter') {
                                            addSizeOption(p.id, (e.target as HTMLInputElement).value);
                                            (e.target as HTMLInputElement).value = '';
                                          }
                                        }}
                                      />
                                   </div>
                                </div>
                             </div>
                           )}
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 space-y-8 shadow-sm">
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                 <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600"><Paintbrush className="w-6 h-6" /></div>
                                 <h4 className="font-black text-xl">تفعيل اختيار اللون</h4>
                              </div>
                              <button 
                                onClick={() => updateProduct(p.id, { colors: { ...p.colors, enabled: !p.colors?.enabled, options: p.colors?.options || [] } })} 
                                className={`w-16 h-8 rounded-full transition-all relative ${p.colors?.enabled ? 'bg-green-500' : 'bg-gray-200'}`}
                              >
                                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${p.colors?.enabled ? (lang === 'ar' ? 'right-9' : 'left-9') : (lang === 'ar' ? 'right-1' : 'left-1')}`} />
                              </button>
                           </div>
                           
                           {p.colors?.enabled && (
                             <div className="space-y-6 animate-in slide-in-from-top-4">
                                <div className="flex justify-between items-center mb-4">
                                   <span className="text-xs font-black text-gray-400">قائمة الألوان</span>
                                   <button onClick={() => addColorOption(p.id)} className="bg-black text-white px-6 py-2 rounded-xl text-xs font-black">+ إضافة لون جديد</button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                   {p.colors?.options.map((color, idx) => (
                                     <div key={color.id} className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 space-y-4 relative group/color">
                                        <button 
                                          onClick={() => {
                                            const updated = p.colors?.options.filter(c => c.id !== color.id) || [];
                                            updateProduct(p.id, { colors: { ...p.colors, options: updated } });
                                          }}
                                          className="absolute top-4 left-4 text-red-300 hover:text-red-500 transition-all"
                                        >
                                          <Trash2 className="w-4 h-4"/>
                                        </button>
                                        <div className="flex gap-4 items-center">
                                           <div className="space-y-1 flex-1">
                                              <label className="text-[10px] font-black text-gray-400">اسم اللون</label>
                                              <input 
                                                className={inputBaseClasses} 
                                                value={color.name[transLang]} 
                                                onChange={e => {
                                                  const updated = [...(p.colors?.options || [])];
                                                  updated[idx] = { ...color, name: { ...color.name, [transLang]: e.target.value } };
                                                  updateProduct(p.id, { colors: { ...p.colors, options: updated } });
                                                }}
                                              />
                                           </div>
                                           <div className="space-y-1">
                                              <label className="text-[10px] font-black text-gray-400">اختر الدرجة</label>
                                              <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-white shadow-md">
                                                <input 
                                                  type="color" 
                                                  className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] cursor-pointer" 
                                                  value={color.hex} 
                                                  onChange={e => {
                                                    const updated = [...(p.colors?.options || [])];
                                                    updated[idx] = { ...color, hex: e.target.value };
                                                    updateProduct(p.id, { colors: { ...p.colors, options: updated } });
                                                  }}
                                                />
                                              </div>
                                           </div>
                                        </div>
                                     </div>
                                   ))}
                                </div>
                             </div>
                           )}
                        </div>
                      </div>
                    )}

                    {editTab === 'design' && (
                      <div className="space-y-12 animate-in fade-in">
                         <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 space-y-8 shadow-sm">
                            <h4 className="font-black flex items-center gap-2 text-xl"><FontIcon className="w-6 h-6"/> تخصيص الخطوط والأحجام</h4>
                            <div className="grid md:grid-cols-2 gap-8">
                               <div className="space-y-4">
                                  <label className="text-sm font-black text-gray-400">حجم عنوان المنتج</label>
                                  <input type="range" min="20" max="100" value={p.templateConfig?.titleSize || 40} onChange={e => updateProduct(p.id, { templateConfig: { ...p.templateConfig, titleSize: parseInt(e.target.value) } })} className="w-full accent-black" />
                               </div>
                               <div className="space-y-4">
                                  <label className="text-sm font-black text-gray-400">لون العنوان</label>
                                  <input type="color" className="w-full h-12 rounded-xl" value={p.templateConfig?.headingColor || '#000000'} onChange={e => updateProduct(p.id, { templateConfig: { ...p.templateConfig, headingColor: e.target.value } })} />
                               </div>
                               <div className="space-y-4">
                                  <label className="text-sm font-black text-gray-400">حجم الوصف</label>
                                  <input type="range" min="14" max="32" value={p.templateConfig?.descSize || 18} onChange={e => updateProduct(p.id, { templateConfig: { ...p.templateConfig, descSize: parseInt(e.target.value) } })} className="w-full accent-black" />
                               </div>
                               <div className="space-y-4">
                                  <label className="text-sm font-black text-gray-400">لون الوصف</label>
                                  <input type="color" className="w-full h-12 rounded-xl" value={p.templateConfig?.descColor || '#4B5563'} onChange={e => updateProduct(p.id, { templateConfig: { ...p.templateConfig, descColor: e.target.value } })} />
                               </div>
                            </div>
                         </div>

                         <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 space-y-8 shadow-sm">
                            <h4 className="font-black flex items-center gap-2 text-xl"><MousePointerClick className="w-6 h-6"/> إعدادات زر "اطلب الآن"</h4>
                            <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem]">
                               <div className="space-y-1">
                                  <h5 className="font-black">تثبيت الزر في الأسفل (Sticky)</h5>
                                  <p className="text-[10px] text-gray-400 font-bold">يظهر الزر دائماً أثناء التمرير في الجوال</p>
                               </div>
                               <button 
                                 onClick={() => updateProduct(p.id, { orderButtonConfig: { ...p.orderButtonConfig, isSticky: !p.orderButtonConfig?.isSticky } })}
                                 className={`w-14 h-7 rounded-full transition-all relative ${p.orderButtonConfig?.isSticky !== false ? 'bg-green-500' : 'bg-gray-300'}`}
                               >
                                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${p.orderButtonConfig?.isSticky !== false ? (lang === 'ar' ? 'right-8' : 'left-8') : (lang === 'ar' ? 'right-1' : 'left-1')}`} />
                               </button>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                               <div className="space-y-2">
                                  <label className="text-xs font-black text-gray-400">نص الزر</label>
                                  <input className={inputBaseClasses} value={p.orderButtonConfig?.text?.[transLang] || ''} onChange={e => updateProduct(p.id, { orderButtonConfig: { ...p.orderButtonConfig, text: { ...(p.orderButtonConfig?.text || {ar:'',en:'',fr:''}), [transLang]: e.target.value } } })} />
                               </div>
                               <div className="space-y-2">
                                  <label className="text-xs font-black text-gray-400">لون الزر</label>
                                  <input type="color" className="w-full h-14 rounded-xl cursor-pointer" value={p.orderButtonConfig?.color || '#000000'} onChange={e => updateProduct(p.id, { orderButtonConfig: { ...p.orderButtonConfig, color: e.target.value } })} />
                               </div>
                            </div>
                         </div>
                      </div>
                    )}

                    {editTab === 'delivery' && (
                      <div className="space-y-8 animate-in fade-in">
                        <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 space-y-6 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600"><Zap className="w-6 h-6" /></div>
                              <h4 className="font-black text-xl">توصيل مجاني لهذا المنتج</h4>
                            </div>
                            <button onClick={() => updateProduct(p.id, { freeDelivery: !p.freeDelivery })} className={`w-16 h-8 rounded-full transition-all relative ${p.freeDelivery ? 'bg-green-500' : 'bg-gray-200'}`}><div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${p.freeDelivery ? (lang === 'ar' ? 'right-9' : 'left-9') : (lang === 'ar' ? 'right-1' : 'left-1')}`} /></button>
                          </div>
                          {p.freeDelivery && (
                            <div className="space-y-6 pt-4 border-t-2 border-gray-50">
                              <div className="flex items-center justify-between"><h5 className="font-black text-gray-400 flex items-center gap-2"><MapIcon className="w-4 h-4" /> اختر الولايات المشمولة</h5><button onClick={() => updateProduct(p.id, { freeDeliveryWilayas: p.freeDeliveryWilayas?.length === regions.length ? [] : regions.map(r => r.id) })} className="text-xs font-black text-blue-500 underline">{p.freeDeliveryWilayas?.length === regions.length ? 'إلغاء الكل' : 'تحديد الكل'}</button></div>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
                                {regions.map(r => (<div key={r.id} onClick={() => toggleFreeWilaya(p.id, r.id)} className={`p-4 rounded-xl border-2 transition-all cursor-pointer font-bold flex items-center justify-between ${p.freeDeliveryWilayas?.includes(r.id) ? 'border-black bg-black text-white' : 'border-gray-100 bg-gray-50 text-gray-400'}`}><span className="truncate text-xs">{r.name}</span>{p.freeDeliveryWilayas?.includes(r.id) && <CheckCircle2 className="w-4 h-4 text-green-400" />}</div>))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {editTab === 'discounts' && (
                      <div className="space-y-8 animate-in fade-in">
                         <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-100 space-y-8 shadow-sm">
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600"><Tag className="w-6 h-6" /></div>
                                  <h4 className="font-black text-xl">تفعيل نظام التخفيض التلقائي</h4>
                               </div>
                               <button 
                                 onClick={() => updateProduct(p.id, { isQuantityDiscountEnabled: !p.isQuantityDiscountEnabled })} 
                                 className={`w-16 h-8 rounded-full transition-all relative ${p.isQuantityDiscountEnabled ? 'bg-green-500' : 'bg-gray-200'}`}
                               >
                                 <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${p.isQuantityDiscountEnabled ? (lang === 'ar' ? 'right-9' : 'left-9') : (lang === 'ar' ? 'right-1' : 'left-1')}`} />
                               </button>
                            </div>
                            
                            {p.isQuantityDiscountEnabled && (
                              <div className="space-y-6 animate-in slide-in-from-top-4">
                                 <div className="bg-gray-50 p-6 rounded-3xl space-y-6">
                                    <div className="flex justify-between items-center">
                                       <h5 className="font-black text-gray-900">جدول التخفيضات</h5>
                                       <button onClick={() => addDiscountTier(p.id)} className="bg-black text-white px-6 py-2 rounded-xl text-xs font-black shadow-lg">+ إضافة نطاق جديد</button>
                                    </div>
                                    
                                    <div className="space-y-4">
                                       {p.quantityDiscounts?.map((tier, idx) => (
                                         <div key={tier.id} className="bg-white p-6 rounded-2xl border-2 border-gray-100 space-y-4 shadow-sm relative group">
                                            <button onClick={() => removeDiscountTier(p.id, tier.id)} className="absolute top-4 left-4 text-red-300 hover:text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button>
                                            <div className="grid grid-cols-2 gap-4">
                                               <div className="space-y-1">
                                                  <label className="text-[10px] font-black text-gray-400">من كمية</label>
                                                  <input type="number" className={inputBaseClasses} value={tier.from} onChange={e => {
                                                    const updated = [...(p.quantityDiscounts || [])];
                                                    updated[idx] = { ...tier, from: parseInt(e.target.value) || 1 };
                                                    updateProduct(p.id, { quantityDiscounts: updated });
                                                  }} />
                                               </div>
                                               <div className="space-y-1">
                                                  <label className="text-[10px] font-black text-gray-400">إلى كمية</label>
                                                  <input type="number" placeholder="ما لانهاية" className={inputBaseClasses} value={tier.to || ''} onChange={e => {
                                                    const updated = [...(p.quantityDiscounts || [])];
                                                    updated[idx] = { ...tier, to: e.target.value ? parseInt(e.target.value) : null };
                                                    updateProduct(p.id, { quantityDiscounts: updated });
                                                  }} />
                                               </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                               <div className="space-y-1">
                                                  <label className="text-[10px] font-black text-gray-400">نوع التخفيض</label>
                                                  <select className={inputBaseClasses} value={tier.type} onChange={e => {
                                                    const updated = [...(p.quantityDiscounts || [])];
                                                    updated[idx] = { ...tier, type: e.target.value as any };
                                                    updateProduct(p.id, { quantityDiscounts: updated });
                                                  }}>
                                                     <option value="percentage">نسبة مئوية (%)</option>
                                                     <option value="fixed_price">سعر ثابت للقطعة</option>
                                                  </select>
                                               </div>
                                               <div className="space-y-1">
                                                  <label className="text-[10px] font-black text-gray-400">القيمة</label>
                                                  <div className="relative">
                                                     <input type="number" className={inputBaseClasses} value={tier.value} onChange={e => {
                                                       const updated = [...(p.quantityDiscounts || [])];
                                                       updated[idx] = { ...tier, value: parseInt(e.target.value) || 0 };
                                                       updateProduct(p.id, { quantityDiscounts: updated });
                                                     }} />
                                                     <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
                                                        {tier.type === 'percentage' ? <Percent className="w-4 h-4"/> : <DollarSign className="w-4 h-4"/>}
                                                     </div>
                                                  </div>
                                               </div>
                                            </div>
                                         </div>
                                       ))}
                                    </div>
                                 </div>
                              </div>
                            )}
                         </div>
                      </div>
                    )}

                    <button onClick={() => setEditingId(null)} className="w-full bg-black text-white py-8 rounded-[2.5rem] font-black text-2xl shadow-3xl">حفظ التغييرات</button>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between h-full py-2">
                    <div>
                      <h3 className="text-3xl font-black text-gray-900 mb-2">{p.name[lang]}</h3>
                      <div className="flex items-center gap-3">
                        {p.oldPrice && <span className="text-lg line-through opacity-30 font-black">{settings ? formatPrice(p.oldPrice, '', settings, lang, p.currency) : p.oldPrice.toLocaleString()}</span>}
                        <div className="text-2xl font-black text-green-600">{settings ? formatPrice(p.price, '', settings, lang, p.currency) : p.price.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                       {p.sizes?.enabled && <span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-lg text-[10px] font-black border border-purple-100 flex items-center gap-1"><Scissors className="w-3 h-3"/> متوفر بقياسات</span>}
                       {p.colors?.enabled && <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-black border border-blue-100 flex items-center gap-1"><Paintbrush className="w-3 h-3"/> متوفر بألوان</span>}
                    </div>
                    <div className="flex gap-4 mt-8"><button onClick={() => setEditingId(p.id)} className="flex-1 bg-gray-100 py-5 rounded-2xl font-black flex items-center justify-center gap-3"><Edit2 className="w-5 h-5" /> تعديل شامل للمنتج</button><button onClick={() => onUpdate(products.filter(x => x.id !== p.id))} className="p-5 bg-red-50 text-red-500 rounded-2xl"><Trash2 className="w-5 h-5"/></button></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductManager;
