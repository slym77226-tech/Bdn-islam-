
import React, { useState } from 'react';
import { Search, Trash2, Phone, MapPin, Copy, Check, Truck, Filter, Home, Building, Package, Clock, Zap, Calendar, Hash, Tag, Scissors, Palette } from 'lucide-react';
import { Order, OrderStatus, DeliveryCompany, Language, StoreSettings } from './types';
import { formatPrice } from './App';

interface OrderManagerProps {
  orders: Order[];
  companies: DeliveryCompany[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
  onAssignCompany: (id: string, companyId: string) => void;
  onDelete: (id: string) => void;
  lang: Language;
  settings: StoreSettings;
}

const OrderManager: React.FC<OrderManagerProps> = ({ orders, onUpdateStatus, onDelete, settings, lang }) => {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');
  const [filterState, setFilterState] = useState('all');
  const [filterDate, setFilterDate] = useState('');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || o.status === filterStatus;
    const matchesState = filterState === 'all' || o.region === filterState;
    const matchesDate = !filterDate || new Date(o.timestamp).toISOString().split('T')[0] === filterDate;
    return matchesSearch && matchesStatus && matchesState && matchesDate;
  });

  const uniqueStates = Array.from(new Set(orders.map(o => o.region)));

  const copyOrderDetails = (order: Order) => {
    // استخدام العملة المحفوظة مع الطلب لضمان دقة البيانات المنسوخة
    const totalStr = formatPrice(order.totalPrice, order.region, settings, lang, order.currency);
    
    const variantInfo = `${order.selectedSize ? `\n📏 القياس: ${order.selectedSize}` : ''}${order.selectedColorName ? `\n🎨 اللون: ${order.selectedColorName}` : ''}`;
    const text = `🛒 طلب جديد #${order.id}\n👤 الزبون: ${order.customerName}\n📞 الهاتف: ${order.customerPhone}\n📍 الولاية: ${order.region}\n🏠 العنوان: ${order.address}\n📦 المنتج: ${order.productName}${variantInfo}\n🔢 الكمية: ${order.quantity || 1}\n🚚 التوصيل: ${order.deliveryType === 'home' ? 'للمنزل' : order.deliveryType === 'free' ? 'مجاني' : 'للمكتب'}\n💰 المجموع: ${totalStr}`;
    navigator.clipboard.writeText(text);
    setCopiedId(order.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-[3rem] shadow-xl border-4 border-white space-y-6">
        <div className="relative">
          <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
          <input 
            placeholder="ابحث بالاسم، الهاتف أو المعرف..." 
            className="w-full bg-gray-50 border-none p-6 pr-16 rounded-[2rem] font-bold text-lg outline-none focus:ring-4 focus:ring-black/5"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
             <label className="text-[10px] font-black text-gray-400 mr-4">الحالة</label>
             <select 
               className="bg-gray-100 p-4 rounded-2xl font-bold border-none outline-none"
               value={filterStatus}
               onChange={e => setFilterStatus(e.target.value as any)}
             >
               <option value="all">كل الحالات</option>
               <option value="new">جديدة</option>
               <option value="confirmed">مؤكدة</option>
               <option value="delivering">قيد التوصيل</option>
               <option value="completed">مكتملة</option>
               <option value="cancelled">ملغاة</option>
             </select>
          </div>
          <div className="flex flex-col gap-2">
             <label className="text-[10px] font-black text-gray-400 mr-4">الولاية</label>
             <select 
               className="bg-gray-100 p-4 rounded-2xl font-bold border-none outline-none"
               value={filterState}
               onChange={e => setFilterState(e.target.value)}
             >
               <option value="all">كل الولايات</option>
               {uniqueStates.map(s => <option key={s} value={s}>{s}</option>)}
             </select>
          </div>
          <div className="flex flex-col gap-2">
             <label className="text-[10px] font-black text-gray-400 mr-4">التاريخ</label>
             <div className="relative">
               <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
               <input 
                 type="date" 
                 className="w-full bg-gray-100 p-4 pl-12 rounded-2xl font-bold border-none outline-none"
                 value={filterDate}
                 onChange={e => setFilterDate(e.target.value)}
               />
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredOrders.length === 0 ? (
          <div className="bg-white p-24 rounded-[4rem] text-center space-y-4">
             <Package className="w-20 h-20 text-gray-100 mx-auto" />
             <p className="text-gray-400 font-black text-2xl">لا توجد طلبات تطابق بحثك</p>
          </div>
        ) : filteredOrders.map(order => (
          <div key={order.id} className="bg-white p-10 rounded-[3.5rem] shadow-2xl border-2 border-transparent hover:border-black/5 transition-all flex flex-col lg:flex-row gap-10 items-center group">
            <div className="flex-1 space-y-6 w-full">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${
                   order.status === 'new' ? 'bg-blue-100 text-blue-600' : 
                   order.status === 'completed' ? 'bg-green-100 text-green-600' : 
                   order.status === 'cancelled' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {order.status === 'new' ? 'جديد' : order.status === 'completed' ? 'مكتمل' : order.status === 'cancelled' ? 'ملغي' : 'قيد المعالجة'}
                </span>
                <span className="bg-gray-100 text-gray-400 px-5 py-2 rounded-full text-[10px] font-black uppercase flex items-center gap-2">
                   {order.deliveryType === 'home' ? <Home className="w-3 h-3"/> : order.deliveryType === 'free' ? <Zap className="w-3 h-3"/> : <Building className="w-3 h-3"/>}
                   {order.deliveryType}
                </span>
                <span className="text-gray-300 font-mono text-xs">#{order.id}</span>
                <span className="flex items-center gap-1 text-[10px] text-gray-300 font-bold ml-auto"><Clock className="w-3 h-3"/> {new Date(order.timestamp).toLocaleString(lang === 'ar' ? 'ar-DZ' : 'en-US')}</span>
              </div>
              
              <div className="space-y-1">
                <h4 className="text-3xl font-black text-gray-900">{order.customerName}</h4>
                <div className="flex flex-wrap gap-6 text-gray-400 font-bold text-lg">
                   <div className="flex items-center gap-2 text-black"><Phone className="w-5 h-5 text-green-500" /> {order.customerPhone}</div>
                   <div className="flex items-center gap-2"><MapPin className="w-5 h-5 text-red-400" /> {order.region} - {order.address}</div>
                </div>
              </div>

              <div className="p-6 bg-gray-50 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between border border-gray-100 gap-4">
                 <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                       <Package className="text-gray-400 w-7 h-7" />
                    </div>
                    <div className="flex flex-col flex-1">
                       <span className="font-black text-gray-900 text-lg leading-tight">{order.productName}</span>
                       <div className="flex flex-wrap gap-2 mt-2">
                          <span className="bg-white px-3 py-1 rounded-lg text-[11px] font-black text-amber-600 shadow-sm border border-amber-50 flex items-center gap-1">
                             <Hash className="w-3 h-3" /> الكمية: {order.quantity || 1}
                          </span>
                          {order.selectedSize && (
                            <span className="bg-white px-3 py-1 rounded-lg text-[11px] font-black text-purple-600 shadow-sm border border-purple-50 flex items-center gap-1">
                               <Scissors className="w-3 h-3" /> {order.selectedSize}
                            </span>
                          )}
                          {order.selectedColorName && (
                            <span className="bg-white px-3 py-1 rounded-lg text-[11px] font-black text-blue-600 shadow-sm border border-blue-50 flex items-center gap-1">
                               <div className="w-2 h-2 rounded-full" style={{ backgroundColor: order.selectedColor }} /> {order.selectedColorName}
                            </span>
                          )}
                          {order.unitPrice && (
                            <span className="bg-white px-3 py-1 rounded-lg text-[11px] font-black text-blue-600 shadow-sm border border-blue-50 flex items-center gap-1">
                               <Tag className="w-3 h-3" /> السعر: {formatPrice(order.unitPrice, order.region, settings, lang, order.currency)}
                            </span>
                          )}
                       </div>
                    </div>
                 </div>
                 <div className="text-3xl font-black text-green-600 whitespace-nowrap">
                   {formatPrice(order.totalPrice, order.region, settings, lang, order.currency)}
                 </div>
              </div>
            </div>

            <div className="flex flex-row lg:flex-col items-center gap-4 w-full lg:w-auto">
               <button 
                 onClick={() => copyOrderDetails(order)}
                 className={`flex-1 lg:w-full p-6 rounded-[2rem] transition-all flex items-center justify-center gap-3 font-black ${copiedId === order.id ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-black hover:text-white'}`}
               >
                 {copiedId === order.id ? <Check /> : <Copy />} {copiedId === order.id ? 'تم النسخ' : 'نسخ الطلب'}
               </button>
               <div className="flex flex-1 lg:w-full gap-4">
                  <select 
                    value={order.status} 
                    onChange={e => onUpdateStatus(order.id, e.target.value as any)} 
                    className="flex-1 bg-gray-50 p-6 rounded-[2rem] font-black text-xs border-none outline-none focus:ring-4 focus:ring-black/5"
                  >
                    <option value="new">جديد</option>
                    <option value="confirmed">مؤكد</option>
                    <option value="delivering">قيد التوصيل</option>
                    <option value="completed">مكتمل</option>
                    <option value="cancelled">ملغي</option>
                  </select>
                  <button onClick={() => onDelete(order.id)} className="p-6 bg-red-50 text-red-500 rounded-[2rem] active:scale-95 transition-all hover:bg-red-500 hover:text-white shadow-sm">
                    <Trash2 className="w-7 h-7" />
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderManager;
