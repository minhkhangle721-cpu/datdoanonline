/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useState } from 'react'

export default function Home() {
  // State quản lý giỏ hàng
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  // Danh sách món ăn
  const foods = [
    { id: 1, name: "Pizza Hải Sản", price: 150000, img: "🍕" },
    { id: 2, name: "Burger Bò", price: 65000, img: "🍔" },
    { id: 3, name: "Gà Rán Giòn", price: 45000, img: "🍗" },
    { id: 4, name: "Mì Ý Sốt Bò", price: 85000, img: "🍝" },
    { id: 5, name: "Trà Sữa Thái", price: 35000, img: "🧋" },
    { id: 6, name: "Khoai Tây Chiên", price: 30000, img: "🍟" },
  ];

  // Hàm thêm vào giỏ hàng
  const addToCart = (food: any) => {
    setCart((prev) => [...prev, food]);
  };

  // Tính tổng tiền
  const totalPrice = cart.reduce((sum: number, item: any) => sum + item.price, 0);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Thanh điều hướng */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b p-6 flex justify-between items-center shadow-sm">
        <h1 className="text-2xl font-black text-orange-600 tracking-tighter uppercase italic">KHANG FOOD 🚀</h1>
        <button 
          onClick={() => setShowCart(true)} 
          className="bg-orange-600 text-white px-6 py-2 rounded-2xl font-bold shadow-lg hover:scale-105 transition-all active:scale-95"
        >
          Giỏ hàng ({cart.length})
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-6 mt-8">
        {/* Banner quảng cáo */}
        <section className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <span className="bg-orange-600 px-3 py-1 rounded-full text-xs font-bold uppercase italic">Ưu đãi sinh viên LHU</span>
            <h2 className="text-6xl font-black mt-4 italic leading-tight">Ngon Khó Cưỡng!</h2>
            <p className="text-slate-400 mt-4 max-w-sm font-medium">
              Sản phẩm chất lượng cao được thiết kế bởi <span className="text-white font-bold">Lê Minh Khang</span>.
            </p>
            <button className="mt-8 bg-white text-slate-900 px-8 py-4 rounded-2xl font-black hover:bg-orange-500 hover:text-white transition-all shadow-xl">
              Đặt món ngay ⚡
            </button>
          </div>
          <div className="absolute -right-10 bottom-0 text-[18rem] opacity-20 rotate-12 select-none">🍕</div>
        </section>

        {/* Danh sách món ăn */}
        <div className="mt-16">
          <h3 className="text-3xl font-black mb-8 italic text-slate-800">Thực đơn hôm nay</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foods.map((food) => (
              <div key={food.id} className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="bg-slate-50 rounded-3xl h-48 flex items-center justify-center text-7xl mb-6 group-hover:scale-110 transition-transform cursor-pointer">
                  {food.img}
                </div>
                <h4 className="text-xl font-bold">{food.name}</h4>
                <p className="text-orange-600 font-black text-2xl mt-2">{food.price.toLocaleString()}đ</p>
                <button 
                  onClick={() => addToCart(food)} 
                  className="mt-6 w-full bg-slate-100 text-slate-900 py-4 rounded-2xl font-black group-hover:bg-orange-600 group-hover:text-white transition-all active:scale-95"
                >
                  + Thêm vào giỏ
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chân trang */}
      <footer className="mt-32 text-center text-slate-400 border-t pt-16">
        <p className="text-sm italic">
          © 2026 thiết kế bởi <span className="font-bold text-slate-900 underline decoration-orange-500 underline-offset-4">Lê Minh Khang</span>
        </p>
      </footer>

      {/* Modal Giỏ hàng */}
      {showCart && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowCart(false)} />
          <div className="relative w-full max-w-md bg-white h-full p-8 shadow-2xl flex flex-col animate-in slide-in-from-right">
            <div className="flex justify-between items-center mb-10 border-b pb-6">
              <h2 className="text-3xl font-black italic">Đơn hàng</h2>
              <button onClick={() => setShowCart(false)} className="text-4xl text-slate-300 hover:text-slate-900 transition">&times;</button>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {cart.length === 0 ? (
                <p className="text-center text-slate-400 mt-10">Giỏ hàng đang trống Khang ơi!</p>
              ) : (
                cart.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-3xl">{item.img}</span>
                    <div className="flex-1 font-bold">{item.name}</div>
                    <div className="text-orange-600 font-black">{item.price.toLocaleString()}đ</div>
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
                onClick={() => alert("Đơn hàng của Khang đã được gửi thành công!")} 
                className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-orange-600 transition shadow-lg active:scale-95"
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
