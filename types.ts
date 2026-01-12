
export type Language = 'ar' | 'en' | 'fr';

export type OrderStatus = 'new' | 'confirmed' | 'delivering' | 'completed' | 'cancelled';

export interface LocalizedString {
  ar: string;
  en: string;
  fr: string;
}

export interface LocalizedArray {
  ar: string[];
  en: string[];
  fr: string[];
}

export interface LocationSettings {
  enabled: boolean;
  url: string; // استبدال lat و lng برابط مباشر
  label: LocalizedString;
  phoneEnabled: boolean;
  phoneNumber: string;
  buttonColor?: string;
  buttonTextColor?: string;
  fontSize?: number;
}

export interface FooterSettings {
  enabled: boolean;
  copyrightText: LocalizedString;
  fontSize: number;
  fontWeight: 'normal' | 'medium' | 'bold';
  textAlign: 'start' | 'center' | 'end';
  backgroundColor?: string;
  textColor?: string;
  paddingY: 'sm' | 'md' | 'lg' | number;
  showSocialLinks: boolean;
  hasRoundedCorners: boolean;
  hasShadow: boolean;
  isFixed: boolean;
}

export interface QuantityDiscount {
  id: string;
  from: number;
  to: number | null; // null means infinity
  type: 'percentage' | 'fixed_price';
  value: number;
}

export interface CountryCommission {
  id: string;
  countryName: string;
  type: 'fixed' | 'percentage';
  value: number;
  enabled: boolean;
}

export interface ProductColor {
  id: string;
  name: LocalizedString;
  hex: string;
}

export interface ProductSizesConfig {
  enabled: boolean;
  options: string[];
}

export interface ProductColorsConfig {
  enabled: boolean;
  options: ProductColor[];
}

export interface OrderSuccessConfig {
  enabled: boolean;
  title: LocalizedString;
  description: LocalizedString;
  backgroundColor: string;
  textColor: string;
  fontSizeTitle: number;
  fontSizeDesc: number;
  fontFamily: string;
  iconType: 'check' | 'party' | 'rocket' | 'heart' | 'none';
  duration: number; // 0 for persistent until manual close
  position: 'center' | 'top' | 'bottom';
  overlayOpacity: number;
  showButton: boolean;
  buttonText: LocalizedString;
}

export interface HomeAdSectionConfig {
  enabled: boolean;
  backgroundColor: string;
  textColor: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  mediaType: 'image' | 'video' | 'none';
  mediaUrl: string;
  buttonEnabled: boolean;
  buttonText: LocalizedString;
  buttonColor: string;
  buttonTextColor: string;
  buttonLink: string;
  buttonRadius?: 'none' | 'md' | 'full';
  buttonFontSize?: number;
  scrollTarget?: 'products' | 'none';
  alignment: 'start' | 'center' | 'end';
}

export interface TemplateConfig {
  primaryColor?: string;
  backgroundColor?: string;
  headingColor?: string;
  textColor?: string;
  fontFamily?: string;
  
  // Typography customization
  titleSize?: number;
  titleFont?: string;
  descSize?: number;
  descColor?: string;
  featureSize?: number;
  featureColor?: string;
  
  buttonColor?: string;
  buttonTextColor?: string;
  buttonRadius?: 'none' | 'md' | 'full';
  showCountdown?: boolean;
  offerText?: LocalizedString;
  scarcityText?: LocalizedString;
  faq?: { question: LocalizedString; answer: LocalizedString }[];
}

export interface AdItem {
  id: string;
  type: 'image' | 'video' | 'text';
  content: string;
  title?: LocalizedString;
  description?: LocalizedString;
  buttonText?: LocalizedString;
  buttonLink?: string;
  order?: number;
}

export interface AdsPageConfig {
  enabled: boolean;
  backgroundColor: string;
  fontFamily: string;
  items: AdItem[];
}

export interface FeatureDetail {
  id: string;
  icon: string;
  title: LocalizedString;
  description: LocalizedString;
}

export interface OrderButtonConfig {
  text?: LocalizedString;
  color?: string;
  hoverColor?: string;
  textColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  radius?: 'none' | 'md' | 'full';
  animation?: 'none' | 'pulse' | 'bounce' | 'glow';
  shadow?: boolean;
  alignment?: 'start' | 'center' | 'end';
  isSticky?: boolean;
}

export type LandingTemplateType = 'minimal' | 'classic' | 'conversion' | 'long_sales';

export interface Product {
  id: string;
  name: LocalizedString;
  price: number;
  oldPrice?: number;
  currency?: string; 
  description: LocalizedString;
  images: string[];
  videoUrls?: string[];
  features: LocalizedArray;
  featureDetails?: FeatureDetail[];
  badges: ('discount' | 'limited_discount' | 'limited_quantity' | 'free_delivery')[];
  category: string;
  stock: number;
  manageStock: boolean;
  freeDelivery: boolean;
  freeDeliveryWilayas?: string[];
  allowHomeDelivery: boolean;
  allowOfficeDelivery: boolean;
  customHomeShippingPrice?: number;
  customOfficeShippingPrice?: number;
  landingPageTemplate: LandingTemplateType;
  templateConfig?: TemplateConfig;
  orderButtonConfig?: OrderButtonConfig;
  relatedProductIds?: string[];
  showAllRelated?: boolean;
  quantityDiscounts?: QuantityDiscount[];
  isQuantityDiscountEnabled?: boolean;
  sizes?: ProductSizesConfig;
  colors?: ProductColorsConfig;
}

export interface Region {
  id: string;
  name: string;
  shippingFee: number;
  officeFee: number;
  isFreeDelivery?: boolean;
}

export interface SliderItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  subtitle: string;
  enabled: boolean;
  titleSize: number;
  subtitleSize: number;
  titleColor: string;
  subtitleColor: string;
  alignment: 'start' | 'center' | 'end';
  overlayColor: string;
  overlayOpacity: number;
}

export interface DeliveryCompany {
  id: string;
  name: string;
  phone: string;
  region: string;
  notes: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  region: string;
  deliveryType: 'home' | 'office' | 'free';
  productName: string;
  currency?: string; 
  quantity?: number;
  unitPrice?: number;
  totalPrice: number;
  status: OrderStatus;
  timestamp: number;
  deliveryLogs: any[];
  selectedSize?: string;
  selectedColor?: string;
  selectedColorName?: string;
}

export interface SocialLink {
  id: string;
  platform: 'facebook' | 'instagram' | 'whatsapp' | 'tiktok' | 'snapchat' | 'viber';
  url: string;
  enabled: boolean;
}

export interface StoreSettings {
  storeName: string;
  logoUrl: string;
  logoFontSize: number;
  logoImageWidth: number;
  logoAlignment: 'start' | 'center' | 'end';
  headingFontSize: number;
  bodyFontSize: number;
  primaryColor: string;
  textColor: string;
  headingColor: string;
  paragraphColor: string;
  buttonColor: string;
  buttonTextColor: string;
  buttonHoverColor: string;
  buttonText: string;
  buttonSize: 'sm' | 'md' | 'lg' | 'xl';
  buttonRadius: 'none' | 'md' | 'full';
  buttonShadow: boolean;
  fontFamily: string;
  headingFontFamily: string;
  backgroundColor: string;
  headerBackgroundColor: string;
  footerBackgroundColor: string;
  backgroundType: 'color' | 'image' | 'video';
  backgroundValue: string;
  sliderItems: SliderItem[];
  regions: Region[];
  deliveryCompanies: DeliveryCompany[];
  activePackage: 'starter' | 'pro' | 'business';
  announcementText: string;
  adsConfig: AdsPageConfig;
  homeAdSection: HomeAdSectionConfig;
  notificationEnabled: boolean;
  notificationSoundEnabled: boolean;
  notificationVolume: number;
  notificationPosition: 'top-right' | 'top-center' | 'top-left';
  notificationSoundType: 'cash' | 'ring' | 'alert';
  enabledLanguages: Language[];
  defaultLanguage: Language;
  socialLinks: SocialLink[];
  orderSuccessConfig: OrderSuccessConfig;
  countryCommissions?: CountryCommission[];
  globalCurrency?: string;
  currencyName?: string;
  isMobileStickyEnabled?: boolean;
  locationSettings?: LocationSettings;
  footerSettings?: FooterSettings;
}

export interface HistoryState {
  products: Product[];
  settings: StoreSettings;
}

// BDN Profit Calculator Types
export interface CalcProduct {
  id: string;
  name: string;
  purchasePrice: number;
  shippingCost: number;
  adCost: number;
  commissionType: 'fixed' | 'percentage';
  commissionValue: number;
  sellingPrice: number;
  isCOD: boolean;
  deliveryRate: number; // 0 to 100
  notes: string;
  isFavorite: boolean;
  timestamp: number;
}
