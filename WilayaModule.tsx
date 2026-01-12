
import React, { useState, useMemo } from 'react';
import { 
  MapPin, Search, Plus, Trash2, Home, Building2, 
  RefreshCcw, Save, AlertCircle, Check, Filter, 
  ArrowUpDown, TrendingDown, DollarSign, Globe, Zap
} from 'lucide-react';
import { Region } from './types';

interface WilayaModuleProps {
  regions: Region[];
  onUpdate: (newRegions: Region[]) => void;
}

const WilayaManagerModule: React.FC<WilayaModuleProps> = ({ regions, onUpdate }) => {
  const [search, setSearch] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [bulk, setBulk] = useState({ home: '', office: '' });

  const updateRegion = (id: string, updates: Partial<Region>) => {
    onUpdate(regions.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const filteredRegions = useMemo(() => {
    return regions.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));
  }, [regions, search]);

  const inputClasses = "w-full bg-white !text-black border-2 border-gray-200 p-4 rounded-2xl font-black outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all shadow-sm text-lg";

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="bg-white p-10 rounded-[4rem] shadow-2xl border-4 border-white flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-green-50 rounded-[2rem] flex items-center justify-center text-green-600 shadow-inner">
            <Globe className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-3xl font-black text-gray-900">إدارة تكاليف الشحن</h3>
            <p className="text-gray-400 font-black text-lg">خصص أسعار التوصيل لكل ولاية جزائرية</p>
          </div>
        </div>
        <div className="flex gap-4">
           <button onClick={() => setShowBulk(!showBulk)} className="bg-amber-50 text-amber-600 px-8 py-5 rounded-3xl font-black text-lg transition-all active:scale-90 border-2 border-amber-100">تعديل جماعي</button>
           <button onClick={() => onUpdate([{id: Date.now().toString(), name: 'ولاية جديدة', shippingFee: 600, officeFee: 400, isFreeDelivery: false}, ...regions])} className="bg-black text-white px-10 py-5 rounded-3xl font-black text-lg shadow-xl active:scale-95 transition-all">إضافة ولاية</button>
        </div>
      </div>

      {showBulk && (
        <div className="bg-gray-900 p-10 rounded-[3.5rem] shadow-3xl text-white space-y-8 animate-in slide-in-from-top-4 duration-500 border-4 border-white/5">
           <div className="flex items-center gap-4 mb-4">
             <TrendingDown className="text-green-500 w-8 h-8" />
             <h4 className="text-2xl font-black">تطبيق أسعار موحدة على الكل</h4>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <input type="number" placeholder="سعر المنزل لكل الولايات..." className="bg-white !text-black p-5 rounded-2xl font-black text-lg focus:ring-4 focus:ring-black/10 outline-none" value={bulk.home} onChange={e => setBulk({...bulk, home: e.target.value})} />
              <input type="number" placeholder="سعر المكتب لكل الولايات..." className="bg-white !text-black p-5 rounded-2xl font-black text-lg focus:ring-4 focus:ring-black/10 outline-none" value={bulk.office} onChange={e => setBulk({...bulk, office: e.target.value})} />
              <button onClick={() => {
                onUpdate(regions.map(r => ({ ...r, shippingFee: bulk.home ? parseInt(bulk.home) : r.shippingFee, officeFee: bulk.office ? parseInt(bulk.office) : r.officeFee })));
                setShowBulk(false);
              }} className="bg-green-500 text-white p-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-green-600 active:scale-95 transition-all">تطبيق التغييرات الآن</button>
           </div>
        </div>
      )}

      <div className="relative">
        <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
        <input placeholder="ابحث عن ولاية لتعديل سعرها..." className="w-full bg-white !text-black border-4 border-gray-50 p-6 pr-16 rounded-[2.5rem] font-black text-xl shadow-xl outline-none focus:border-black transition-all" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRegions.map((region) => (
          <div key={region.id} className="bg-white p-10 rounded-[3.5rem] shadow-2xl border-2 border-transparent hover:border-black/5 transition-all space-y-8 relative group">
            <button onClick={() => onUpdate(regions.filter(r => r.id !== region.id))} className="absolute top-8 left-8 text-red-200 hover:text-red-500 transition-all"><Trash2 className="w-7 h-7" /></button>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 mr-4 uppercase tracking-tighter">اسم الولاية</label>
              <input value={region.name} onChange={e => updateRegion(region.id, { name: e.target.value })} className={inputClasses} />
            </div>
            
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl">
               <div className="flex items-center gap-2">
                  <Zap className={`w-5 h-5 ${region.isFreeDelivery ? 'text-amber-500' : 'text-gray-300'}`} />
                  <span className="font-black text-sm">توصيل مجاني لهذه الولاية</span>
               </div>
               <button 
                 onClick={() => updateRegion(region.id, { isFreeDelivery: !region.isFreeDelivery })}
                 className={`w-12 h-6 rounded-full transition-all relative ${region.isFreeDelivery ? 'bg-green-500' : 'bg-gray-300'}`}
               >
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${region.isFreeDelivery ? 'right-[26px]' : 'right-0.5'}`} />
               </button>
            </div>

            <div className={`grid grid-cols-2 gap-6 transition-all ${region.isFreeDelivery ? 'opacity-20 pointer-events-none' : ''}`}>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 mr-4 flex items-center gap-2"><Home className="w-4 h-4" /> المنزل</label>
                <input type="number" value={region.shippingFee} onChange={e => updateRegion(region.id, { shippingFee: parseInt(e.target.value) || 0 })} className={inputClasses} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 mr-4 flex items-center gap-2"><Building2 className="w-4 h-4" /> المكتب</label>
                <input type="number" value={region.officeFee} onChange={e => updateRegion(region.id, { officeFee: parseInt(e.target.value) || 0 })} className={inputClasses} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WilayaManagerModule;
