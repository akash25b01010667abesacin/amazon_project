import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Checkout from './pages/Checkout.jsx';


// पुरानी CSS फाइल को आप चाहें तो रख सकते हैं या हटाकर Tailwind/Custom CSS लगा सकते हैं
import './App.css'; 

export default function App() {
  return (
    <Router>
      <div className="bg-gray-100 min-h-screen">
        {/* यह Header हर पेज पर दिखाई देगा */}
        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </Router>
  );
}