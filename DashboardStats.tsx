
import React from 'react';
import { BarChart3, ShoppingBag, TrendingUp, CheckCircle2, Package, Sparkles, Share2, Copy } from 'lucide-react';
import { Order, Language, StoreSettings } from './types';
import { formatPrice } from './App';

// Matching Feature Flag
const ENABLE_COPY_STORE_LINK = false;

interface DashboardStatsProps {
  orders: Order[];
  primaryColor: string;
  onCopyLink?: () => void;
  publicLink?: string;
  lang: Language;
  settings?: StoreSettings;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ orders, primaryColor, onCopyLink, publicLink, lang, settings }) => {
  const today = new Date().setHours(0, 0, 0, 0);
  
  const stats = {
    totalOrders: orders.length,
    todayOrders: orders.filter(o => new Date(o.timestamp).setHours(0,0,0,0) === today).length,
    completedOrders: orders.filter(o => o.status === 'completed').length,
    totalRevenue: orders.filter(o => o.status === 'completed').reduce((acc, curr) => acc + curr.totalPrice, 0)
  };

  const cards = [
    { label: 'إجمالي الطلبات', value: stats.totalOrders, icon: ShoppingBag, color: 'blue' },
    { label: 'طلبات اليوم', value: stats.todayOrders, icon: TrendingUp, color: 'green' },
    { label: 'تم تسليمها', value: stats.completedOrders, icon: CheckCircle2, color: 'purple' },
    { label: 'إجمالي المبيعات', value: settings ? formatPrice(stats.totalRevenue, '', settings, lang) : stats.totalRevenue.toLocaleString(), icon: BarChart3, color: 'amber' }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {ENABLE_COPY_STORE_LINK && (
        <div className="bg-black text-white p-10 rounded-[3.5rem] shadow-3xl flex flex-col md:flex-row justify-between items-center gap-8 border-4 border-white/5">
          <div className="flex items-center gap-6">
             <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-white">
                <Share2 className="w-10 h-10" />
             </div>
             <div className="space-y-1">
                <h3 className="text-3xl font-black">رابط المتجر العام</h3>
                <p className="text-white/40 font-bold text-sm">شارك هذا الرابط مع زبائنك لاستقبال الطلبات</p>
             </div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
             <div className="bg-white/5 border-2 border-white/10 p-4 px-6 rounded-2xl font-mono text-xs flex-1 md:flex-none flex items-center overflow-hidden">
                <span className="truncate max-w-[200px]">{publicLink}</span>
             </div>
             <button onClick={onCopyLink} className="bg-white text-black px-10 py-5 rounded-2xl font-black text-lg shadow-xl active:scale-95 transition-all flex items-center gap-3">
                <Copy className="w-5 h-5" /> نسخ الرابط
             </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex items-center justify-between group hover:scale-[1.02] transition-all relative overflow-hidden">
            <div className="space-y-1 relative z-10">
              <p className="text-gray-400 text-xs font-black uppercase tracking-wider">{card.label}</p>
              <p className="text-2xl font-black text-gray-900">{card.value}</p>
            </div>
            <div className={`p-4 rounded-2xl bg-${card.color}-50 text-${card.color}-500 group-hover:bg-black group-hover:text-white transition-all relative z-10`}>
              <card.icon className="w-8 h-8" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-12 rounded-[4rem] shadow-2xl border-4 border-white flex flex-col md:flex-row items-center gap-10">
         <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-green-600">
            <Sparkles className="w-12 h-12" />
         </div>
         <div className="flex-1 space-y-2 text-center md:text-right">
            <h3 className="text-3xl font-black text-gray-900">أداء المتجر اليوم</h3>
            <p className="text-gray-400 font-bold text-lg">لقد استلمت {stats.todayOrders} طلبات جديدة اليوم. استمر في العمل الرائع!</p>
         </div>
         <div className="flex gap-4">
            <div className="bg-gray-900 text-white px-10 py-6 rounded-3xl font-black text-xl shadow-xl">
               رائع 🚀
            </div>
         </div>
      </div>
    </div>
  );
};

export default DashboardStats;
