
import { Product, Region, StoreSettings, DeliveryCompany } from './types';

export const ALGERIAN_DELIVERY_COMPANIES: DeliveryCompany[] = [
  { id: 'y1', name: 'Yalidine Express', phone: '0560 00 00 00', region: 'الوطني', notes: 'توصيل سريع لكل الولايات' },
  { id: 'n1', name: 'Nord et Sud (N&S)', phone: '021 00 00 00', region: 'الجنوب والشمال', notes: 'متخصص في المناطق البعيدة' }
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: '1',
    name: {
      ar: 'سجادة الصلاة التعليمية الذكية للأطفال',
      en: 'Smart Educational Prayer Mat for Kids',
      fr: 'Tapis de Prière Éducatif Intelligent pour Enfants'
    },
    price: 4500,
    oldPrice: 5800,
    description: {
      ar: 'سجادة صلاة تفاعلية مبتكرة لتعليم الأطفال الصلاة بطريقة ممتعة وسهلة. تتميز بأزرار لمس حساسة وأصوات واضحة ترشد الطفل في كل خطوة من خطوات الصلاة.',
      en: 'An innovative interactive prayer mat to teach children prayer in a fun and easy way.',
      fr: 'Un tapis de prière interactif innovant pour enseigner la prière aux enfants.'
    },
    images: ['https://images.unsplash.com/photo-1590076215667-875d4ef2d97e?q=80&w=1000&auto=format&fit=crop'],
    videoUrls: [],
    features: {
      ar: ['تعليم الصلاة خطوة بخطوة', 'أصوات تفاعلية جذابة', 'مواد آمنة ومريحة'],
      en: ['Step-by-step learning', 'Interactive sounds', 'Safe materials'],
      fr: ['Apprentissage étape par étape', 'Sons interactifs', 'Matériaux sûrs']
    },
    badges: ['discount', 'limited_quantity'],
    category: 'تعليم',
    stock: 25,
    manageStock: true,
    freeDelivery: false,
    allowHomeDelivery: true,
    allowOfficeDelivery: true,
    landingPageTemplate: 'classic',
    orderButtonConfig: { animation: 'pulse', isSticky: true }
  }
];

export const ALGERIA_REGIONS: Region[] = [
  { id: '16', name: 'الجزائر العاصمة', shippingFee: 400, officeFee: 300 },
  { id: '31', name: 'وهران', shippingFee: 600, officeFee: 450 },
  { id: '19', name: 'سطيف', shippingFee: 600, officeFee: 400 },
  { id: '09', name: 'البليدة', shippingFee: 500, officeFee: 350 },
];

export const INITIAL_SETTINGS: StoreSettings = {
  storeName: 'ELECTRON PRO',
  logoUrl: '',
  logoFontSize: 24,
  logoImageWidth: 80,
  logoAlignment: 'start',
  headingFontSize: 32,
  bodyFontSize: 16,
  primaryColor: '#6BB42F',
  textColor: '#1A1A1A',
  headingColor: '#000000',
  paragraphColor: '#4B5563',
  buttonColor: '#6BB42F',
  buttonTextColor: '#FFFFFF',
  buttonHoverColor: '#5a9b27',
  buttonText: 'اطلب الآن - الدفع عند الاستلام',
  buttonSize: 'lg',
  buttonRadius: 'full',
  buttonShadow: true,
  fontFamily: "'Cairo', sans-serif",
  headingFontFamily: "'Cairo', sans-serif",
  backgroundColor: '#FAFAFA',
  headerBackgroundColor: '#FFFFFF',
  footerBackgroundColor: '#FFFFFF',
  backgroundType: 'color',
  backgroundValue: '#FAFAFA',
  announcementText: 'التوصيل متوفر ولن تدفع حتى يصلك المنتج لباب المنزل 🚚',
  sliderItems: [],
  regions: ALGERIA_REGIONS,
  deliveryCompanies: ALGERIAN_DELIVERY_COMPANIES,
  activePackage: 'pro',
  adsConfig: {
    enabled: true,
    backgroundColor: '#FFFFFF',
    fontFamily: "'Cairo', sans-serif",
    items: [
      {
        id: 'ad-1',
        type: 'text',
        content: 'تخفيضات الربيع الكبرى!',
        title: { ar: 'خصم 30%', en: '30% OFF', fr: '30% REDUCTION' },
        description: { ar: 'على جميع الأدوات التعليمية', en: 'On all educational tools', fr: 'Sur tous les outils educativos' },
        buttonText: { ar: 'تسوق الآن', en: 'Shop Now', fr: 'Acheter' },
        buttonLink: '#',
        order: 0
      }
    ]
  },
  homeAdSection: {
    enabled: true,
    backgroundColor: '#111827',
    textColor: '#FFFFFF',
    title: { ar: 'عرض الصيف الحصري!', en: 'Summer Exclusive Offer!', fr: 'Offre Été Exclusive!' },
    subtitle: { ar: 'اكتشف مجموعتنا الجديدة', en: 'Explore our new collection', fr: 'Explorez notre collection' },
    description: { ar: 'خصومات تصل إلى 50% على جميع المنتجات المختارة لفترة محدودة.', en: 'Discounts up to 50% on selected products for a limited time.', fr: 'Remises jusqu\'à 50% sur une sélection pour un temps limité.' },
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
    buttonEnabled: true,
    buttonText: { ar: 'اكتشف العروض', en: 'Explore Offers', fr: 'Découvrir' },
    buttonColor: '#6BB42F',
    buttonTextColor: '#FFFFFF',
    buttonLink: '#store-products',
    buttonRadius: 'full',
    buttonFontSize: 18,
    scrollTarget: 'products',
    alignment: 'center'
  },
  notificationEnabled: true,
  notificationSoundEnabled: true,
  notificationVolume: 0.5,
  notificationPosition: 'top-right',
  notificationSoundType: 'cash',
  enabledLanguages: ['ar', 'en', 'fr'],
  defaultLanguage: 'ar',
  socialLinks: [
    { id: 's1', platform: 'facebook', url: '', enabled: false },
    { id: 's2', platform: 'instagram', url: '', enabled: false },
    { id: 's3', platform: 'whatsapp', url: '', enabled: false },
    { id: 's4', platform: 'tiktok', url: '', enabled: false },
    { id: 's5', platform: 'snapchat', url: '', enabled: false },
    { id: 's6', platform: 'viber', url: '', enabled: false }
  ],
  orderSuccessConfig: {
    enabled: true,
    title: { ar: 'تم استلام طلبك بنجاح!', en: 'Order Received!', fr: 'Commande Reçue!' },
    description: { ar: 'سنتصل بك قريباً لتأكيد الطلب وشحنه إليك.', en: 'We will call you soon to confirm and ship your order.', fr: 'Nous vous appellerons bientôt pour confirmer et expédier.' },
    backgroundColor: '#FFFFFF',
    textColor: '#000000',
    fontSizeTitle: 32,
    fontSizeDesc: 18,
    fontFamily: "'Cairo', sans-serif",
    iconType: 'check',
    duration: 0,
    position: 'center',
    overlayOpacity: 0.9,
    showButton: true,
    buttonText: { ar: 'العودة للتسوق', en: 'Back to Shop', fr: 'Boutique' }
  },
  countryCommissions: [],
  globalCurrency: 'دج',
  currencyName: 'دينار جزائري',
  isMobileStickyEnabled: true,
  locationSettings: {
    enabled: false,
    url: 'https://maps.google.com',
    label: { ar: '📍 موقعنا على الخريطة', en: '📍 Our Location on Map', fr: '📍 Notre Emplacement' },
    phoneEnabled: false,
    phoneNumber: '',
    buttonColor: '#FFFFFF',
    buttonTextColor: '#000000',
    fontSize: 16
  },
  footerSettings: {
    enabled: true,
    copyrightText: { 
      ar: `© ${new Date().getFullYear()} جميع الحقوق محفوظة لمتجر ELECTRON PRO`,
      en: `© ${new Date().getFullYear()} All rights reserved to ELECTRON PRO Store`,
      fr: `© ${new Date().getFullYear()} Tous droits réservés à ELECTRON PRO Store`
    },
    fontSize: 14,
    fontWeight: 'medium',
    textAlign: 'center',
    paddingY: 'md',
    showSocialLinks: true,
    hasRoundedCorners: false,
    hasShadow: false,
    isFixed: false
  }
};
