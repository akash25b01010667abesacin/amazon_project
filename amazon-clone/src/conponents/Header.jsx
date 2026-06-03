import { Search, ShoppingCart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { getCartCount } = useCart();

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-50 flex items-center justify-between p-2 gap-4">
      {/* Left: Logo & Delivery */}
      <div className="flex items-center gap-4">
        <Link to="/" className="border border-transparent hover:border-white p-1 text-xl font-bold">
          amazon
        </Link>
        <div className="hidden md:flex items-center text-sm border border-transparent hover:border-white p-1 cursor-pointer">
          <MapPin size={18} className="mt-2 mr-1" />
          <div>
            <p className="text-gray-400 text-xs">Deliver to</p>
            <p className="font-bold">India</p>
          </div>
        </div>
      </div>

      {/* Middle: Search Bar */}
      <div className="flex flex-1 h-10 rounded-md overflow-hidden bg-amber-500 focus-within:ring-2 focus-within:ring-amber-500">
        <select className="bg-gray-100 text-gray-800 px-3 text-xs border-r border-gray-300 outline-none cursor-pointer">
          <option>All</option>
        </select>
        <input type="text" className="w-full px-3 text-black outline-none" />
        <button className="bg-[#febd69] hover:bg-[#f3a847] px-6 text-slate-800 transition">
          <Search size={20} />
        </button>
      </div>

      {/* Right: Navigation Items */}
      <div className="flex items-center gap-4 text-sm">
        <div className="border border-transparent hover:border-white p-1 cursor-pointer hidden sm:block">
          <p className="text-xs">Hello, sign in</p>
          <p className="font-bold">Account & Lists</p>
        </div>
        <div className="border border-transparent hover:border-white p-1 cursor-pointer hidden sm:block">
          <p className="text-xs">Returns</p>
          <p className="font-bold">& Orders</p>
        </div>
        
        {/* Cart Button */}
        <Link to="/checkout" className="flex items-center border border-transparent hover:border-white p-1 relative">
          <ShoppingCart size={30} />
          <span className="absolute top-0 right-7 bg-[#f08804] text-black font-bold rounded-full text-xs w-5 h-5 flex items-center justify-center">
            {getCartCount()}
          </span>
          <span className="font-bold mt-3 ml-1 hidden md:inline">Cart</span>
        </Link>
      </div>
    </header>
  );
}