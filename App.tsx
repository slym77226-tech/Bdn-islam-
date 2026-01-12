
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  ShoppingCart, Settings, Package, X, CheckCircle, Menu, 
  Phone, MapPin, Edit, Plus, Trash2, ArrowRight, Layout, 
  Image as ImageIcon, Star, Truck, ShieldCheck, Headphones, 
  Upload, BarChart3, TrendingUp, Users, Smartphone, Globe,
  Briefcase, Rocket, MessageSquare, ExternalLink, Info, 
  Play, Video as VideoIcon, Palette, Layers, Bell, LogIn, LogOut, ChevronRight, ChevronLeft, WifiOff, Type, ListOrdered, Calendar, DollarSign, GripVertical, CloudUpload, Monitor, Maximize2, Search, Filter, Clock, Award, Shield, Send, History, Building2, Paintbrush, Type as TypeIcon,
  Map as MapIcon, ClipboardList, PieChart, Copy, Check, ExternalLink as ShareIcon, Sparkles, Heart, Film, Scissors, Camera, ChevronDown, CheckCircle2, Languages, Zap, Download, FileJson, Copy as CopyIcon, Link as LinkIcon, Share2, MousePointer2, Eye, EyeOff, Building, BadgeCheck, BellRing, Volume2, VolumeX, AlertCircle, AlignLeft, AlignCenter, AlignRight, MoveHorizontal, MousePointerClick, Sliders, PlayCircle, BoxSelect, Sparkle, ArrowUp, ArrowDown, CreditCard, Tag,
  Home, Megaphone, RotateCcw, DownloadCloud, Type as FontIcon, Baseline, Move, Link, Timer, AlertTriangle, HelpCircle, BellRing as BellIcon, Facebook, Instagram, MessageCircle, Music, Ghost, Minus, User, Map as MapIcon2, PartyPopper, Heart as HeartIcon, Calculator, Coins, Coins as CurrencyIcon, Map as MapIconComponent, Square, RotateCw
} from 'lucide-react';
import { Product, StoreSettings, Region, Order, OrderStatus, Language, AdItem, HistoryState, HomeAdSectionConfig, LandingTemplateType, SocialLink, QuantityDiscount, CountryCommission, LocationSettings, FooterSettings } from './types';
import { DEFAULT_PRODUCTS, INITIAL_SETTINGS } from './constants';

import DashboardStats from './DashboardStats';
import OrderManager from './OrderManager';
import ProductManager from './ProductManager';
import WilayaManagerModule from './WilayaModule';
import CalculatorModule from './CalculatorModule';

// Feature Flags
const ENABLE_COPY_STORE_LINK = false;
const ENABLE_DUPLICATE_STORE = false;

// Helper functions to extract parameters from URL
const getStoreId = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('s') || 'default_store';
};

const getProductIdFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get('p');
};

const inputBaseClasses = "w-full bg-white !text-black border-2 border-gray-100 p-5 rounded-[1.5rem] font-bold outline-none transition-all focus:border-black shadow-sm placeholder:text-gray-300";

const uiTranslations = {
  ar: {
    dashboard: 'الإحصائيات',
    orders: 'الطلبات',
    products: 'المنتجات',
    appearance: 'مظهر المتجر',
    ads: 'إدارة العروض',
    regions: 'الولايات',
    identity: 'هوية المتجر',
    manageStore: 'إدارة المتجر',
    checkoutTitle: 'تأكيد طلبك من متجر',
    orderSuccess: 'تم استلام طلبك بنجاح!',
    backToShop: 'العودة للتسوق',
    notifications: 'تنبيهات المتجر',
    freeLabel: 'توصيل مجاني 🎁',
    homeDelivery: 'توصيل للمنزل',
    officeDelivery: 'استلام من المكتب',
    freeDelivery: 'شحن مجاني بالكامل 🚚',
    totalPrice: 'المجموع الإجمالي',
    productPrice: 'سعر المنتج',
    deliveryPrice: 'سعر التوصيل',
    currency: 'دج',
    safePayment: 'الدفع عند الاستلام آمن 100%',
    relatedProducts: 'منتجات أخرى قد تهمك',
    adsPage: 'صفحة العروض',
    noAds: 'لا توجد عروض حالياً',
    undo: 'تراجع',
    exportStore: 'نسخ المتجر كاملاً',
    importStore: 'استعادة المتجر',
    homeAdSection: 'إعلان الواجهة الرئيسي',
    copyLink: 'نسخ رابط صفحة الهبوط',
    linkCopied: 'تم نسخ الرابط بنجاح!',
    productFeatures: 'مميزات المنتج',
    limitedOffer: 'عرض محدود ينتهي خلال:',
    scarcity: 'بقي فقط {count} قطعة في المخزون!',
    faq: 'الأسئلة الشائعة',
    newOrderAlert: 'طلبية جديدة واردة 🚀',
    viewOrder: 'عرض الطلبية',
    notificationSettings: 'إعدادات التنبيهات',
    checkoutSub: 'املأ البيانات التالية لطلب هذا المنتج',
    languages: 'اللغات',
    defaultLang: 'اللفة الافتراضية',
    enabledLangs: 'اللغات المفعلة',
    confirm: 'تأكيد',
    cancel: 'إلغاء',
    socialMedia: 'وسائل التواصل',
    socialEnable: 'تفعيل المنصة',
    socialLinkPlaceholder: 'رابط الحساب أو المحادثة',
    importTitle: 'استيراد نسخة المتجر',
    importDesc: 'ارفع ملف التكوين (JSON) لتغيير إعدادات المتجر ومنتجاته بالكامل.',
    duplicateSuccess: 'تم استيراد بيانات المتجر بنجاح!',
    copyStoreLink: 'نسخ رابط المتجر العام',
    publicStoreUrl: 'رابط المتجر العام',
    btnRadius: 'شكل الزر',
    btnFontSize: 'حجم الخط للزر',
    scrollTarget: 'وجهة التمرير',
    scrollTargetNone: 'رابط خارجي (External)',
    scrollTargetProducts: 'قسم المنتجات (Internal Scroll)',
    externalUrlLabel: 'رابط خارجي (URL)',
    externalUrlPlaceholder: 'https://example.com',
    externalUrlError: 'يجب أن يبدأ الرابط بـ https://',
    quantity: 'الكمية',
    unitPrice: 'سعر القطعة',
    youSaved: 'لقد وفرت {amount}',
    quantityDiscountTitle: 'اشترِ أكثر، وفر أكثر!',
    customerInfo: 'بيانات الزبون',
    shippingOptions: 'خيارات الشحن والتوصيل',
    confirmOrderNow: 'تأكيد الطلب الآن',
    secureCheckout: 'إتمام الطلب بأمان',
    orderSuccessSettings: 'إعدادات رسالة النجاح',
    selectSize: 'اختر القياس',
    selectColor: 'اختر اللون',
    pleaseSelectSize: 'الرجاء اختيار القياس أولاً',
    pleaseSelectColor: 'الرجاء اختيار اللون أولاً',
    selected: 'مختار',
    bdnProfit: 'BDN Profit – حاسبة الربح',
    optionalFeature: 'ميزة اختيارية',
    globalCurrency: 'عملة المتجر',
    currencyNameLabel: 'اسم العملة',
    currencySymbolLabel: 'رمز العملة',
    currencyPreviewLabel: 'معاينة السعر',
    currencyReset: 'إعادة ضبط العملة',
    mobileSticky: 'زر اطلب الآن الثابت (جوال)',
    myLocation: 'موقعي',
    locationEnabled: 'تفعيل رابط الموقع',
    locationLinkLabel: 'رابط الخريطة المباشر',
    locationLabelTxt: 'نص الرابط (مثلاً: موقعنا على الخريطة)',
    locationPreview: 'معاينة الرابط',
    locationPhoneSwitch: 'تفعيل الاتصال السريع',
    locationPhoneNum: 'رقم الهاتف للاتصال',
    footerSettings: 'تذييل المتجر',
    footerEnabled: 'تفعيل التذييل المخصص',
    footerTextLabel: 'نص الحقوق',
    footerFontSize: 'حجم الخط',
    footerFontWeight: 'سماكة الخط',
    footerTextAlign: 'محاذاة النص',
    footerBgColor: 'لون الخلفية',
    footerTextColor: 'لون النص',
    footerPadding: 'المسافة العمودية',
    footerRounded: 'حواف مستديرة علوية',
    footerShadow: 'ظل خفيف',
    footerFixed: 'ثبات في الأسفل',
    locationBtnColor: 'لون خلفية الزر',
    locationTxtColor: 'لون نص الزر',
    locationFontSize: 'حجم خط الرابط'
  },
  en: {
    dashboard: 'Stats',
    orders: 'Orders',
    products: 'Products',
    appearance: 'Appearance',
    ads: 'Ads',
    regions: 'Regions',
    identity: 'Identity',
    manageStore: 'Admin',
    checkoutTitle: 'Confirm Your Order',
    orderSuccess: 'Order Received!',
    backToShop: 'Back to Shop',
    notifications: 'Alerts',
    freeLabel: 'Free Shipping 🎁',
    homeDelivery: 'Home Delivery',
    officeDelivery: 'Office Pickup',
    freeDelivery: 'Free Shipping',
    totalPrice: 'Total Price',
    productPrice: 'Product Price',
    deliveryPrice: 'Delivery Fee',
    currency: 'DA',
    safePayment: '100% Secure COD',
    relatedProducts: 'Related Products',
    adsPage: 'Promotions',
    noAds: 'No promotions available',
    undo: 'Undo',
    exportStore: 'Export Store',
    importStore: 'Import Store',
    homeAdSection: 'Home Ad',
    copyLink: 'Copy Link',
    linkCopied: 'Copied!',
    productFeatures: 'Features',
    limitedOffer: 'Limited offer ends in:',
    scarcity: 'Only {count} items left in stock!',
    faq: 'FAQ',
    newOrderAlert: 'New Order Received 🚀',
    viewOrder: 'View Order',
    notificationSettings: 'Notification Settings',
    checkoutSub: 'Fill in the details to order this product',
    languages: 'Languages',
    defaultLang: 'Default Language',
    enabledLangs: 'Enabled Languages',
    confirm: 'Confirm',
    cancel: 'Cancel',
    socialMedia: 'Social Media',
    socialEnable: 'Enable Platform',
    socialLinkPlaceholder: 'Profile or chat link',
    importTitle: 'Import Store Config',
    importDesc: 'Upload a JSON config file to completely replace store settings and products.',
    duplicateSuccess: 'Store data imported successfully!',
    copyStoreLink: 'Copy Public Store Link',
    publicStoreUrl: 'Public Store URL',
    btnRadius: 'Button Shape',
    btnFontSize: 'Button Font Size',
    scrollTarget: 'Scroll Target',
    scrollTargetNone: 'External Link',
    scrollTargetProducts: 'Products Section (Scroll)',
    externalUrlLabel: 'External URL',
    externalUrlPlaceholder: 'https://example.com',
    externalUrlError: 'URL must start with https://',
    quantity: 'Quantity',
    unitPrice: 'Unit Price',
    youSaved: 'You saved {amount}',
    quantityDiscountTitle: 'Buy More, Save More!',
    customerInfo: 'Customer Information',
    shippingOptions: 'Shipping & Delivery',
    confirmOrderNow: 'Confirm Order Now',
    secureCheckout: 'Secure Checkout',
    orderSuccessSettings: 'Order Success Modal',
    selectSize: 'Select Size',
    selectColor: 'Select Color',
    pleaseSelectSize: 'Please select a size',
    pleaseSelectColor: 'Please select a color',
    selected: 'Selected',
    bdnProfit: 'BDN Profit – Calculator',
    optionalFeature: 'Optional Feature',
    globalCurrency: 'Store Currency',
    currencyNameLabel: 'Currency Name',
    currencySymbolLabel: 'Currency Symbol',
    currencyPreviewLabel: 'Price Preview',
    currencyReset: 'Reset Currency',
    mobileSticky: 'Mobile Sticky Order Button',
    myLocation: 'My Location',
    locationEnabled: 'Enable Link',
    locationLinkLabel: 'Direct Map URL',
    locationLabelTxt: 'Link Text',
    locationPreview: 'Preview Link',
    locationPhoneSwitch: 'Quick Call',
    locationPhoneNum: 'Phone Number',
    footerSettings: 'Footer Settings',
    footerEnabled: 'Enable Custom Footer',
    footerTextLabel: 'Copyright Text',
    footerFontSize: 'Font Size',
    footerFontWeight: 'Font Weight',
    footerTextAlign: 'Text Alignment',
    footerBgColor: 'BG Color',
    footerTextColor: 'Text Color',
    footerPadding: 'Vertical Padding',
    footerRounded: 'Rounded Top Corners',
    footerShadow: 'Light Shadow',
    footerFixed: 'Sticky Bottom',
    locationBtnColor: 'Button Background',
    locationTxtColor: 'Button Text Color',
    locationFontSize: 'Link Font Size'
  },
  fr: {
    dashboard: 'Stats',
    orders: 'Commandes',
    products: 'Produits',
    appearance: 'Apparence',
    ads: 'Publicité',
    regions: 'Régions',
    identity: 'Identité',
    manageStore: 'Admin',
    checkoutTitle: 'Confirmez votre commande',
    orderSuccess: 'Commande Reçue!',
    backToShop: 'Boutique',
    notifications: 'Alertes',
    freeLabel: 'Livraison Gratuite 🎁',
    homeDelivery: 'Domicile',
    officeDelivery: 'Bureau',
    freeDelivery: 'Gratuit',
    totalPrice: 'Prix Total',
    productPrice: 'Prix Produit',
    deliveryPrice: 'Livraison',
    currency: 'DA',
    safePayment: 'Paiement Sécurisé COD',
    relatedProducts: 'Produits Similaires',
    adsPage: 'Promotions',
    noAds: 'Aucune promotion disponible',
    undo: 'Annuler',
    exportStore: 'Exporter la Boutique',
    importStore: 'Importer la Boutique',
    homeAdSection: 'Section Pub Accueil',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié !',
    productFeatures: 'Caractéristiques',
    limitedOffer: 'Offre limitée finit dans :',
    scarcity: 'Plus que {count} articles en stock !',
    faq: 'Questions fréquentes',
    newOrderAlert: 'Nouvelle Commande 🚀',
    viewOrder: 'Voir la Commande',
    notificationSettings: 'Paramètres d\'alertes',
    checkoutSub: 'Remplissez les détails pour commander',
    languages: 'Langues',
    defaultLang: 'Langue par défaut',
    enabledLangs: 'Langues activées',
    confirm: 'Confirmer',
    cancel: 'Annuler',
    socialMedia: 'Réseaux Sociaux',
    socialEnable: 'Activer la plateforme',
    socialLinkPlaceholder: 'Lien du profil ou chat',
    importTitle: 'Importer la config',
    importDesc: 'Téléchargez un fichier JSON pour remplacer tous les paramètres et produits.',
    duplicateSuccess: 'Données importées avec succès!',
    copyStoreLink: 'Copier le lien public',
    publicStoreUrl: 'URL publique de la boutique',
    btnRadius: 'Formه du bouton',
    btnFontSize: 'Taille police bouton',
    scrollTarget: 'Cible de défilement',
    scrollTargetNone: 'Lien externe',
    scrollTargetProducts: 'Section Produits (Défilement)',
    externalUrlLabel: 'URL Externe',
    externalUrlPlaceholder: 'https://example.com',
    externalUrlError: 'L\'URL doit commencer par https://',
    quantity: 'Quantité',
    unitPrice: 'Prix Unitaire',
    youSaved: 'Vous avez économisé {amount}',
    quantityDiscountTitle: 'Achetez plus, économisez plus!',
    customerInfo: 'Informations Client',
    shippingOptions: 'Options de Livraison',
    confirmOrderNow: 'Confirmer la Commande',
    secureCheckout: 'Paiement Sécurisé',
    orderSuccessSettings: 'Modal Succès Commande',
    selectSize: 'Choisir la taille',
    selectColor: 'Choisir la couleur',
    pleaseSelectSize: 'Veuillez choisir une taille',
    pleaseSelectColor: 'Veuillez choisir une couleur',
    selected: 'Sélectionné',
    bdnProfit: 'BDN Profit – Calculateur',
    optionalFeature: 'Fonction optionnelle',
    globalCurrency: 'Devise du Magasin',
    currencyNameLabel: 'Nom de la Devise',
    currencySymbolLabel: 'Symbole de la Devise',
    currencyPreviewLabel: 'Aperçu du Prix',
    currencyReset: 'Réinitialiser',
    mobileSticky: 'Boutون de commande collant',
    myLocation: 'Mon Emplacement',
    locationEnabled: 'Activer le lien',
    locationLinkLabel: 'URL Directe Carte',
    locationLabelTxt: 'Texte du Bouton',
    locationPreview: 'Aperçu',
    locationPhoneSwitch: 'Appل Rapide',
    locationPhoneNum: 'Numéro de Téléphone',
    footerSettings: 'Tذييل المتجر',
    footerEnabled: 'تفعيل التذييل',
    footerTextLabel: 'نص الحقوق',
    footerFontSize: 'حجم الخط',
    footerFontWeight: 'سماكة الخط',
    footerTextAlign: 'محاذاة النص',
    footerBgColor: 'لون الخلفية',
    footerTextColor: 'لون النص',
    footerPadding: 'المسافة',
    footerRounded: 'حواف مستديرة',
    footerShadow: 'ظل',
    footerFixed: 'ثبات',
    locationBtnColor: 'Couleur Bouton',
    locationTxtColor: 'Couleur Texte',
    locationFontSize: 'Taille Police'
  }
};

/**
 * وظيفة تنسيق السعر - تم تبسيطها وإزالة الاعتماد على البلدان نهائياً
 */
export const formatPrice = (amount: number, _regionName: string, settings: StoreSettings, langCode: Language, customCurrency?: string) => {
  const t = uiTranslations[langCode];
  
  // الأولوية: عملة مخصصة (للمنتج) > عملة المتجر العامة > عملة اللغة الافتراضية
  const symbol = customCurrency || settings.globalCurrency || t.currency;

  const formattedAmount = amount.toLocaleString();
  return `${formattedAmount} ${symbol}`;
};

const sanitizeForStorage = (data: any): any => {
  if (Array.isArray(data)) {
    return data.map(item => sanitizeForStorage(item));
  } else if (data !== null && typeof data === 'object') {
    const sanitized: any = {};
    for (const key in data) {
      const val = data[key];
      if (typeof val === 'string' && val.startsWith('data:') && val.length > 500) {
        sanitized[key] = ''; 
      } else {
        sanitized[key] = sanitizeForStorage(val);
      }
    }
    return sanitized;
  }
  return data;
};

const SocialIcon: React.FC<{ platform: SocialLink['platform'], className?: string }> = ({ platform, className = "w-6 h-6" }) => {
  switch (platform) {
    case 'facebook': return <Facebook className={className} />;
    case 'instagram': return <Instagram className={className} />;
    case 'whatsapp': return <MessageCircle className={className} />;
    case 'tiktok': return <Music className={className} />;
    case 'snapchat': return <Ghost className={className} />;
    case 'viber': return <Phone className={className} />;
    default: return null;
  }
};

const playNotificationSound = (volume: number, type: 'cash' | 'ring' | 'alert' = 'cash') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playTone = (freq: number, time: number, duration: number, waveform: OscillatorType = 'sine') => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = waveform;
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(volume * 0.1, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + duration);
    };

    if (type === 'cash') {
      playTone(880, audioCtx.currentTime, 0.4);
      playTone(1320, audioCtx.currentTime + 0.1, 0.5);
      playTone(1760, audioCtx.currentTime + 0.15, 0.6);
    } else if (type === 'ring') {
      playTone(440, audioCtx.currentTime, 0.5, 'square');
      playTone(440, audioCtx.currentTime + 0.6, 0.5, 'square');
    } else {
      playTone(660, audioCtx.currentTime, 0.3, 'triangle');
      playTone(880, audioCtx.currentTime + 0.3, 0.3, 'triangle');
    }
  } catch (e) { console.warn("Audio context failed", e); }
};

const NewOrderToast: React.FC<{ order: Order; lang: Language; onDismiss: () => void; onView: () => void; position: string }> = ({ order, lang, onDismiss, onView, position }) => {
  const t = uiTranslations[lang];
  useEffect(() => {
    const timer = setTimeout(onDismiss, 6000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const posClasses = {
    'top-right': 'top-6 right-6 slide-in-from-right',
    'top-center': 'top-6 left-1/2 -translate-x-1/2 slide-in-from-top',
    'top-left': 'top-6 left-6 slide-in-from-left'
  }[position] || 'top-6 right-6 slide-in-from-right';

  return (
    <div className={`fixed z-[2000] animate-in duration-500 ease-out fill-mode-both ${posClasses}`}>
      <div className="bg-white rounded-[2rem] p-5 shadow-3xl border-4 border-black flex items-center gap-5 min-w-[320px] max-w-md cursor-pointer hover:scale-[1.02] transition-transform" onClick={onView}>
         <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center shrink-0">
            <ShoppingCart className="w-8 h-8" />
         </div>
         <div className="flex-1 space-y-1">
            <h4 className="font-black text-lg leading-tight">{t.newOrderAlert}</h4>
            <p className="text-xs text-gray-400 font-bold">#{order.id} • {order.totalPrice.toLocaleString()}</p>
            <div className="flex gap-2 pt-1">
               <button onClick={(e) => { e.stopPropagation(); onView(); }} className="text-[10px] font-black underline hover:text-green-600 transition-colors uppercase tracking-widest">{t.viewOrder}</button>
            </div>
         </div>
         <button onClick={(e) => { e.stopPropagation(); onDismiss(); }} className="p-2 bg-gray-50 text-gray-400 rounded-full hover:bg-red-50 hover:text-red-500 transition-all">
            <X className="w-5 h-5" />
         </button>
      </div>
    </div>
  );
};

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

const OrderSuccessModal: React.FC<{ 
  config: StoreSettings['orderSuccessConfig'], 
  lang: Language, 
  onClose: () => void 
}> = ({ config, lang, onClose }) => {
  useEffect(() => {
    if (config.duration > 0) {
      const timer = setTimeout(onClose, config.duration * 1000);
      return () => clearTimeout(timer);
    }
  }, [config.duration, onClose]);

  const Icon = {
    check: CheckCircle2,
    party: PartyPopper,
    rocket: Rocket,
    heart: HeartIcon,
    none: () => null
  }[config.iconType] || CheckCircle2;

  const posClasses = {
    center: 'items-center justify-center',
    top: 'items-start pt-20 justify-center',
    bottom: 'items-end pb-20 justify-center'
  }[config.position] || 'items-center justify-center';

  return (
    <div className={`fixed inset-0 z-[3000] flex ${posClasses} p-4`}>
       <div 
         className="absolute inset-0 animate-in fade-in duration-500" 
         style={{ backgroundColor: `rgba(0,0,0,${config.overlayOpacity})` }}
         onClick={onClose}
       />
       <div 
         className="relative w-full max-w-xl bg-white rounded-[3rem] p-12 text-center shadow-3xl animate-in zoom-in-95 duration-300"
         style={{ backgroundColor: config.backgroundColor, color: config.textColor, fontFamily: config.fontFamily }}
       >
          <div className="flex flex-col items-center space-y-8">
             <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center">
                <Icon className="w-12 h-12" style={{ color: 'inherit' }} />
             </div>
             <div className="space-y-4">
                <h2 className="font-black leading-tight" style={{ fontSize: `${config.fontSizeTitle}px` }}>{config.title[lang]}</h2>
                <p className="font-bold opacity-70" style={{ fontSize: `${config.fontSizeDesc}px` }}>{config.description[lang]}</p>
             </div>
             {config.showButton && (
                <button 
                  onClick={onClose}
                  className="w-full py-6 bg-black text-white rounded-2xl font-black text-xl shadow-xl hover:scale-[1.02] transition-all"
                >
                   {config.buttonText[lang]}
                </button>
             )}
          </div>
       </div>
    </div>
  );
};

const UnifiedOrderPanel: React.FC<{
  product: Product,
  lang: Language,
  settings: StoreSettings,
  customer: any,
  setCustomer: (c: any) => void,
  unitPrice: number,
  currentRegion: Region,
  isActuallyFree: boolean,
  totalPrice: number,
  onOrderSubmit: (e: React.FormEvent) => void
}> = ({ product, lang, settings, customer, setCustomer, unitPrice, currentRegion, isActuallyFree, totalPrice, onOrderSubmit }) => {
  const t = uiTranslations[lang];
  const config = product.templateConfig;
  const primaryColor = config?.primaryColor || settings.primaryColor;
  
  const homePrice = product.customHomeShippingPrice ?? currentRegion.shippingFee;
  const officePrice = product.customOfficeShippingPrice ?? currentRegion.officeFee;
  const savings = (product.price * customer.quantity) - (unitPrice * customer.quantity);

  const [error, setError] = useState<string | null>(null);

  const handleValidationAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product.sizes?.enabled && !customer.selectedSize) {
      setError(t.pleaseSelectSize);
      return;
    }
    if (product.colors?.enabled && !customer.selectedColor) {
      setError(t.pleaseSelectColor);
      return;
    }
    setError(null);
    onOrderSubmit(e);
  };

  return (
    <div className="bg-white rounded-[3rem] p-0 shadow-3xl border-4 border-gray-50 overflow-hidden">
      <div className="bg-gray-50 p-4 text-center border-b border-gray-100">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3 h-3 text-green-500" /> {t.secureCheckout}
        </span>
      </div>

      <div className="p-8 lg:p-10 space-y-10">
        {product.sizes?.enabled && product.sizes.options.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-black flex items-center gap-3">
               <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">S</span>
               {t.selectSize}
            </h3>
            <div className="flex flex-wrap gap-3">
              {product.sizes.options.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setCustomer({ ...customer, selectedSize: size })}
                  className={`px-6 py-4 rounded-2xl font-black text-sm transition-all border-4 ${
                    customer.selectedSize === size 
                      ? 'bg-black text-white border-black scale-105 shadow-lg' 
                      : 'bg-white border-gray-100 text-gray-400 hover:border-gray-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {product.colors?.enabled && product.colors.options.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-black flex items-center gap-3">
               <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">C</span>
               {t.selectColor}
            </h3>
            <div className="flex flex-wrap gap-5">
              {product.colors.options.map((color) => (
                <div key={color.id} className="flex flex-col items-center gap-2 group">
                  <button
                    type="button"
                    onClick={() => setCustomer({ ...customer, selectedColor: color.hex, selectedColorName: color.name[lang] })}
                    className={`w-14 h-14 rounded-full border-4 transition-all shadow-md relative overflow-hidden ${
                      customer.selectedColor === color.hex ? 'scale-110 shadow-xl border-black' : 'border-white'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {customer.selectedColor === color.hex && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                        <Check className={`w-6 h-6 ${['#ffffff', '#fff', 'white'].includes(color.hex.toLowerCase()) ? 'text-black' : 'text-white'}`} />
                      </div>
                    )}
                  </button>
                  <span className={`text-[10px] font-black uppercase ${customer.selectedColor === color.hex ? 'text-black' : 'text-gray-300'}`}>
                    {color.name[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">1</span>
              {t.quantity}
            </h3>
            <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border-2 border-gray-100">
              <button 
                type="button"
                onClick={() => setCustomer({ ...customer, quantity: Math.max(1, customer.quantity - 1) })}
                className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-all text-gray-400"
              >
                <span className="sr-only">Decrease</span>
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-black w-8 text-center">{customer.quantity}</span>
              <button 
                type="button"
                onClick={() => setCustomer({ ...customer, quantity: customer.quantity + 1 })}
                className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-all"
                style={{ color: primaryColor }}
              >
                <span className="sr-only">Increase</span>
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {product.isQuantityDiscountEnabled && product.quantityDiscounts?.length && (
            <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-100">
               <div className="flex items-center gap-2 text-amber-900 font-black text-xs mb-2">
                  <Sparkles className="w-4 h-4" /> {t.quantityDiscountTitle}
               </div>
               <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {product.quantityDiscounts.map(d => (
                    <div key={d.id} className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-black border ${customer.quantity >= d.from && (d.to === null || customer.quantity <= d.to) ? 'bg-amber-200 border-amber-300 text-amber-900' : 'bg-white border-gray-100 text-gray-400'}`}>
                      {d.from}{d.to ? `-${d.to}` : '+'} ق: {d.type === 'percentage' ? `-${d.value}%` : `${formatPrice(d.value, customer.region, settings, lang, product.currency)}`}
                    </div>
                  ))}
               </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
           <h3 className="text-xl font-black flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">2</span>
              {t.shippingOptions}
           </h3>

           <div className="space-y-4">
              {!isActuallyFree ? (
                <div className="grid grid-cols-2 gap-4">
                  {product.allowHomeDelivery && (
                    <div 
                      onClick={() => setCustomer({...customer, deliveryType: 'home'})}
                      className={`flex flex-col p-4 rounded-2xl cursor-pointer border-4 transition-all relative ${customer.deliveryType === 'home' ? 'bg-gray-50' : 'bg-white border-gray-100 opacity-60'}`}
                      style={{ borderColor: customer.deliveryType === 'home' ? primaryColor : '' }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Home className="w-4 h-4" style={{ color: customer.deliveryType === 'home' ? primaryColor : '#9CA3AF' }} />
                        <span className="font-black text-[10px]">{t.homeDelivery}</span>
                      </div>
                      <span className="text-lg font-black">{formatPrice(homePrice, customer.region, settings, lang, product.currency)}</span>
                      {customer.deliveryType === 'home' && <CheckCircle2 className="w-4 h-4 text-green-500 absolute top-2 left-2" />}
                    </div>
                  )}
                  {product.allowOfficeDelivery && (
                    <div 
                      onClick={() => setCustomer({...customer, deliveryType: 'office'})}
                      className={`flex flex-col p-4 rounded-2xl cursor-pointer border-4 transition-all relative ${customer.deliveryType === 'office' ? 'bg-gray-50' : 'bg-white border-gray-100 opacity-60'}`}
                      style={{ borderColor: customer.deliveryType === 'office' ? primaryColor : '' }}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Building2 className="w-4 h-4" style={{ color: customer.deliveryType === 'office' ? primaryColor : '#9CA3AF' }} />
                        <span className="font-black text-[10px]">{t.officeDelivery}</span>
                      </div>
                      <span className="text-lg font-black">{formatPrice(officePrice, customer.region, settings, lang, product.currency)}</span>
                      {customer.deliveryType === 'office' && <CheckCircle2 className="w-4 h-4 text-green-500 absolute top-2 left-2" />}
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-green-50 text-green-600 p-5 rounded-2xl flex items-center justify-between font-black border-2 border-green-100">
                  <div className="flex items-center gap-3">
                    <Truck className="w-6 h-6" />
                    <span className="text-sm">{t.freeDelivery}</span>
                  </div>
                  <span className="text-xl">{formatPrice(0, customer.region, settings, lang, product.currency)}</span>
                </div>
              )}

              <div className="bg-gray-50/50 p-6 rounded-3xl space-y-3">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                  <span>{t.productPrice}</span>
                  <span>{formatPrice(unitPrice * customer.quantity, customer.region, settings, lang, product.currency)}</span>
                </div>
                {!isActuallyFree && (
                  <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <span>{t.deliveryPrice}</span>
                    <span>{formatPrice(customer.deliveryType === 'home' ? homePrice : officePrice, customer.region, settings, lang, product.currency)}</span>
                  </div>
                )}
                <div className="pt-3 border-t-2 border-dashed border-gray-200 flex justify-between items-center">
                  <span className="text-sm font-black text-gray-900">{t.totalPrice}</span>
                  <span className="text-2xl font-black" style={{ color: primaryColor }}>{formatPrice(totalPrice, customer.region, settings, lang, product.currency)}</span>
                </div>
                {savings > 0 && (
                  <div className="text-[10px] text-green-500 font-black text-center pt-1">
                    {t.youSaved.replace('{amount}', formatPrice(savings, customer.region, settings, lang, product.currency))}
                  </div>
                )}
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-xl font-black flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">3</span>
              {t.customerInfo}
           </h3>

           <form onSubmit={handleValidationAndSubmit} className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 text-red-500 rounded-2xl font-black text-center animate-bounce">
                  {error}
                </div>
              )}
              <div className="relative group">
                <User className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5 transition-colors group-focus-within:text-black" />
                <input required placeholder={lang === 'ar' ? 'الاسم واللقب' : 'Full Name'} className={`${inputBaseClasses} pr-14`} value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} />
              </div>
              <div className="relative group">
                <Phone className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5 transition-colors group-focus-within:text-black" />
                <input required type="tel" placeholder={lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'} className={`${inputBaseClasses} pr-14`} value={customer.phone} onChange={e => setCustomer({...customer, phone: e.target.value})} />
              </div>
              <div className="relative group">
                <MapIcon2 className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5 pointer-events-none" />
                <select className={`${inputBaseClasses} pr-14 appearance-none`} value={customer.region} onChange={e => setCustomer({...customer, region: e.target.value})}>
                  {settings.regions.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                </select>
                <ChevronDown className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5 pointer-events-none" />
              </div>
              <div className="relative group">
                <MapPin className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5 transition-colors group-focus-within:text-black" />
                <input required placeholder={lang === 'ar' ? 'العنوان بالتفصيل' : 'Detailed Address'} className={`${inputBaseClasses} pr-14`} value={customer.address} onChange={e => setCustomer({...customer, address: e.target.value})} />
              </div>

              <button type="submit" className={`btn-store btn-product-${product.id} w-full py-7 text-xl shadow-2xl mt-6 relative overflow-hidden group active:scale-95`}>
                 <span className="relative z-10 flex items-center justify-center gap-3">
                   {t.confirmOrderNow}
                   <ArrowRight className="w-6 h-6 rtl:rotate-180" />
                 </span>
                 <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

const MediaGallery: React.FC<{ images: string[], videoUrls?: string[] }> = ({ images, videoUrls = [] }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const media = [...images.map(url => ({ type: 'image', url })), ...videoUrls.map(url => ({ type: 'video', url }))];

  if (media.length === 0) return null;

  return (
    <div className="w-full space-y-4">
      <div className="relative aspect-square md:aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-2xl group">
        {media[activeIdx].type === 'image' ? (
          <SafeImage src={media[activeIdx].url} className="w-full h-full object-cover" />
        ) : (
          <video src={media[activeIdx].url} controls className="w-full h-full object-contain" />
        )}
        
        {media.length > 1 && (
          <>
            <button onClick={() => setActiveIdx((prev) => (prev - 1 + media.length) % media.length)} className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={() => setActiveIdx((prev) => (prev + 1) % media.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100">
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {media.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i === activeIdx ? 'w-8 bg-white' : 'w-2 bg-white/40'}`} />
          ))}
        </div>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {media.map((item, i) => (
          <div key={i} onClick={() => setActiveIdx(i)} className={`shrink-0 w-24 h-24 rounded-2xl overflow-hidden cursor-pointer border-4 transition-all ${i === activeIdx ? 'border-black scale-105' : 'border-transparent opacity-60'}`}>
            {item.type === 'image' ? <SafeImage src={item.url} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gray-900 flex items-center justify-center text-white"><PlayCircle className="w-8 h-8"/></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

const HomeAdSection: React.FC<{ config: HomeAdSectionConfig; lang: Language }> = ({ config, lang }) => {
  if (!config.enabled) return null;

  const alignmentClasses = {
    start: 'text-start items-start',
    center: 'text-center items-center',
    end: 'text-end items-end',
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    if (config.scrollTarget === 'products') {
      e.preventDefault();
      const targetId = 'store-products';
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } 
  };

  const btnRadiusClass = config.buttonRadius === 'full' ? 'rounded-full' : config.buttonRadius === 'md' ? 'rounded-2xl' : 'rounded-none';

  return (
    <section
      style={{ backgroundColor: config.backgroundColor, color: config.textColor }}
      className="py-16 md:py-24 px-6 overflow-hidden"
    >
      <div className={`container mx-auto flex flex-col lg:flex-row items-center gap-12 ${config.alignment === 'end' ? 'lg:flex-row-reverse' : ''}`}>
        <div className={`flex-1 flex flex-col gap-6 ${alignmentClasses[config.alignment]}`}>
          <div className="space-y-2">
            <span className="text-sm font-black uppercase tracking-widest opacity-60">
              {config.subtitle[lang]}
            </span>
            <h2 className="text-4xl md:text-6xl font-black leading-tight">
              {config.title[lang]}
            </h2>
          </div>
          <p className="text-lg md:text-xl font-bold opacity-80 leading-relaxed max-w-xl">
            {config.description[lang]}
          </p>
          {config.buttonEnabled && (
            <a
              href={config.buttonLink}
              target={config.scrollTarget === 'none' ? '_blank' : undefined}
              rel={config.scrollTarget === 'none' ? 'noopener noreferrer' : undefined}
              onClick={handleCtaClick}
              style={{
                backgroundColor: config.buttonColor,
                color: config.buttonTextColor,
                fontSize: config.buttonFontSize || 18,
              }}
              className={`px-10 py-5 ${btnRadiusClass} font-black shadow-xl hover:scale-105 transition-all inline-flex items-center gap-2`}
            >
              {config.buttonText[lang]}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </a>
          )}
        </div>

        {config.mediaType !== 'none' && (
          <div className="flex-1 w-full max-w-2xl">
            {config.mediaType === 'image' ? (
              <SafeImage
                src={config.mediaUrl}
                alt=""
                className="w-full h-auto rounded-[2.5rem] shadow-2xl object-cover"
              />
            ) : (
              <video
                src={config.mediaUrl}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto rounded-[2.5rem] shadow-2xl object-cover"
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};

const App: React.FC = () => {
  const storeId = getStoreId();
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(`${storeId}_products`) || JSON.stringify(DEFAULT_PRODUCTS));
    } catch (e) {
      return DEFAULT_PRODUCTS;
    }
  });
  const [settings, setSettings] = useState<StoreSettings>(() => {
    try {
      return JSON.parse(localStorage.getItem(`${storeId}_settings`) || JSON.stringify(INITIAL_SETTINGS));
    } catch (e) {
      return INITIAL_SETTINGS;
    }
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(`${storeId}_orders`) || '[]');
    } catch (e) {
      return [];
    }
  });
  
  const [globalLang, setGlobalLang] = useState<Language>(() => {
    const saved = localStorage.getItem(`${storeId}_lang`) as Language;
    return saved || settings.defaultLanguage || 'ar';
  });

  const [activeTab, setActiveTab] = useState<'home' | 'admin' | 'product' | 'ads'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() => products.find(p => p.id === getProductIdFromUrl()) || products[0]);
  const [orderComplete, setOrderComplete] = useState(false);
  const [adminSection, setAdminSection] = useState<'dashboard' | 'orders' | 'products' | 'ads' | 'identity' | 'appearance' | 'regions' | 'notifications' | 'languages' | 'social' | 'orderSuccess' | 'profitCalc' | 'currency' | 'location' | 'footer'>('dashboard');
  const [notification, setNotification] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryState[]>([]);
  const [activeOrderNotification, setActiveOrderNotification] = useState<Order | null>(null);
  
  const pushHistory = (p: Product[], s: StoreSettings) => {
    setHistory(prev => [...prev, { products: p, settings: s }].slice(-20));
  };

  const undo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setProducts(last.products);
    setSettings(last.settings);
    setHistory(prev => prev.slice(0, -1));
  };

  const exportStore = () => {
    if (!ENABLE_DUPLICATE_STORE) return;
    const data = { products, settings };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${settings.storeName.replace(/\s+/g, '_')}_config.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setNotification(uiTranslations[globalLang].linkCopied);
    setTimeout(() => setNotification(null), 3000);
  };

  const importStore = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!ENABLE_DUPLICATE_STORE) return;
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target?.result as string);
          if (importedData.products && importedData.settings) {
            pushHistory(products, settings);
            setProducts(importedData.products);
            setSettings(importedData.settings);
            setNotification(uiTranslations[globalLang].duplicateSuccess);
            setTimeout(() => setNotification(null), 3000);
          }
        } catch (err) {
          alert('Error: Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const getPublicStoreLink = () => {
    return `${window.location.origin}${window.location.pathname}?s=${storeId}`;
  };

  const copyStoreLink = () => {
    if (!ENABLE_COPY_STORE_LINK) return;
    navigator.clipboard.writeText(getPublicStoreLink());
    setNotification(uiTranslations[globalLang].linkCopied);
    setTimeout(() => setNotification(null), 3000);
  };

  const copyLandingPageLink = (productId: string) => {
    const url = `${window.location.origin}${window.location.pathname}?s=${storeId}&p=${productId}`;
    navigator.clipboard.writeText(url);
    setNotification(uiTranslations[globalLang].linkCopied);
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    try {
      const sanitizedProducts = sanitizeForStorage(products);
      const sanitizedSettings = sanitizeForStorage(settings);
      
      localStorage.setItem(`${storeId}_products`, JSON.stringify(sanitizedProducts));
      localStorage.setItem(`${storeId}_settings`, JSON.stringify(sanitizedSettings));
      localStorage.setItem(`${storeId}_orders`, JSON.stringify(orders));
      localStorage.setItem(`${storeId}_lang`, globalLang);
    } catch (e) { }
  }, [products, settings, orders, globalLang, storeId]);

  const buttonStyleTag = useMemo(() => {
    const borderRadius = settings.buttonRadius === 'full' ? '999px' : settings.buttonRadius === 'md' ? '1.5rem' : '0px';
    const shadow = settings.buttonShadow ? '0 20px 25px -5px rgb(0 0 0 / 0.1)' : 'none';
    
    let css = `
      @keyframes pulse-btn { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
      @keyframes bounce-btn { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
      .btn-store {
        background-color: ${settings.buttonColor};
        color: ${settings.buttonTextColor};
        padding: 1.25rem 2.5rem;
        font-size: 1.125rem;
        border-radius: ${borderRadius};
        font-family: ${settings.fontFamily};
        font-weight: 900;
        box-shadow: ${shadow};
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        display: inline-flex; align-items: center; justify-content: center;
      }
      .btn-store:hover { background-color: ${settings.buttonHoverColor}; transform: scale(1.02); }
      
      body {
        font-family: ${settings.fontFamily};
        color: ${settings.textColor};
        background-color: ${settings.backgroundColor};
        font-size: ${settings.bodyFontSize}px;
      }
      h1, h2, h3, h4, h5, h6 {
        font-family: ${settings.headingFontFamily};
        color: ${settings.headingColor};
      }
      p {
        color: ${settings.paragraphColor};
      }
    `;
    
    products.forEach(p => {
      const c = p.orderButtonConfig;
      const tConfig = p.templateConfig;
      if (c || tConfig) {
        let pAnim = '';
        if (c?.animation === 'pulse') pAnim = 'animation: pulse-btn 2s infinite ease-in-out;';
        if (c?.animation === 'bounce') pAnim = 'animation: bounce-btn 1.5s infinite ease-in-out;';
        
        css += `
          .btn-product-${p.id} {
             background-color: ${c?.color || tConfig?.buttonColor || settings.buttonColor} !important;
             color: ${c?.textColor || tConfig?.buttonTextColor || settings.buttonTextColor} !important;
             border-radius: ${tConfig?.buttonRadius === 'full' ? '999px' : tConfig?.buttonRadius === 'md' ? '1.5rem' : settings.buttonRadius === 'full' ? '999px' : '0px'} !important;
             ${pAnim}
          }
        `;
      }
    });
    return css;
  }, [settings, products]);

  const LanguageSwitcher = () => {
    const available = settings.enabledLanguages || ['ar', 'en', 'fr'];
    return (
      <div className="flex gap-1 p-1 bg-gray-50 rounded-2xl shadow-inner border border-gray-100">
        {available.map(l => (
          <button
            key={l}
            onClick={() => setGlobalLang(l)}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all uppercase ${globalLang === l ? 'bg-black text-white shadow-xl scale-105' : 'text-gray-400 hover:text-black'}`}
          >
            {l}
          </button>
        ))}
      </div>
    );
  };

  const LocationButton: React.FC<{ config?: LocationSettings; lang: Language }> = ({ config, lang }) => {
    if (!config || !config.enabled) return null;
    const t = uiTranslations[lang];
    const mapsUrl = config.url || 'https://maps.google.com';

    return (
      <div className="flex flex-wrap justify-center gap-4 py-6">
        <a 
          href={mapsUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            backgroundColor: config.buttonColor || '#FFFFFF', 
            color: config.buttonTextColor || '#000000',
            fontSize: config.fontSize ? `${config.fontSize}px` : '16px'
          }}
          className="px-8 py-5 border-4 border-black rounded-3xl font-black shadow-xl hover:scale-105 transition-all flex items-center gap-3 active:scale-95"
        >
          <MapPin className="w-6 h-6 text-red-500" />
          {config.label[lang] || t.myLocation}
        </a>
        {config.phoneEnabled && config.phoneNumber && (
          <a 
            href={`tel:${config.phoneNumber}`}
            className="px-8 py-5 bg-black text-white rounded-3xl font-black shadow-xl hover:scale-105 transition-all flex items-center gap-3 active:scale-95"
          >
            <Phone className="w-6 h-6 text-green-400" />
            {config.phoneNumber}
          </a>
        )}
      </div>
    );
  };

  const GlobalFooter = () => {
    const fs = settings.footerSettings;
    if (fs && fs.enabled === false) return null;

    const textAlignMap = { start: 'text-right', center: 'text-center', end: 'text-left' };
    const fontWeightMap = { normal: 'font-normal', medium: 'font-bold', bold: 'font-black' };
    const paddingMap = { sm: 'p-6', md: 'p-12', lg: 'p-20' };

    const paddingClass = typeof fs?.paddingY === 'string' ? paddingMap[fs.paddingY as keyof typeof paddingMap] : 'p-12';

    return (
      <footer 
        style={{ 
          backgroundColor: fs?.backgroundColor || settings.footerBackgroundColor,
          color: fs?.textColor || settings.textColor,
          fontSize: fs?.fontSize ? `${fs.fontSize}px` : undefined,
          position: fs?.isFixed ? 'fixed' : 'relative',
          bottom: fs?.isFixed ? 0 : undefined,
          width: fs?.isFixed ? '100%' : undefined,
          zIndex: fs?.isFixed ? 150 : undefined
        }} 
        className={`${paddingClass} ${textAlignMap[fs?.textAlign || 'center']} border-t border-gray-100 space-y-8 ${fs?.hasRoundedCorners ? 'rounded-t-[3rem]' : ''} ${fs?.hasShadow ? 'shadow-[0_-4px_20px_rgba(0,0,0,0.05)]' : ''}`}
      >
        <LocationButton config={settings.locationSettings} lang={globalLang} />
        
        {fs?.showSocialLinks !== false && (
          <div className="flex items-center justify-center gap-6">
            {(settings.socialLinks || []).filter(s => s.enabled && s.url).map(s => (
              <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-gray-50 text-gray-500 hover:scale-110 hover:text-black transition-all shadow-sm">
                <SocialIcon platform={s.platform} className="w-6 h-6" />
              </a>
            ))}
          </div>
        )}
        
        <div className={`opacity-80 flex flex-col items-center gap-4 ${fontWeightMap[fs?.fontWeight || 'bold']}`}>
          <div className="flex items-center gap-4 relative group">
            <p>{fs?.copyrightText?.[globalLang] || `© ${new Date().getFullYear()} ${settings.storeName}. All rights reserved.`}</p>
            
            {/* أداة تعديل اللون السريعة في التذييل */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <label className="cursor-pointer p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all border border-gray-200" title="تعديل لون النص">
                <Paintbrush className="w-4 h-4" />
                <input 
                  type="color" 
                  className="sr-only" 
                  value={fs?.textColor || settings.textColor}
                  onChange={(e) => setSettings({
                    ...settings, 
                    footerSettings: { ...settings.footerSettings!, textColor: e.target.value }
                  })}
                />
              </label>
              {(fs?.textColor || settings.textColor) !== INITIAL_SETTINGS.textColor && (
                <button 
                  onClick={() => setSettings({
                    ...settings, 
                    footerSettings: { ...settings.footerSettings!, textColor: undefined }
                  })}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all border border-gray-200 text-red-400"
                  title="إعادة اللون الافتراضي"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    );
  };

  const LandingPageWrapper = ({ product }: { product: Product }) => {
    const t = uiTranslations[globalLang];
    const [customer, setCustomer] = useState({ 
      name: '', phone: '', address: '', region: settings.regions[0]?.name || '', 
      deliveryType: product.freeDelivery ? 'free' : 'home' as 'home' | 'office' | 'free',
      quantity: 1,
      selectedSize: '',
      selectedColor: '',
      selectedColorName: ''
    });
    
    const calculateUnitPrice = (prod: Product, qty: number): number => {
      if (!prod.isQuantityDiscountEnabled || !prod.quantityDiscounts?.length) return prod.price;
      const tier = prod.quantityDiscounts.find(d => qty >= d.from && (d.to === null || qty <= d.to));
      if (!tier) return prod.price;
      if (tier.type === 'percentage') return prod.price * (1 - tier.value / 100);
      return tier.value;
    };

    const unitPrice = calculateUnitPrice(product, customer.quantity);
    const currentRegion = settings.regions.find(r => r.name === customer.region) || settings.regions[0];
    const isProductFreeForRegion = product.freeDelivery && (!product.freeDeliveryWilayas || product.freeDeliveryWilayas.length === 0 || product.freeDeliveryWilayas.includes(currentRegion.id));
    const isActuallyFree = isProductFreeForRegion || currentRegion.isFreeDelivery;
    const shipping = isActuallyFree ? 0 : (customer.deliveryType === 'home' ? (product.customHomeShippingPrice ?? currentRegion.shippingFee) : (product.customOfficeShippingPrice ?? currentRegion.officeFee));
    const totalPrice = (unitPrice * customer.quantity) + shipping;

    const config = product.templateConfig;
    const primaryColor = config?.primaryColor || settings.primaryColor;
    const scrollToCheckout = () => document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' });

    const relatedProducts = useMemo(() => {
      if (product.showAllRelated) return products.filter(p => p.id !== product.id);
      if (product.relatedProductIds?.length) return products.filter(p => product.relatedProductIds?.includes(p.id));
      return products.filter(p => p.id !== product.id).slice(0, 4);
    }, [product, products]);

    const handleOrderSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newOrder: Order = { 
        id: Math.random().toString(36).substr(2,6).toUpperCase(), 
        customerName: customer.name, 
        customerPhone: customer.phone, 
        address: customer.address, 
        region: customer.region, 
        deliveryType: isActuallyFree ? 'free' : customer.deliveryType, 
        productName: product.name[globalLang], 
        currency: product.currency, 
        quantity: customer.quantity,
        unitPrice: unitPrice,
        totalPrice, 
        status: 'new', 
        timestamp: Date.now(), 
        deliveryLogs: [],
        selectedSize: customer.selectedSize,
        selectedColor: customer.selectedColor,
        selectedColorName: customer.selectedColorName
      };
      setOrders([newOrder, ...orders]); 
      setOrderComplete(true); 
      if (settings.notificationEnabled) { 
        setActiveOrderNotification(newOrder); 
        if (settings.notificationSoundEnabled) playNotificationSound(settings.notificationVolume, settings.notificationSoundType); 
      }
    };

    return (
      <div className={`min-h-screen pb-0 ${globalLang === 'ar' ? 'rtl' : 'ltr'}`} style={{ backgroundColor: config?.backgroundColor || settings.backgroundColor, fontFamily: config?.titleFont || settings.fontFamily }}>
        <style>{buttonStyleTag}</style>
        <div className="bg-black text-white py-4 text-center font-black sticky top-0 z-[100] text-sm shadow-xl">{settings.announcementText}</div>
        
        <header style={{ backgroundColor: settings.headerBackgroundColor }} className="p-6 shadow-sm border-b border-gray-100 flex items-center justify-between">
           <div className={`flex items-center gap-4 flex-1 ${settings.logoAlignment === 'center' ? 'justify-center' : settings.logoAlignment === 'end' ? 'justify-end' : 'justify-start'}`}>
              {settings.logoUrl && <SafeImage src={settings.logoUrl} style={{ width: settings.logoImageWidth }} className="object-contain" />}
              <span className="font-black" style={{ color: primaryColor, fontSize: settings.logoFontSize }}>{settings.storeName}</span>
           </div>
           <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <button onClick={() => copyLandingPageLink(product.id)} className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:text-black transition-all">
                <Share2 className="w-5 h-5" />
              </button>
           </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
          <div className="space-y-6 text-center lg:text-start">
             <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {product.badges?.map(b => (
                  <div key={b} className="bg-red-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
                     {b === 'discount' ? 'تخفيض' : b === 'limited_discount' ? 'تخفيض محدود' : b === 'limited_quantity' ? 'كمية محدودة' : 'توصيل مجاني'}
                  </div>
                ))}
             </div>
             <h1 
               className="font-black leading-tight" 
               style={{ 
                 color: config?.headingColor || settings.headingColor, 
                 fontSize: config?.titleSize || settings.headingFontSize,
                 fontFamily: config?.titleFont || settings.headingFontFamily
               }}
             >
               {product.name[globalLang]}
             </h1>
             <div className="flex items-center gap-4 justify-center lg:justify-start">
               {product.oldPrice && <span className="text-2xl line-through opacity-40 font-black">{formatPrice(product.oldPrice, customer.region, settings, globalLang, product.currency)}</span>}
               <div className="text-4xl lg:text-6xl font-black" style={{ color: primaryColor }}>{formatPrice(product.price, customer.region, settings, globalLang, product.currency)}</div>
             </div>
          </div>

          <MediaGallery images={product.images} videoUrls={product.videoUrls} />

          <div className="grid lg:grid-cols-2 gap-12 items-start pt-12">
            <div className="space-y-10">
               <div className="space-y-6">
                 <h3 className="text-3xl font-black border-b-4 border-gray-100 pb-4 inline-block">الوصف</h3>
                 <p 
                   className="opacity-80 leading-relaxed font-bold whitespace-pre-wrap" 
                   style={{ 
                     color: config?.descColor || config?.textColor || settings.paragraphColor,
                     fontSize: config?.descSize || 20 
                   }}
                 >
                   {product.description[globalLang]}
                 </p>
               </div>

               {product.features[globalLang].length > 0 && (
                 <div className="space-y-6">
                    <h3 className="text-3xl font-black border-b-4 border-gray-100 pb-4 inline-block">{t.productFeatures}</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {product.features[globalLang].map((f, i) => (
                        <div key={i} className="flex items-start gap-4 bg-white/50 p-6 rounded-[2rem] border-2 border-white shadow-sm hover:shadow-md transition-all">
                           <CheckCircle2 className="w-8 h-8 text-green-500 shrink-0" />
                           <span className="font-bold" style={{ fontSize: config?.featureSize || 18, color: config?.featureColor || settings.textColor }}>{f}</span>
                        </div>
                      ))}
                    </div>
                 </div>
               )}
            </div>

            <div className="lg:sticky lg:top-32 bg-white rounded-[3rem] p-8 shadow-3xl border-4 border-gray-50 space-y-6 hidden lg:block">
               {product.isQuantityDiscountEnabled && product.quantityDiscounts?.length && (
                 <div className="bg-amber-50 p-6 rounded-3xl border-2 border-amber-100 space-y-3">
                    <h4 className="font-black text-amber-900 flex items-center gap-2"><Sparkles className="w-5 h-5"/> {t.quantityDiscountTitle}</h4>
                    <div className="space-y-2">
                       {product.quantityDiscounts.map(d => (
                         <div key={d.id} className={`flex justify-between items-center p-3 rounded-xl font-bold text-sm ${customer.quantity >= d.from && (d.to === null || customer.quantity <= d.to) ? 'bg-amber-200 text-amber-900' : 'bg-white/50 text-amber-400'}`}>
                            <span>{d.from}{d.to ? ` - ${d.to}` : '+'} قطع</span>
                            <span>{d.type === 'percentage' ? `-${d.value}%` : `${formatPrice(d.value, customer.region, settings, globalLang, product.currency)}`}</span>
                         </div>
                       ))}
                    </div>
                 </div>
               )}

               <div className="text-center space-y-2">
                  <p className="text-gray-400 font-bold">جاهز للطلب؟</p>
                  <h4 className="text-2xl font-black">{product.name[globalLang]}</h4>
               </div>
               
               <button onClick={scrollToCheckout} className={`btn-store btn-product-${product.id} w-full py-8 text-2xl`}>
                 {product.orderButtonConfig?.text?.[globalLang] || settings.buttonText}
               </button>
               <div className="flex items-center justify-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-tighter">
                  <ShieldCheck className="text-green-500" /> {t.safePayment}
               </div>
            </div>
          </div>
        </main>

        <div id="checkout" className="max-w-4xl mx-auto px-6 mt-24 pb-24 scroll-mt-24">
          <div className="space-y-10">
            <div className="text-center space-y-2">
               <h2 className="text-4xl md:text-5xl font-black" style={{ color: config?.headingColor || settings.headingColor }}>{t.checkoutTitle}</h2>
               <p className="text-gray-400 font-bold">{t.checkoutSub}</p>
            </div>
            
            <UnifiedOrderPanel 
              product={product}
              lang={globalLang}
              settings={settings}
              customer={customer}
              setCustomer={setCustomer}
              unitPrice={unitPrice}
              currentRegion={currentRegion}
              isActuallyFree={isActuallyFree}
              totalPrice={totalPrice}
              onOrderSubmit={handleOrderSubmit}
            />
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="max-w-6xl mx-auto px-6 py-24 space-y-12">
             <h2 className="text-4xl font-black text-center" style={{ color: config?.headingColor || settings.headingColor }}>{t.relatedProducts}</h2>
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(p => (
                  <div key={p.id} onClick={() => { setSelectedProduct(p); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="bg-white rounded-[2.5rem] p-5 shadow-xl border-2 border-gray-50 cursor-pointer hover:scale-105 transition-transform group">
                     <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                        <SafeImage src={p.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                     </div>
                     <h4 className="font-black text-center line-clamp-1">{p.name[globalLang]}</h4>
                     <div className="text-xl font-black text-center mt-2" style={{ color: settings.primaryColor }}>{formatPrice(p.price, customer.region, settings, globalLang, p.currency)}</div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {settings.isMobileStickyEnabled !== false && (
          <div className="fixed bottom-6 left-6 right-6 z-[200] lg:hidden animate-in slide-in-from-bottom-20 duration-500">
            <button 
              onClick={scrollToCheckout} 
              className={`btn-store btn-product-${product.id} w-full py-6 text-xl shadow-2xl flex items-center justify-center gap-3`}
            >
              <ShoppingCart className="w-6 h-6" />
              {product.orderButtonConfig?.text?.[globalLang] || settings.buttonText}
            </button>
          </div>
        )}

        <GlobalFooter />
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${globalLang === 'ar' ? 'rtl' : 'ltr'} bg-[#FAFAFA]`}>
      <style>{buttonStyleTag}</style>
      
      {notification && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[1000] animate-in slide-in-from-top-10">
           <div className="bg-black text-white px-10 py-5 rounded-full font-black shadow-3xl flex items-center gap-4">
              <CheckCircle className="text-green-400" /> {notification}
           </div>
        </div>
      )}

      {activeOrderNotification && (
        <NewOrderToast 
          order={activeOrderNotification} 
          lang={globalLang} 
          onDismiss={() => setActiveOrderNotification(null)} 
          onView={() => { setAdminSection('orders'); setActiveTab('admin'); setActiveOrderNotification(null); }}
          position={settings.notificationPosition}
        />
      )}

      <header className="bg-white border-b border-gray-100 p-4 md:p-6 flex items-center justify-between sticky top-0 z-50 shadow-sm">
         <div onClick={() => setActiveTab('home')} className="cursor-pointer flex items-center gap-4 flex-1">
            {settings.logoUrl && <SafeImage src={settings.logoUrl} style={{ width: settings.logoImageWidth }} className="object-contain" />}
            <span className="font-black" style={{ color: settings.primaryColor, fontSize: settings.logoFontSize }}>{settings.storeName}</span>
         </div>
         <div className="flex items-center gap-4">
            {activeTab === 'home' && <LanguageSwitcher />}
            {history.length > 0 && (
               <button onClick={undo} className="p-4 bg-gray-100 text-gray-600 rounded-2xl shadow-sm" title={uiTranslations[globalLang].undo}><RotateCcw className="w-5 h-5"/></button>
            )}
            <button onClick={() => setActiveTab('admin')} className="p-4 bg-black text-white rounded-2xl shadow-xl active:scale-90 transition-all">
               <Settings className="w-5 h-5" />
            </button>
         </div>
      </header>

      <main>
        {activeTab === 'home' && (
          <div className="space-y-0" id="store-home">
             <HomeAdSection config={settings.homeAdSection} lang={globalLang} />
             <div className="container mx-auto px-6 py-12" id="store-products">
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-10">
                {products.map(p => (
                  <div key={p.id} onClick={() => { setSelectedProduct(p); setActiveTab('product'); }} className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-black/5 transition-all cursor-pointer border-2 border-transparent hover:border-black/5 group">
                     <div className="aspect-square bg-gray-50 relative overflow-hidden">
                        <SafeImage src={p.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                     </div>
                     <div className="p-6 text-center space-y-2">
                      <h3 className="font-black text-base md:text-xl text-gray-800 line-clamp-1">{p.name[globalLang]}</h3>
                      <div className="text-xl md:text-3xl font-black" style={{ color: settings.primaryColor }}>{formatPrice(p.price, '', settings, globalLang, p.currency)}</div>
                     </div>
                  </div>
                ))}
              </div>
            </div>
            <GlobalFooter />
          </div>
        )}
        {activeTab === 'product' && selectedProduct && <LandingPageWrapper product={selectedProduct} />}
        {activeTab === 'admin' && (
          <div className="container mx-auto p-4 md:p-12">
            <div className="bg-white rounded-[3rem] lg:rounded-[4rem] shadow-3xl flex flex-col lg:flex-row overflow-hidden border-8 border-white min-h-[800px]">
              <div className="w-full lg:w-72 bg-gray-900 p-8 text-white space-y-3">
                 {[
                   { id: 'dashboard', label: uiTranslations[globalLang].dashboard, icon: PieChart },
                   { id: 'orders', label: uiTranslations[globalLang].orders, icon: ClipboardList },
                   { id: 'products', label: uiTranslations[globalLang].products, icon: Package },
                   { id: 'profitCalc', label: uiTranslations[globalLang].bdnProfit, icon: Calculator },
                   { id: 'currency', label: uiTranslations[globalLang].globalCurrency, icon: Coins },
                   { id: 'location', label: uiTranslations[globalLang].myLocation, icon: MapPin },
                   { id: 'footer', label: uiTranslations[globalLang].footerSettings, icon: Square },
                   { id: 'identity', label: uiTranslations[globalLang].identity, icon: Building },
                   { id: 'appearance', label: uiTranslations[globalLang].appearance, icon: Palette },
                   { id: 'notifications', label: uiTranslations[globalLang].notifications, icon: BellIcon },
                   { id: 'orderSuccess', label: uiTranslations[globalLang].orderSuccessSettings, icon: BadgeCheck },
                   { id: 'languages', label: uiTranslations[globalLang].languages, icon: Globe },
                   { id: 'social', label: uiTranslations[globalLang].socialMedia, icon: MessageCircle },
                   { id: 'ads', label: uiTranslations[globalLang].ads, icon: Megaphone },
                   { id: 'regions', label: uiTranslations[globalLang].regions, icon: MapIcon }
                 ].map(s => (
                   <button key={s.id} onClick={() => setAdminSection(s.id as any)} className={`w-full text-right p-5 rounded-2xl font-black transition-all flex items-center gap-4 ${adminSection === s.id ? 'bg-white text-black scale-105 shadow-2xl' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                     <s.icon className="w-6 h-6" /> {s.label}
                   </button>
                 ))}
              </div>
              <div className="flex-1 p-6 md:p-10 overflow-y-auto max-h-[1000px] no-scrollbar">
                {adminSection === 'dashboard' && <DashboardStats orders={orders} primaryColor={settings.primaryColor} onCopyLink={ENABLE_COPY_STORE_LINK ? copyStoreLink : undefined} publicLink={ENABLE_COPY_STORE_LINK ? getPublicStoreLink() : undefined} lang={globalLang} settings={settings} />}
                
                {adminSection === 'orders' && <OrderManager orders={orders} companies={settings.deliveryCompanies} onUpdateStatus={(id, status) => { setOrders(orders.map(o => o.id === id ? {...o, status} : o)); }} onDelete={(id) => { setOrders(orders.filter(o => o.id !== id)); }} lang={globalLang} onAssignCompany={() => {}} settings={settings} />}
                
                {adminSection === 'products' && <ProductManager products={products} regions={settings.regions} onUpdate={(p) => { pushHistory(products, settings); setProducts(p); }} lang={globalLang} storeId={storeId} settings={settings} />}
                
                {adminSection === 'regions' && <WilayaManagerModule regions={settings.regions} onUpdate={(r) => { pushHistory(products, settings); setSettings({...settings, regions: r}); }} />}

                {adminSection === 'profitCalc' && <CalculatorModule lang={globalLang} settings={settings} />}

                {adminSection === 'footer' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].footerSettings}</h2>
                     <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
                           <div className="space-y-1">
                              <h4 className="font-black text-xl">{uiTranslations[globalLang].footerEnabled}</h4>
                              <p className="text-xs text-gray-400 font-bold">تخصيص كامل لواجهة أسفل المتجر</p>
                           </div>
                           <button 
                             onClick={() => setSettings({...settings, footerSettings: { ...settings.footerSettings!, enabled: !settings.footerSettings?.enabled }})} 
                             className={`w-16 h-8 rounded-full transition-all relative ${settings.footerSettings?.enabled ? 'bg-green-500' : 'bg-gray-300'}`}
                           >
                              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.footerSettings?.enabled ? (globalLang === 'ar' ? 'right-9' : 'left-9') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                           </button>
                        </div>

                        {settings.footerSettings?.enabled && (
                          <div className="space-y-10 animate-in slide-in-from-top-4">
                             <div className="space-y-4">
                                <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerTextLabel} (AR)</label>
                                <input 
                                  className={inputBaseClasses} 
                                  value={settings.footerSettings.copyrightText.ar} 
                                  onChange={e => setSettings({...settings, footerSettings: {...settings.footerSettings!, copyrightText: {...settings.footerSettings!.copyrightText, ar: e.target.value}}})}
                                />
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                   <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerBgColor}</label>
                                   <input 
                                     type="color" 
                                     className="w-full h-14 rounded-2xl cursor-pointer" 
                                     value={settings.footerSettings.backgroundColor || settings.footerBackgroundColor} 
                                     onChange={e => setSettings({...settings, footerSettings: {...settings.footerSettings!, backgroundColor: e.target.value}})}
                                   />
                                </div>
                                <div className="space-y-4">
                                   <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerTextColor}</label>
                                   <input 
                                     type="color" 
                                     className="w-full h-14 rounded-2xl cursor-pointer" 
                                     value={settings.footerSettings.textColor || settings.textColor} 
                                     onChange={e => setSettings({...settings, footerSettings: {...settings.footerSettings!, textColor: e.target.value}})}
                                   />
                                </div>
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="space-y-4">
                                   <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerFontSize} (px)</label>
                                   <input 
                                     type="range" min="10" max="24" className="w-full accent-black" 
                                     value={settings.footerSettings.fontSize} 
                                     onChange={e => setSettings({...settings, footerSettings: {...settings.footerSettings!, fontSize: parseInt(e.target.value)}})}
                                   />
                                </div>
                                <div className="space-y-4">
                                   <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerFontWeight}</label>
                                   <select 
                                     className={inputBaseClasses} 
                                     value={settings.footerSettings.fontWeight} 
                                     onChange={e => setSettings({...settings, footerSettings: {...settings.footerSettings!, fontWeight: e.target.value as any}})}
                                   >
                                      <option value="normal">عادي</option>
                                      <option value="medium">متوسط</option>
                                      <option value="bold">عريض</option>
                                   </select>
                                </div>
                                <div className="space-y-4">
                                   <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerTextAlign}</label>
                                   <div className="flex gap-2 p-1 bg-gray-50 rounded-2xl">
                                      {[
                                        { id: 'start', icon: AlignRight },
                                        { id: 'center', icon: AlignCenter },
                                        { id: 'end', icon: AlignLeft }
                                      ].map(align => (
                                        <button 
                                          key={align.id} 
                                          onClick={() => setSettings({...settings, footerSettings: {...settings.footerSettings!, textAlign: align.id as any}})}
                                          className={`flex-1 flex items-center justify-center py-3 rounded-xl transition-all ${settings.footerSettings?.textAlign === align.id ? 'bg-white text-black shadow-md' : 'text-gray-400'}`}
                                        >
                                          <align.icon className="w-5 h-5" />
                                        </button>
                                      ))}
                                   </div>
                                </div>
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                   <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].footerPadding}</label>
                                   <select 
                                     className={inputBaseClasses} 
                                     value={settings.footerSettings.paddingY} 
                                     onChange={e => setSettings({...settings, footerSettings: {...settings.footerSettings!, paddingY: e.target.value as any}})}
                                   >
                                      <option value="sm">صغير</option>
                                      <option value="md">متوسط</option>
                                      <option value="lg">كبير</option>
                                   </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                   <button 
                                     onClick={() => setSettings({...settings, footerSettings: {...settings.footerSettings!, hasRoundedCorners: !settings.footerSettings?.hasRoundedCorners}})}
                                     className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-4 font-black transition-all ${settings.footerSettings?.hasRoundedCorners ? 'border-black bg-black text-white' : 'border-gray-100 text-gray-400'}`}
                                   >
                                      <Square className="w-4 h-4" /> {uiTranslations[globalLang].footerRounded}
                                   </button>
                                   <button 
                                     onClick={() => setSettings({...settings, footerSettings: {...settings.footerSettings!, hasShadow: !settings.footerSettings?.hasShadow}})}
                                     className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-4 font-black transition-all ${settings.footerSettings?.hasShadow ? 'border-black bg-black text-white' : 'border-gray-100 text-gray-400'}`}
                                   >
                                      <Layers className="w-4 h-4" /> {uiTranslations[globalLang].footerShadow}
                                   </button>
                                </div>
                             </div>

                             <div className="flex items-center justify-between p-6 bg-black text-white rounded-3xl shadow-xl">
                                <div className="space-y-1">
                                   <h4 className="font-black text-lg">{uiTranslations[globalLang].footerFixed}</h4>
                                   <p className="text-[10px] text-white/40 font-bold">تثبيت التذييل في أسفل الشاشة دائماً</p>
                                </div>
                                <button 
                                  onClick={() => setSettings({...settings, footerSettings: { ...settings.footerSettings!, isFixed: !settings.footerSettings?.isFixed }})} 
                                  className={`w-14 h-7 rounded-full transition-all relative ${settings.footerSettings?.isFixed ? 'bg-green-500' : 'bg-white/10'}`}
                                >
                                   <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${settings.footerSettings?.isFixed ? (globalLang === 'ar' ? 'right-8' : 'left-8') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                                </button>
                             </div>
                          </div>
                        )}
                     </div>
                  </div>
                )}

                {adminSection === 'location' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].myLocation}</h2>
                     <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
                           <div className="space-y-1">
                              <h4 className="font-black text-xl">{uiTranslations[globalLang].locationEnabled}</h4>
                              <p className="text-xs text-gray-400 font-bold">إظهار رابط موقع المتجر للزبائن</p>
                           </div>
                           <button 
                             onClick={() => setSettings({...settings, locationSettings: { ...settings.locationSettings!, enabled: !settings.locationSettings?.enabled }})} 
                             className={`w-16 h-8 rounded-full transition-all relative ${settings.locationSettings?.enabled ? 'bg-green-500' : 'bg-gray-300'}`}
                           >
                              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.locationSettings?.enabled ? (globalLang === 'ar' ? 'right-9' : 'left-9') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                           </button>
                        </div>

                        {settings.locationSettings?.enabled && (
                          <div className="space-y-8 animate-in slide-in-from-top-4">
                             <div className="space-y-3">
                                <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].locationLinkLabel}</label>
                                <input 
                                  type="url"
                                  className={`${inputBaseClasses} ${!settings.locationSettings?.url.startsWith('https://') && settings.locationSettings?.url !== '' ? 'border-red-300' : ''}`} 
                                  value={settings.locationSettings?.url || ''} 
                                  onChange={e => setSettings({...settings, locationSettings: {...settings.locationSettings!, url: e.target.value}})}
                                  placeholder="https://maps.app.goo.gl/..."
                                />
                                {!settings.locationSettings?.url.startsWith('https://') && settings.locationSettings?.url !== '' && (
                                  <p className="text-red-500 text-[10px] font-bold flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {uiTranslations[globalLang].externalUrlError}
                                  </p>
                                )}
                             </div>

                             <div className="space-y-3">
                                <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].locationLabelTxt} (AR)</label>
                                <input 
                                  className={inputBaseClasses} 
                                  value={settings.locationSettings?.label.ar || ''} 
                                  onChange={e => setSettings({...settings, locationSettings: {...settings.locationSettings!, label: {...settings.locationSettings!.label, ar: e.target.value}}})}
                                />
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="space-y-2">
                                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].locationBtnColor}</label>
                                   <input type="color" className="w-full h-12 rounded-xl cursor-pointer" value={settings.locationSettings?.buttonColor || '#FFFFFF'} onChange={e => setSettings({...settings, locationSettings: {...settings.locationSettings!, buttonColor: e.target.value}})} />
                                </div>
                                <div className="space-y-2">
                                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].locationTxtColor}</label>
                                   <input type="color" className="w-full h-12 rounded-xl cursor-pointer" value={settings.locationSettings?.buttonTextColor || '#000000'} onChange={e => setSettings({...settings, locationSettings: {...settings.locationSettings!, buttonTextColor: e.target.value}})} />
                                </div>
                                <div className="space-y-2">
                                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].locationFontSize} (px)</label>
                                   <input type="range" min="12" max="32" className="w-full accent-black" value={settings.locationSettings?.fontSize || 16} onChange={e => setSettings({...settings, locationSettings: {...settings.locationSettings!, fontSize: parseInt(e.target.value)}})} />
                                </div>
                             </div>

                             <div className="p-8 bg-gray-50 rounded-[2.5rem] border-2 border-gray-100 space-y-6">
                                <div className="flex items-center justify-between">
                                   <div className="flex items-center gap-3">
                                      <Phone className="w-5 h-5 text-green-500" />
                                      <h4 className="font-black">{uiTranslations[globalLang].locationPhoneSwitch}</h4>
                                   </div>
                                   <button 
                                     onClick={() => setSettings({...settings, locationSettings: { ...settings.locationSettings!, phoneEnabled: !settings.locationSettings?.phoneEnabled }})} 
                                     className={`w-14 h-7 rounded-full transition-all relative ${settings.locationSettings?.phoneEnabled ? 'bg-green-500' : 'bg-gray-200'}`}
                                   >
                                      <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${settings.locationSettings?.phoneEnabled ? (globalLang === 'ar' ? 'right-8' : 'left-8') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                                   </button>
                                </div>
                                {settings.locationSettings?.phoneEnabled && (
                                  <input 
                                    className={inputBaseClasses} 
                                    value={settings.locationSettings?.phoneNumber || ''} 
                                    placeholder="0560 00 00 00"
                                    onChange={e => setSettings({...settings, locationSettings: {...settings.locationSettings!, phoneNumber: e.target.value}})}
                                  />
                                )}
                             </div>

                             <div className="pt-4">
                                <button 
                                  disabled={!settings.locationSettings?.url.startsWith('https://')}
                                  onClick={() => window.open(settings.locationSettings?.url, '_blank')}
                                  className="w-full bg-black text-white py-6 rounded-2xl font-black text-xl shadow-xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                   <ExternalLink className="w-6 h-6" /> {uiTranslations[globalLang].locationPreview}
                                </button>
                             </div>
                          </div>
                        )}
                     </div>
                  </div>
                )}

                {adminSection === 'currency' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].globalCurrency}</h2>
                     <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="space-y-3">
                              <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].currencyNameLabel}</label>
                              <input 
                                className={inputBaseClasses} 
                                value={settings.currencyName || ''} 
                                placeholder="مثلاً: ريال سعودي، دينار كويتي..."
                                onChange={e => setSettings({...settings, currencyName: e.target.value})}
                              />
                           </div>
                           <div className="space-y-3">
                              <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].currencySymbolLabel}</label>
                              <input 
                                className={`${inputBaseClasses} uppercase`} 
                                value={settings.globalCurrency || ''} 
                                placeholder="مثلاً: SAR, DZD, USD..."
                                onChange={e => setSettings({...settings, globalCurrency: e.target.value})}
                              />
                           </div>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-[2.5rem] border-2 border-dashed border-gray-200">
                           <div className="flex flex-col items-center gap-4">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].currencyPreviewLabel}</span>
                              <div className="text-4xl font-black text-black">
                                 {formatPrice(1500, '', settings, globalLang)}
                              </div>
                              <p className="text-[10px] text-gray-300 font-bold">هكذا سيظهر السعر في كامل المتجر</p>
                           </div>
                        </div>

                        <div className="flex gap-4">
                           <button 
                             onClick={() => {
                               setNotification('تم حفظ إعدادات العملة بنجاح');
                               setTimeout(() => setNotification(null), 3000);
                             }} 
                             className="flex-1 bg-black text-white py-6 rounded-2xl font-black text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                           >
                              حفظ الإعدادات
                           </button>
                           <button 
                             onClick={() => setSettings({...settings, globalCurrency: 'دج', currencyName: 'دينار جزائري'})}
                             className="px-8 bg-gray-100 text-gray-400 py-6 rounded-2xl font-black text-sm hover:text-black transition-all"
                           >
                              {uiTranslations[globalLang].currencyReset}
                           </button>
                        </div>
                     </div>
                  </div>
                )}

                {adminSection === 'identity' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                    <h2 className="text-4xl font-black">{uiTranslations[globalLang].identity}</h2>
                    <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="space-y-4">
                          <label className="font-black text-lg">اسم المتجر</label>
                          <input value={settings.storeName} onChange={e => setSettings({...settings, storeName: e.target.value})} className={`${inputBaseClasses} input-white`} />
                        </div>
                        <div className="space-y-6">
                           <h4 className="font-black flex items-center gap-2"><ImageIcon className="w-5 h-5" /> شعار المتجر</h4>
                           <div className="flex flex-col md:flex-row items-center gap-10">
                              <div className="w-32 h-32 bg-gray-50 rounded-[2rem] border-4 border-dashed border-gray-100 flex items-center justify-center relative overflow-hidden group">
                                 {settings.logoUrl ? <SafeImage src={settings.logoUrl} className="w-full h-full object-contain" /> : <ImageIcon className="w-10 h-10 text-gray-200" />}
                                 <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white cursor-pointer transition-all">
                                    <CloudUpload />
                                    <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        const reader = new FileReader();
                                        reader.readAsDataURL(file);
                                        reader.onload = () => setSettings({...settings, logoUrl: reader.result as string});
                                      }
                                    }} />
                                 </label>
                              </div>
                              <div className="flex-1 w-full space-y-6">
                                 <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 flex items-center gap-2"><Maximize2 className="w-3 h-3"/> عرض الشعار (px)</label>
                                    <input type="range" min="40" max="300" value={settings.logoImageWidth} onChange={e => setSettings({...settings, logoImageWidth: parseInt(e.target.value)})} className="w-full accent-black" />
                                 </div>
                                 <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 flex items-center gap-2"><Baseline className="w-3 h-3"/> حجم خط الاسم (px)</label>
                                    <input type="range" min="16" max="64" value={settings.logoFontSize} onChange={e => setSettings({...settings, logoFontSize: parseInt(e.target.value)})} className="w-full accent-black" />
                                 </div>
                              </div>
                           </div>
                        </div>
                    </div>
                  </div>
                )}

                {adminSection === 'appearance' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <div className="flex flex-wrap gap-4 justify-between items-center">
                        <h2 className="text-4xl font-black">{uiTranslations[globalLang].appearance}</h2>
                     </div>

                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                           <h4 className="text-2xl font-black flex items-center gap-2"><Palette className="w-6 h-6"/> لوحة الألوان</h4>
                           <div className="grid grid-cols-2 gap-8">
                              <div className="space-y-4">
                                 <label className="font-black text-sm">اللون الأساسي</label>
                                 <input type="color" value={settings.primaryColor} onChange={e => setSettings({...settings, primaryColor: e.target.value})} className="w-full h-16 rounded-2xl cursor-pointer" />
                              </div>
                              <div className="space-y-4">
                                 <label className="font-black text-sm">خلفية المتجر</label>
                                 <input type="color" value={settings.backgroundColor} onChange={e => setSettings({...settings, backgroundColor: e.target.value})} className="w-full h-16 rounded-2xl cursor-pointer" />
                              </div>
                              <div className="space-y-4">
                                 <label className="font-black text-sm">لون الزر</label>
                                 <input type="color" value={settings.buttonColor} onChange={e => setSettings({...settings, buttonColor: e.target.value})} className="w-full h-16 rounded-2xl cursor-pointer" />
                              </div>
                              <div className="space-y-4">
                                 <label className="font-black text-sm">لون نص الزر</label>
                                 <input type="color" value={settings.buttonTextColor} onChange={e => setSettings({...settings, buttonTextColor: e.target.value})} className="w-full h-16 rounded-2xl cursor-pointer" />
                              </div>
                           </div>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                           <h4 className="text-2xl font-black flex items-center gap-2"><Smartphone className="w-6 h-6"/> الجوال وتجربة المستخدم</h4>
                           <div className="space-y-6">
                              <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
                                 <div className="space-y-1">
                                    <h4 className="font-black text-lg">{uiTranslations[globalLang].mobileSticky}</h4>
                                    <p className="text-[10px] text-gray-400 font-bold">إظهار زر ثابت أسفل الشاشة في الجوال</p>
                                 </div>
                                 <button 
                                   onClick={() => setSettings({...settings, isMobileStickyEnabled: !settings.isMobileStickyEnabled})} 
                                   className={`w-14 h-7 rounded-full transition-all relative ${settings.isMobileStickyEnabled !== false ? 'bg-green-500' : 'bg-gray-300'}`}
                                 >
                                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${settings.isMobileStickyEnabled !== false ? (globalLang === 'ar' ? 'right-8' : 'left-8') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                )}
                
                {adminSection === 'orderSuccess' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].orderSuccessSettings}</h2>
                     <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
                           <div className="space-y-1">
                              <h4 className="font-black text-xl">تفعيل الرسالة المخصصة</h4>
                              <p className="text-xs text-gray-400 font-bold">إظهار نافذة منبثقة عند نجاح الطلب</p>
                           </div>
                           <button onClick={() => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, enabled: !settings.orderSuccessConfig.enabled}})} className={`w-16 h-8 rounded-full transition-all relative ${settings.orderSuccessConfig.enabled ? 'bg-green-500' : 'bg-gray-300'}`}>
                              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.orderSuccessConfig.enabled ? (globalLang === 'ar' ? 'right-9' : 'left-9') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                           </button>
                        </div>

                        {settings.orderSuccessConfig.enabled && (
                          <div className="space-y-10">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                   <label className="font-black text-sm">العنوان (AR)</label>
                                   <input className={inputBaseClasses} value={settings.orderSuccessConfig.title.ar} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, title: {...settings.orderSuccessConfig.title, ar: e.target.value}}})} />
                                </div>
                                <div className="space-y-2">
                                   <label className="font-black text-sm">الوصف (AR)</label>
                                   <textarea className={inputBaseClasses} value={settings.orderSuccessConfig.description.ar} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, description: {...settings.orderSuccessConfig.description, ar: e.target.value}}})} />
                                </div>
                                <div className="space-y-2">
                                   <label className="font-black text-sm">لون الخلفية</label>
                                   <input type="color" className="w-full h-14 rounded-xl cursor-pointer" value={settings.orderSuccessConfig.backgroundColor} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, backgroundColor: e.target.value}})} />
                                </div>
                                <div className="space-y-2">
                                   <label className="font-black text-sm">لون النص</label>
                                   <input type="color" className="w-full h-14 rounded-xl cursor-pointer" value={settings.orderSuccessConfig.textColor} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, textColor: e.target.value}})} />
                                </div>
                                <div className="space-y-2">
                                   <label className="font-black text-sm">حجم العنوان</label>
                                   <input type="range" min="16" max="64" value={settings.orderSuccessConfig.fontSizeTitle} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, fontSizeTitle: parseInt(e.target.value)}})} className="w-full accent-black" />
                                 </div>
                                 <div className="space-y-2">
                                   <label className="font-black text-sm">نوع الأيقونة</label>
                                   <select className={inputBaseClasses} value={settings.orderSuccessConfig.iconType} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, iconType: e.target.value as any}})}>
                                      <option value="check">علامة صح ✔</option>
                                      <option value="party">احتفال 🎉</option>
                                      <option value="rocket">صاروخ 🚀</option>
                                      <option value="heart">قلب ❤</option>
                                      <option value="none">بدون أيقونة</option>
                                   </select>
                                </div>
                                <div className="space-y-2">
                                   <label className="font-black text-sm">مكان الظهور</label>
                                   <select className={inputBaseClasses} value={settings.orderSuccessConfig.position} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, position: e.target.value as any}})}>
                                      <option value="center">الوسط</option>
                                      <option value="top">الأعلى</option>
                                      <option value="bottom">الأسفل</option>
                                   </select>
                                </div>
                                <div className="space-y-2">
                                   <label className="font-black text-sm">مدة البقاء (ثواني)</label>
                                   <input type="number" placeholder="0 للبقاء دائماً" className={inputBaseClasses} value={settings.orderSuccessConfig.duration} onChange={e => setSettings({...settings, orderSuccessConfig: {...settings.orderSuccessConfig, duration: parseInt(e.target.value)}})} />
                                </div>
                             </div>
                          </div>
                        )}
                     </div>
                  </div>
                )}
                
                {adminSection === 'notifications' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].notificationSettings}</h2>
                     <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
                           <div className="space-y-1">
                              <h4 className="font-black text-xl">تفعيل التنبيهات المرئية</h4>
                              <p className="text-xs text-gray-400 font-bold">إظهار نافذة منبثقة عند استلام طلبية جديدة</p>
                           </div>
                           <button onClick={() => setSettings({...settings, notificationEnabled: !settings.notificationEnabled})} className={`w-16 h-8 rounded-full transition-all relative ${settings.notificationEnabled ? 'bg-green-500' : 'bg-gray-300'}`}>
                              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.notificationEnabled ? (globalLang === 'ar' ? 'right-9' : 'left-9') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                           </button>
                        </div>

                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl">
                           <div className="space-y-1">
                              <h4 className="font-black text-xl">تفعيل صوت التنبيه</h4>
                              <p className="text-xs text-gray-400 font-bold">تشغيل صوت رنين عند الطلب</p>
                           </div>
                           <button onClick={() => setSettings({...settings, notificationSoundEnabled: !settings.notificationSoundEnabled})} className={`w-16 h-8 rounded-full transition-all relative ${settings.notificationSoundEnabled ? 'bg-green-500' : 'bg-gray-300'}`}>
                              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.notificationSoundEnabled ? (globalLang === 'ar' ? 'right-9' : 'left-9') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                           </button>
                        </div>

                        <div className="space-y-4">
                           <label className="font-black flex items-center gap-2"><Music className="w-5 h-5"/> نوع الصوت</label>
                           <div className="grid grid-cols-3 gap-4">
                              {['cash', 'ring', 'alert'].map(s => (
                                <button key={s} onClick={() => setSettings({...settings, notificationSoundType: s as any})} className={`p-4 rounded-xl border-4 font-black transition-all capitalize ${settings.notificationSoundType === s ? 'border-black bg-black text-white' : 'bg-gray-50 border-transparent text-gray-400'}`}>
                                  {s}
                                </button>
                              ))}
                           </div>
                        </div>

                        {settings.notificationSoundEnabled && (
                          <div className="space-y-4">
                             <label className="font-black flex items-center gap-2"><Volume2 className="w-5 h-5"/> مستوى الصوت</label>
                             <input type="range" min="0" max="1" step="0.1" value={settings.notificationVolume} onChange={e => setSettings({...settings, notificationVolume: parseFloat(e.target.value)})} className="w-full accent-black h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer" />
                          </div>
                        )}

                        <div className="space-y-4">
                           <label className="font-black flex items-center gap-2"><BoxSelect className="w-5 h-5" /> مكان ظهور التنبيه</label>
                           <div className="grid grid-cols-3 gap-4">
                              {[
                                { id: 'top-left', label: 'يسار' },
                                { id: 'top-center', label: 'وسط' },
                                { id: 'top-right', label: 'يمين' }
                              ].map(pos => (
                                <button key={pos.id} onClick={() => setSettings({...settings, notificationPosition: pos.id as any})} className={`p-4 rounded-xl border-4 font-black transition-all ${settings.notificationPosition === pos.id ? 'border-black bg-black text-white' : 'bg-gray-50 border-transparent text-gray-400'}`}>
                                  {pos.label}
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>
                )}

                {adminSection === 'social' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].socialMedia}</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {(settings.socialLinks || []).map((social, idx) => (
                          <div key={social.id} className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-50 space-y-6 shadow-sm">
                            <div className="flex items-center justify-between">
                               <div className="flex items-center gap-4">
                                  <div className="p-4 bg-gray-50 rounded-2xl text-black">
                                     <SocialIcon platform={social.platform} />
                                  </div>
                                  <h4 className="font-black text-xl capitalize">{social.platform}</h4>
                               </div>
                               <button 
                                 onClick={() => {
                                   const updated = [...settings.socialLinks];
                                   updated[idx] = { ...social, enabled: !social.enabled };
                                   setSettings({ ...settings, socialLinks: updated });
                                 }}
                                 className={`w-14 h-7 rounded-full transition-all relative ${social.enabled ? 'bg-green-500' : 'bg-gray-200'}`}
                               >
                                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${social.enabled ? (globalLang === 'ar' ? 'right-8' : 'left-8') : (globalLang === 'ar' ? 'right-1' : 'left-1')}`} />
                               </button>
                            </div>
                            {social.enabled && (
                              <div className="space-y-2">
                                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{uiTranslations[globalLang].socialLinkPlaceholder}</label>
                                 <input 
                                   className={inputBaseClasses} 
                                   value={social.url} 
                                   placeholder="https://..."
                                   onChange={e => {
                                     const updated = [...settings.socialLinks];
                                     updated[idx] = { ...social, url: e.target.value };
                                     setSettings({ ...settings, socialLinks: updated });
                                   }}
                                 />
                              </div>
                            )}
                          </div>
                        ))}
                     </div>
                  </div>
                )}

                {adminSection === 'ads' && (
                  <div className="space-y-10 animate-in fade-in duration-500">
                    <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-8 shadow-sm">
                       <div className="flex justify-between items-center">
                          <h2 className="text-3xl font-black">{uiTranslations[globalLang].homeAdSection}</h2>
                          <button 
                            onClick={() => {
                              pushHistory(products, settings);
                              setSettings({...settings, homeAdSection: {...settings.homeAdSection, enabled: !settings.homeAdSection.enabled}});
                            }}
                            className={`px-6 py-3 rounded-2xl font-black transition-all ${settings.homeAdSection.enabled ? 'bg-green-500' : 'bg-gray-100 text-gray-400'}`}
                          >
                            {settings.homeAdSection.enabled ? 'مفعل' : 'معطل'}
                          </button>
                       </div>
                       
                       {settings.homeAdSection.enabled && (
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                               <label className="font-black">العنوان (AR)</label>
                               <input className={`${inputBaseClasses} input-white`} value={settings.homeAdSection.title.ar} onChange={e => {
                                 setSettings({...settings, homeAdSection: {...settings.homeAdSection, title: {...settings.homeAdSection.title, ar: e.target.value}}});
                               }} />
                            </div>
                            <div className="space-y-4">
                               <label className="font-black">الوصف (AR)</label>
                               <textarea className={`${inputBaseClasses} input-white`} value={settings.homeAdSection.description.ar} onChange={e => {
                                 setSettings({...settings, homeAdSection: {...settings.homeAdSection, description: {...settings.homeAdSection.description, ar: e.target.value}}});
                               }} />
                            </div>
                            <div className="space-y-4">
                               <label className="font-black">لون خلفية الإعلان</label>
                               <input type="color" className="w-full h-14 rounded-xl cursor-pointer" value={settings.homeAdSection.backgroundColor} onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, backgroundColor: e.target.value}})} />
                            </div>
                            <div className="space-y-4">
                               <label className="font-black">نوع الميديا</label>
                               <select className={`${inputBaseClasses} input-white`} value={settings.homeAdSection.mediaType} onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, mediaType: e.target.value as any}})}>
                                  <option value="none">بدون</option>
                                  <option value="image">صورة</option>
                                  <option value="video">فيديو</option>
                               </select>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-3xl space-y-6 md:col-span-2">
                               <h4 className="font-black flex items-center gap-2"><MousePointerClick className="w-5 h-5"/> تخصيص زر "Call to Action"</h4>
                               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                  <div className="space-y-2">
                                    <label className="text-xs font-black">نص الزر (AR)</label>
                                    <input className={inputBaseClasses} value={settings.homeAdSection.buttonText.ar} onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, buttonText: {...settings.homeAdSection.buttonText, ar: e.target.value}}})} />
                                  </div>
                                  <div className="space-y-2">
                                    <label className="text-xs font-black">لون الزر</label>
                                    <input type="color" className="w-full h-14 rounded-xl" value={settings.homeAdSection.buttonColor} onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, buttonColor: e.target.value}})} />
                                  </div>
                                  <div className="space-y-2">
                                    <label className="text-xs font-black">{uiTranslations[globalLang].btnRadius}</label>
                                    <select className={inputBaseClasses} value={settings.homeAdSection.buttonRadius || 'full'} onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, buttonRadius: e.target.value as any}})}>
                                       <option value="none">مربع (None)</option>
                                       <option value="md">دائري خفيف (MD)</option>
                                       <option value="full">بيضاوي (Full)</option>
                                    </select>
                                  </div>
                               </div>

                               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div className="space-y-2">
                                    <label className="text-xs font-black">{uiTranslations[globalLang].scrollTarget}</label>
                                    <select 
                                      className={inputBaseClasses} 
                                      value={settings.homeAdSection.scrollTarget || 'none'} 
                                      onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, scrollTarget: e.target.value as any}})}
                                    >
                                       <option value="products">{uiTranslations[globalLang].scrollTargetProducts}</option>
                                       <option value="none">{uiTranslations[globalLang].scrollTargetNone}</option>
                                    </select>
                                  </div>
                                  <div className="space-y-2">
                                    <label className="text-xs font-black">{uiTranslations[globalLang].btnFontSize} (px)</label>
                                    <input type="range" min="12" max="32" className="w-full accent-black" value={settings.homeAdSection.buttonFontSize || 18} onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, buttonFontSize: parseInt(e.target.value)}})} />
                                  </div>
                               </div>

                               {settings.homeAdSection.scrollTarget === 'none' && (
                                 <div className="space-y-2 pt-4 border-t border-gray-200 animate-in slide-in-from-top-2">
                                    <label className="text-xs font-black flex items-center gap-2">
                                      <LinkIcon className="w-4 h-4" /> {uiTranslations[globalLang].externalUrlLabel}
                                    </label>
                                    <input 
                                      type="url"
                                      placeholder={uiTranslations[globalLang].externalUrlPlaceholder}
                                      className={`${inputBaseClasses} ${!settings.homeAdSection.buttonLink.startsWith('https://') && settings.homeAdSection.buttonLink !== '' ? 'border-red-300' : ''}`} 
                                      value={settings.homeAdSection.buttonLink} 
                                      onChange={e => setSettings({...settings, homeAdSection: {...settings.homeAdSection, buttonLink: e.target.value}})} 
                                    />
                                    {!settings.homeAdSection.buttonLink.startsWith('https://') && settings.homeAdSection.buttonLink !== '' && (
                                      <p className="text-red-500 text-[10px] font-bold flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" /> {uiTranslations[globalLang].externalUrlError}
                                      </p>
                                    )}
                                 </div>
                               )}
                            </div>

                            <div className="space-y-4 md:col-span-2">
                               <label className="font-black flex items-center gap-2 cursor-pointer bg-gray-100 p-6 rounded-3xl hover:bg-gray-200 transition-all">
                                  <Upload className="w-8 h-8" /> رفع ميديا (صورة أو فيديو)
                                  <input type="file" className="hidden" accept="image/*,video/*" onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const reader = new FileReader();
                                      reader.readAsDataURL(file);
                                      reader.onload = () => setSettings({...settings, homeAdSection: {...settings.homeAdSection, mediaUrl: reader.result as string}});
                                    }
                                  }} />
                                </label>
                            </div>
                         </div>
                       )}
                    </div>
                  </div>
                )}

                {adminSection === 'languages' && (
                  <div className="space-y-10 animate-in fade-in slide-in-from-top-10">
                     <h2 className="text-4xl font-black">{uiTranslations[globalLang].languages}</h2>
                     <div className="bg-white p-10 rounded-[3rem] border-2 border-gray-100 space-y-10 shadow-sm">
                        <div className="space-y-4">
                           <label className="font-black text-xl">{uiTranslations[globalLang].defaultLang}</label>
                           <select 
                             className={inputBaseClasses} 
                             value={settings.defaultLanguage} 
                             onChange={e => setSettings({...settings, defaultLanguage: e.target.value as Language})}
                           >
                             <option value="ar">Arabic (العربية)</option>
                             <option value="en">English (English)</option>
                             <option value="fr">French (Français)</option>
                           </select>
                        </div>
                        <div className="space-y-6">
                           <label className="font-black text-xl">{uiTranslations[globalLang].enabledLangs}</label>
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {['ar', 'en', 'fr'].map(langCode => (
                                <button
                                  key={langCode}
                                  onClick={() => {
                                    const current = settings.enabledLanguages || ['ar'];
                                    const updated = current.includes(langCode as Language)
                                      ? current.filter(l => l !== langCode && current.length > 1) 
                                      : [...current, langCode as Language];
                                    setSettings({...settings, enabledLanguages: updated});
                                  }}
                                  className={`p-6 rounded-3xl border-4 font-black transition-all flex items-center justify-between ${settings.enabledLanguages.includes(langCode as Language) ? 'border-black bg-black text-white' : 'border-gray-100 bg-gray-50 text-gray-300'}`}
                                >
                                  {langCode.toUpperCase()}
                                  {settings.enabledLanguages.includes(langCode as Language) ? <CheckCircle2 className="text-green-400" /> : <X className="text-gray-200" />}
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {orderComplete && <OrderSuccessModal config={settings.orderSuccessConfig} lang={globalLang} onClose={() => { setOrderComplete(false); setActiveTab('home'); }} />}
    </div>
  );
};

export default App;
