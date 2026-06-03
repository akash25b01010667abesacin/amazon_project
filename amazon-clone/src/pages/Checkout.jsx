import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart, removeFromCart, getCartTotal, getCartCount } = useCart();

  return (
    <div className="bg-gray-100 min-h-screen p-5 flex flex-col lg:flex-row gap-5 max-w-[1500px] mx-auto">
      {/* Left Side: Basket Items */}
      <div className="flex-1 bg-white p-5 shadow-sm rounded-md">
        <h2 className="text-2xl font-semibold border-b pb-4 mb-4">Shopping Cart</h2>
        
        {cart.length === 0 ? (
          <p className="text-gray-500 py-4">Your Amazon Cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex gap-4 border-b py-4 items-center">
              <img src={item.image} alt={item.title} className="w-24 h-24 object-contain" />
              <div className="flex-1">
                <h4 className="font-medium text-md line-clamp-1">{item.title}</h4>
                <p className="text-xs text-green-600 mt-1">In Stock</p>
                <p className="text-xs text-gray-500 mt-1">Qty: <span className="font-bold">{item.quantity}</span></p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-xs text-cyan-600 hover:underline mt-2 block"
                >
                  Delete from basket
                </button>
              </div>
              <div className="font-bold text-lg">${item.price}</div>
            </div>
          ))
        )}
      </div>

      {/* Right Side: Total / Proceed to buy */}
      {cart.length > 0 && (
        <div className="bg-white p-5 shadow-sm rounded-md w-full lg:w-80 h-fit flex flex-col">
          <p className="text-md">
            Subtotal ({getCartCount()} items): <span className="font-bold">${getCartTotal().toFixed(2)}</span>
          </p>
          <div className="flex items-center gap-2 mt-2 text-sm">
            <input type="checkbox" id="gift" />
            <label htmlFor="gift">This order contains a gift</label>
          </div>
          <button className="bg-amber-400 hover:bg-amber-500 py-2 mt-4 rounded-md text-sm font-medium transition shadow-sm">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}