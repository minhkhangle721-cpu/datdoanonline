export default function Home() {
  const foods = [
    { id: 1, name: "Pizza Hải Sản", price: "150.000đ", img: "🍕" },
    { id: 2, name: "Burger Bò", price: "65.000đ", img: "🍔" },
    { id: 3, name: "Gà Rán", price: "45.000đ", img: "🍗" },
    { id: 4, name: "Mì Ý", price: "85.000đ", img: "🍝" },
  ];

  return (
    <main className="p-8 bg-gray-50 min-h-screen text-black">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-extrabold text-orange-600">Lê Minh Khang - Food App</h1>
        <div className="bg-orange-100 p-2 rounded-lg">🛒 Giỏ hàng (0)</div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {foods.map((food) => (
          <div key={food.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all">
            <div className="text-6xl mb-4 text-center">{food.img}</div>
            <h2 className="text-xl font-bold">{food.name}</h2>
            <p className="text-orange-500 font-semibold mt-2 text-lg">{food.price}</p>
            <button className="mt-4 w-full bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 active:scale-95 transition">
              Đặt món ngay
            </button>
          </div>
        ))}
      </div>
      
      <footer className="mt-16 text-center text-gray-400 text-sm border-t pt-8">
        © 2026 thiết kế bởi Lê Minh Khang
      </footer>
    </main>
  );
}