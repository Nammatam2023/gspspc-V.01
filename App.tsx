
import React, { useState } from 'react';
import { Tab, Product } from './types';
import { PRODUCTS, SHOWROOM_ITEMS, THEME_COLORS } from './constants';

// --- Components ---

const Header: React.FC = () => (
  <header className="sticky top-0 z-50 bg-white shadow-sm border-b px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center leading-none">
        <span className="text-[#E11D48] text-2xl font-black tracking-tighter italic" style={{ fontFamily: 'sans-serif' }}>G.S.P</span>
        <span className="text-[#E11D48] text-[7px] font-bold tracking-[0.25em] -mt-0.5">SPC FLOORING</span>
      </div>
      <div className="w-[1px] h-8 bg-gray-200"></div>
      <div className="leading-none">
        <h1 className="text-[10px] font-bold text-gray-900 tracking-tight uppercase">Premium Quality</h1>
        <p className="text-[9px] text-gray-500 uppercase mt-0.5">Factory & Service</p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </button>
    </div>
  </header>
);

const BottomNav: React.FC<{ activeTab: Tab; setActiveTab: (t: Tab) => void }> = ({ activeTab, setActiveTab }) => {
  const navs = [
    { id: Tab.Home, label: 'หน้าหลัก', icon: <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
    { id: Tab.Catalog, label: 'สินค้า', icon: <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /> },
    { id: Tab.Showroom, label: 'โชว์รูม', icon: <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /> },
    { id: Tab.Guide, label: 'วิธีปู', icon: <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /> },
    { id: Tab.Contact, label: 'ติดต่อ', icon: <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center py-2 px-1 z-50">
      {navs.map((n) => (
        <button
          key={n.id}
          onClick={() => setActiveTab(n.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === n.id ? 'text-[#E11D48]' : 'text-gray-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {n.icon}
          </svg>
          <span className="text-[10px] font-medium">{n.label}</span>
        </button>
      ))}
    </nav>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white rounded-xl overflow-hidden border shadow-sm flex flex-col group transition-all hover:shadow-md active:scale-95">
    <div className="relative aspect-square">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      <div className="absolute top-2 left-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-md">
        {product.code}
      </div>
    </div>
    <div className="p-3 flex flex-col flex-1">
      <h3 className="text-sm font-bold text-gray-800 line-clamp-1">{product.name}</h3>
      <p className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">{product.description}</p>
      <div className="mt-auto pt-2 flex items-center justify-between">
        <span className="text-red-600 font-bold text-sm">฿{product.price}<span className="text-[10px] font-normal text-gray-400 ml-0.5">/ตรม.</span></span>
        <button className="bg-blue-600 text-white p-1.5 rounded-lg shadow-sm hover:bg-blue-700">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
        </button>
      </div>
    </div>
  </div>
);

// --- Pages ---

const HomePage: React.FC<{ onExplore: () => void }> = ({ onExplore }) => (
  <div className="animate-in fade-in duration-500">
    {/* Hero Section */}
    <section className="relative h-[320px] overflow-hidden">
      <img src="https://picsum.photos/seed/flooring-hero/1200/800" className="w-full h-full object-cover brightness-50" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
        <div className="flex flex-col items-center mb-4 animate-in zoom-in duration-700 delay-200">
          <span className="text-white text-5xl font-black tracking-tighter italic drop-shadow-lg">G.S.P</span>
          <span className="text-white text-xs font-bold tracking-[0.4em] mt-1 border-t border-white/30 pt-1">SPC FLOORING</span>
        </div>
        <p className="text-gray-200 text-sm mb-6 max-w-[280px]">โรงงานผลิตและติดตั้งพื้น SPC & บันได SPC มาตรฐานส่งออก กันน้ำ กันปลวก 100%</p>
        <div className="flex gap-3">
          <button 
            onClick={onExplore}
            className="bg-[#E11D48] text-white px-6 py-2.5 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
          >
            เลือกชมสินค้า
          </button>
          <button 
            className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-2.5 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
          >
            ผลงานของเรา
          </button>
        </div>
      </div>
    </section>

    {/* Service Icons */}
    <section className="p-6 grid grid-cols-4 gap-4 bg-white shadow-sm border-b">
      {[
        { label: 'โรงงานผลิต', icon: '🏭', color: 'bg-blue-50' },
        { label: 'ช่างมืออาชีพ', icon: '👷', color: 'bg-green-50' },
        { label: 'จัดส่งไว', icon: '🚛', color: 'bg-red-50' },
        { label: 'คำปรึกษาฟรี', icon: '📞', color: 'bg-gray-50' }
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center text-center">
          <div className={`${item.color} w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm mb-2`}>
            {item.icon}
          </div>
          <span className="text-[10px] font-medium text-gray-600">{item.label}</span>
        </div>
      ))}
    </section>

    {/* Promotional Banner */}
    <section className="p-4">
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 rounded-2xl p-5 text-white flex items-center justify-between shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-bold text-lg leading-tight">จัดส่งด่วนทั่วกรุงเทพฯ</h3>
          <p className="text-[11px] opacity-80 mt-1">ฟรี! ค่าจัดส่งเมื่อสั่งซื้อ 100 ตร.ม. ขึ้นไป</p>
        </div>
        <div className="bg-white/20 backdrop-blur-lg rounded-full w-16 h-16 flex items-center justify-center font-black text-xl rotate-12 relative z-10">
          FREE
        </div>
        {/* Decorative Circles */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
      </div>
    </section>

    {/* Featured Products */}
    <section className="p-4 pb-12">
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col">
          <h3 className="font-bold text-lg text-gray-900 leading-none">สินค้าแนะนำ</h3>
          <span className="text-[10px] text-gray-400 mt-1">BEST SELLERS OF THE MONTH</span>
        </div>
        <button onClick={onExplore} className="text-blue-600 text-xs font-bold bg-blue-50 px-3 py-1.5 rounded-full">ดูทั้งหมด &rarr;</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {PRODUCTS.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  </div>
);

const CatalogPage: React.FC = () => {
  const [activeCat, setActiveCat] = useState<'Flooring' | 'Stair' | 'All'>('All');
  const filtered = activeCat === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);

  return (
    <div className="p-4 animate-in slide-in-from-right duration-300">
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 hide-scrollbar">
        {['All', 'Flooring', 'Stair'].map(c => (
          <button
            key={c}
            onClick={() => setActiveCat(c as any)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shadow-sm border
              ${activeCat === c ? 'bg-[#1E40AF] text-white border-[#1E40AF]' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'}`}
          >
            {c === 'All' ? 'ทั้งหมด' : c === 'Flooring' ? 'พื้น SPC' : 'บันได SPC'}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-2 gap-4 pb-20">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

const ShowroomPage: React.FC = () => (
  <div className="p-4 animate-in slide-in-from-right duration-300 space-y-4 pb-20">
    <div className="mb-6">
      <h2 className="text-2xl font-black text-gray-900">Virtual Showroom</h2>
      <p className="text-xs text-gray-500">สัมผัสบรรยากาศจริงผ่านมุมมองการตกแต่งห้อง</p>
    </div>
    {SHOWROOM_ITEMS.map(item => (
      <div key={item.id} className="relative rounded-2xl overflow-hidden shadow-lg group active:scale-95 transition-all">
        <img src={item.image} alt={item.title} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            <span className="text-blue-300 text-[10px] font-bold tracking-widest uppercase">{item.type}</span>
          </div>
          <h3 className="text-white text-xl font-bold">{item.title}</h3>
          <button className="mt-4 bg-white/20 backdrop-blur-md border border-white/30 text-white py-2 px-4 rounded-lg text-xs font-bold self-start flex items-center gap-2">
            ดูรายละเอียดพื้น <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </div>
      </div>
    ))}
  </div>
);

const GuidePage: React.FC = () => (
  <div className="p-4 animate-in slide-in-from-bottom duration-300 pb-20">
    <div className="mb-8">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-3">
        <div className="bg-green-600 text-white p-2 rounded-xl">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        Installation Guide
      </h2>
      <p className="text-xs text-gray-500 mt-2">ขั้นตอนมาตรฐานการติดตั้งโดยทีมช่าง G.S.P</p>
    </div>

    <div className="space-y-6">
      {[
        { step: 1, title: 'เตรียมพื้นผิว (Surface Prep)', desc: 'พื้นต้องเรียบสม่ำเสมอ แข็งแรง แห้งสนิท และสะอาดปราศจากฝุ่น', icon: '🧹' },
        { step: 2, title: 'ปูโฟมรองพื้น (Underlay)', desc: 'วางโฟม IXPE/PE เพื่อลดเสียงกระแทกและป้องกันความชื้นสะสม', icon: '🌫️' },
        { step: 3, title: 'เริ่มติดตั้ง (First Row)', desc: 'เริ่มวางจากมุมซ้ายของห้อง ทิ้งระยะขอบExpansion 5-10มม.', icon: '📏' },
        { step: 4, title: 'ระบบ Click-Lock', desc: 'เอียงแผ่น 45 องศา สอดเข้าลิ้นล็อคแล้วกดลงให้สนิท', icon: '🧩' },
        { step: 5, title: 'เก็บงาน (Finishing)', desc: 'ติดตั้งบัวพื้น (Skirting) และตัวจบ (Profile) ตามขอบประตูและขอบห้อง', icon: '🔨' }
      ].map(s => (
        <div key={s.step} className="flex gap-4 items-stretch group">
          <div className="flex-shrink-0 flex flex-col items-center">
            <div className="w-10 h-10 rounded-2xl bg-white border-2 border-green-600 flex items-center justify-center text-lg shadow-sm font-black text-green-600 z-10">
              {s.step}
            </div>
            {s.step !== 5 && <div className="w-0.5 h-full bg-green-100 -mt-1 mb-1"></div>}
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex-1 group-hover:border-green-200 transition-colors">
            <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2">
              <span className="text-lg">{s.icon}</span> {s.title}
            </h3>
            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
    
    <div className="mt-8 bg-gray-900 rounded-3xl p-6 text-white overflow-hidden relative">
      <div className="relative z-10">
        <h4 className="font-bold text-lg">ต้องการช่างติดตั้ง?</h4>
        <p className="text-xs text-gray-400 mt-1">ทีมงานคุณภาพ รับประกันงานปู 1 ปีเต็ม</p>
        <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full text-xs font-bold">สอบถามคิวงานช่าง</button>
      </div>
      <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-green-600/20 rounded-full blur-2xl"></div>
    </div>
  </div>
);

const ContactPage: React.FC = () => (
  <div className="p-6 animate-in zoom-in duration-300 space-y-6 pb-20">
    <div className="text-center py-4">
      <div className="flex flex-col items-center mb-6">
        <span className="text-[#E11D48] text-4xl font-black tracking-tighter italic">G.S.P</span>
        <span className="text-[#E11D48] text-[10px] font-bold tracking-[0.3em] -mt-1 border-t border-red-200 pt-1 uppercase">Customer Service</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-800">ติดต่อฝ่ายขายและบริการ</h2>
      <p className="text-gray-500 text-sm mt-1">ยินดีให้คำปรึกษาฟรี พร้อมประเมินราคาหน้างานทันที</p>
    </div>

    <div className="grid gap-4">
      <a href="tel:021234567" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 active:scale-95 transition-all">
        <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-[#E11D48]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wide">Call Center</h4>
          <p className="text-xs text-gray-500 mt-0.5">02-123-4567 (ทุกวัน 8:00 - 20:00)</p>
        </div>
        <div className="bg-[#E11D48] text-white p-2 rounded-full">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </div>
      </a>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 active:scale-95 transition-all">
        <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 font-black text-xs">LINE</div>
        <div className="flex-1">
          <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wide">Line Official</h4>
          <p className="text-xs text-gray-500 mt-0.5">@GSPFloor (ส่งรูปประเมินราคาฟรี)</p>
        </div>
        <button className="bg-green-600 text-white text-[10px] px-4 py-1.5 rounded-full font-bold shadow-lg shadow-green-200">แชทเลย</button>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-sm text-gray-800 uppercase tracking-wide">Factory & Showroom</h4>
          <p className="text-xs text-gray-500 mt-0.5">กรุงเทพมหานคร และปริมณฑล</p>
        </div>
        <button className="bg-gray-800 text-white text-[10px] px-4 py-1.5 rounded-full font-bold">แผนที่</button>
      </div>
    </div>

    <div className="bg-blue-50 p-6 rounded-3xl space-y-3 relative overflow-hidden border border-blue-100">
      <div className="relative z-10">
        <h4 className="font-bold text-sm text-blue-900 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          ข้อมูลการจัดส่งและติดตั้ง
        </h4>
        <ul className="text-[11px] text-blue-800/80 space-y-2 list-disc pl-4 mt-3">
          <li><strong>กทม. และปริมณฑล:</strong> จัดส่งฟรี เมื่อมียอดสั่งซื้อ 100 ตร.ม. ขึ้นไป</li>
          <li><strong>ต่างจังหวัด:</strong> จัดส่งผ่านขนส่งเอกชน คิดค่าบริการตามระยะทางจริง</li>
          <li><strong>การติดตั้ง:</strong> ทีมช่าง G.S.P มีความชำนาญสูง พร้อมรับประกันงานติดตั้ง 1 ปี</li>
        </ul>
      </div>
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/50 rounded-full -mr-8 -mt-8"></div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Home: return <HomePage onExplore={() => setActiveTab(Tab.Catalog)} />;
      case Tab.Catalog: return <CatalogPage />;
      case Tab.Showroom: return <ShowroomPage />;
      case Tab.Guide: return <GuidePage />;
      case Tab.Contact: return <ContactPage />;
      default: return <HomePage onExplore={() => setActiveTab(Tab.Catalog)} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 flex flex-col relative overflow-x-hidden border-x border-gray-100 shadow-2xl">
      <Header />
      <main className="flex-1 bg-white">
        {renderContent()}
      </main>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Floating Action Button (Free Consult) */}
      <a 
        href="tel:021234567"
        className="fixed bottom-20 right-4 md:sticky md:bottom-24 md:mr-4 md:ml-auto bg-[#E11D48] text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center animate-bounce z-40"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
      </a>
    </div>
  );
}
