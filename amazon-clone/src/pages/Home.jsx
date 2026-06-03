import ProductCard from '../components/ProductCard';

// Sample Mock Data
const PRODUCTS = [
  { id: 1, title: "Apple MacBook Air Laptop with M2 chip: 13.6-inch Liquid Retina Display", price: 999.00, rating: 5, image: "https://images-na.ssl-images-amazon.com/images/I/71f5Eu5l8VL._AC_SX679_.jpg" },
  { id: 2, title: "Sony WH-1000XM4 Wireless Premium Noise Canceling Overhead Headphones", price: 348.00, rating: 4, image: "https://images-na.ssl-images-amazon.com/images/I/71o8Q5XJS5L._AC_SX679_.jpg" },
  { id: 3, title: "SAMSUNG Galaxy S24 Ultra Cell Phone, 256GB AI Smartphone", price: 1299.99, rating: 5, image: "https://images-na.ssl-images-amazon.com/images/I/71WjspS0KHL._AC_SX679_.jpg" },
  { id: 4, title: "Kindle Paperwhite (16 GB) – Now with a larger 6.8\" display", price: 149.99, rating: 4, image: "https://images-na.ssl-images-amazon.com/images/I/61X09id7pXL._AC_SX679_.jpg" }
];

export default function Home() {
  return (
    <div className="bg-gray-100 max-w-[1500px] mx-auto min-h-screen pb-10">
      {/* Banner Graphic Placeholder */}
      <div className="relative w-full bg-gradient-to-b from-sky-800 to-gray-100 h-[300px] md:h-[400px] flex items-center justify-center text-white text-3xl font-extrabold tracking-wide select-none">
        AMAZON PRIME DAY DEALS
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-100 to-transparent" />
      </div>

      {/* Grid Layout overlapping the banner background */}
      <div className="grid grid-flow-row-dense md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 -mt-24 md:-mt-36 px-4 gap-4 z-40 relative">
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
}