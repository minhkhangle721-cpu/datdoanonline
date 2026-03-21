'use client'

import { useState } from 'react'

interface Food {
  id: number;
  name: string;
  price: number;
  img: string;
  category: string;
}

export default function Home() {
  const [cart, setCart] = useState<Food[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [activeTab, setActiveTab] = useState('Tất cả');

  const foods: Food[] = [
    { id: 1, name: "Pizza Hải Sản", price: 150000, img: "🍕", category: 'Đồ ăn' },
    { id: 2, name: "Burger Bò", price: 65000, img: "🍔", category: 'Đồ ăn' },
    { id: 3, name: "Gà Rán Giòn", price: 45000, img: "🍗", category: 'Đồ ăn' },
    { id: 4, name: "Mì Ý Sốt Bò", price: 85000, img: "🍝", category: 'Đồ ăn' },
    { id: 5, name: "Trà Sữa Thái", price: 35000, img: "🧋", category: 'Đồ uống' },
    { id: 6, name: "Coca Cola", price: 15000, img: "🥤", category: 'Đồ uống' },
    { id: 7, name: "Khoai Tây Chiên", price: 30000, img: "🍟", category: 'Đồ ăn' },
    { id: 8, name: "Bánh Flan", price: 25000, img: "🍮", category: 'Tráng miệng' },
  ];

  const filteredFoods = activeTab === 'Tất cả' 
    ? foods 
    : foods.filter(f => f.category === activeTab);

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const addToCart = (food: Food) => {
    setCart([...cart, food]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <main className="min-h-screen bg-[#fcfcfc] text-slate-900 font-sans pb-10">
      
      {/* 1. HEADER (Thanh menu xịn) */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🚀</span>
            <h1 className="text-2xl font-black text-orange-600 tracking-tighter uppercase">
              Khang<span className="text-slate-800">Food</span>
            </h1>
          </div>
          
          <div className="hidden md:flex gap-8 font-bold text-slate-500">
            <a href="#" className="hover:text-orange-600 transition">Trang chủ</a>
            <a href="#" className="hover:text-orange-600 transition">Khuyến mãi</a>
            <a href="#" className="hover:text-orange-600 transition">Liên hệ</a>
          </div>

          <button 
            onClick={() => setShowCart(true)}
            className="group relative flex items-center gap-3 bg-orange-600 text-white px-5 py-2.5 rounded-2xl hover:bg-orange-700 transition-all shadow-lg shadow-orange-200"
          >
            <span className="font-bold">Giỏ hàng</span>
            <div className="bg-white/20 px-2 rounded-lg">{cart.length}</div>
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-8">
        
        {/* 2. HERO SECTION (Banner cực pro) */}
        <section className="bg-slate-900 rounded-[3rem] text-white p-10 md:p-16 mb-12 flex flex-col md:flex-row items-center justify-between overflow-hidden relative shadow-2xl">
          <div className="z-10 relative space-y-6">
            <div className="inline-block bg-orange-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">Flash Sale -50%</div>
            <h2 className="text-5xl md:text-7xl font-black leading-tight italic">Ngon Khó Cưỡng!</h2>
            <p className="text-slate-400 max-w-sm text-lg font-medium">Sản phẩm chất lượng cao nhất được thiết kế bởi Lê Minh Khang.</p>
            <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 shadow-xl">
              Đặt món ngay ⚡
            </button>
          </div>
          <div className="text-[15rem] md:text-[20rem] absolute -right-10 bottom-0 opacity-20 rotate-12 select-none animate-pulse">🍕</div>
        </section>

        {/* 3. CATEGORY TABS (Bộ lọc) */}
        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
          {['Tất cả', 'Đồ ăn', 'Đồ uống', 'Tráng miệng'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-300 ${activeTab === cat ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-white border border-slate-200 text-slate-500 hover:border-orange-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 4. FOOD GRID (Danh sách món) */}
        <h3 className="text-3xl font-black mb-8">Thực đơn đặc sắc</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredFoods.map((food) => (
            <div key={food.id} className="group bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col">
              <div className="bg-slate-50 rounded-3xl h-44 flex items-center justify-center text-7xl mb-6 group-hover:scale-110 transition-transform duration-500">
                {food.img}
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{food.category}</span>
                <h4 className="text-xl font-bold mt-1">{food.name}</h4>
                <p className="text-orange-600 font-black text-xl mt-2">{food.price.toLocaleString()}đ</p>
              </div>
              <button 
                onClick={() => addToCart(food)}
                className="mt-6 w-full bg-slate-100 text-slate-900 py-4 rounded-2xl font-black group-hover:bg-orange-600 group-hover:text-white transition-all active:scale-95"
              >
                + Thêm món
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 5. FOOTER (Chân trang chuyên nghiệp) */}
      <footer className="mt-20 border-t border-slate-100 pt-16 pb-10 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="space-y-4">
             <h4 className="text-xl font-black text-orange-600">KHANG FOOD</h4>
             <p className="text-slate-400 text-sm">Hệ thống đặt đồ ăn hàng đầu Việt Nam.</p>
          </div>
          <div className="space-y-2">
             <h4 className="font-black">Liên hệ</h4>
             <p className="text-slate-500 text-sm italic underline decoration-orange-500">minhkhangle721@gmail.com</p>
          </div>
          <div className="space-y-4">
             <h4 className="font-black">Tác giả</h4>
             <p className="text-slate-900 font-bold">Lê Minh Khang</p>
             <p className="text-[10px] text-slate-300">© 2026 Toàn bộ bản quyền thuộc về dự án.</p>
          </div>
        </div>
      </footer>

      {/* 6. GIỎ HÀNG (Side Drawer) */}
      {showCart && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity" onClick={() => setShowCart(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-10 border-b pb-6">
              <h2 className="text-3xl font-black italic">Đơn hàng</h2>
              <button onClick={() => setShowCart(false)} className="text-4xl text-slate-300 hover:text-slate-900">&times;</button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                    <span className="text-6xl opacity-20">🛒</span>
                    <p className="text-slate-400 font-bold mt-4">Chưa có món nào được chọn...</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="flex items-center gap-5 bg-slate-50 p-5 rounded-[2rem] border border-slate-100 group">
                    <span className="text-4xl">{item.img}</span>
                    <div className="flex-1">
                      <p className="font-black">{item.name}</p>
                      <p className="text-orange-600 font-bold">{item.price.toLocaleString()}đ</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(index)} 
                      className="w-10 h-10 flex items-center justify-center rounded-xl bg-white text-slate-300 hover:text-red-500 hover:shadow-md transition-all"
                    >
                      &times;
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="pt-8 border-t space-y-6">
              <div className="flex justify-between text-2xl font-black italic">
                <span>Tổng cộng:</span>
                <span className="text-orange-600">{totalPrice.toLocaleString()}đ</span>
              </div>
              <button 
                onClick={() => {
                   if(cart.length > 0) alert("⚡ Đơn hàng đã được xác nhận! Cảm ơn Khang nhé.");
                   else alert("Giỏ hàng đang trống Khang ơi!");
                }}
                className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-orange-600 hover:shadow-2xl shadow-orange-100 transition-all active:scale-95"
              >
                XÁC NHẬN THANH TOÁN
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
}
