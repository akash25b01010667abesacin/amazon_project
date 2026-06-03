import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ id, title, price, rating, image }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white p-5 m-2 flex flex-col z-30 relative rounded-md shadow-sm border border-gray-100">
      <p className="absolute top-2 right-2 text-xs italic text-gray-400 font-semibold">Limited Time Deal</p>
      <h4 className="font-medium my-3 line-clamp-2 h-12">{title}</h4>
      
      <div className="flex my-1">
        {Array(rating).fill().map((_, i) => (
          <Star key={i} size={16} className="text-amber-500 fill-amber-500" />
        ))}
      </div>

      <div className="h-48 w-full flex items-center justify-center my-4">
        <img src={image} alt={title} className="max-h-full max-w-full object-contain" />
      </div>

      <div className="mb-5 font-bold text-lg">
        <span>$</span>{price}
      </div>

      <button 
        onClick={() => addToCart({ id, title, price, rating, image })}
        className="mt-auto bg-amber-400 hover:bg-amber-500 text-black py-2 rounded-md font-medium text-sm transition active:scale-95"
      >
        Add to Cart
      </button>
    </div>
  );
}