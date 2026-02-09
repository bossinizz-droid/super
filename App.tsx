
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import GeminiAssistant from './components/GeminiAssistant';
import { PRODUCTS, CATEGORIES } from './constants';
import { View, Product, CartItem, OrderDetails } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lastOrder, setLastOrder] = useState<OrderDetails | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Visual feedback (mini notification) could go here
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + (cart.length > 0 ? 15 : 0);

  const renderHome = () => (
    <div>
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0 opacity-50">
          <img src="https://picsum.photos/seed/hero/1920/1080" className="w-full h-full object-cover" alt="Hero background" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-400 uppercase border border-blue-400/30 rounded-full bg-blue-400/10 backdrop-blur-sm">
            Curated For Modern Life
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight leading-tight">
            Elevate Your Everyday <span className="text-blue-500">Workspace.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Discover a curated selection of premium lifestyle and tech supplies designed to inspire productivity and aesthetic excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => setCurrentView('products')}
              className="w-full sm:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-600/20"
            >
              Shop Collection
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl backdrop-blur-md transition-all border border-white/10">
              Watch Film
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Featured Essentials</h2>
            <p className="text-gray-500 max-w-md">Our most sought-after pieces chosen by the community for their quality and performance.</p>
          </div>
          <div className="flex space-x-2">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentView('products');
                }}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:text-gray-900 border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );

  const renderProducts = () => (
    <div className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-6 md:space-y-0">
        <h1 className="text-4xl font-extrabold text-gray-900">Storefront</h1>
        <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeCategory === cat ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
        <i className="fa-solid fa-check text-green-500 text-4xl"></i>
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Payment Successful!</h1>
      <p className="text-gray-500 mb-10 leading-relaxed">
        Thank you for your purchase, {lastOrder?.fullName}. Your order confirmation has been sent to <span className="font-bold text-gray-900">{lastOrder?.email}</span>. We're preparing your items for shipment.
      </p>
      <div className="bg-gray-50 rounded-3xl p-8 mb-10 text-left border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 pb-4 border-b border-gray-200">Order Summary</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Order Reference:</span>
            <span className="font-mono uppercase">#{Math.random().toString(36).substr(2, 9)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery to:</span>
            <span>{lastOrder?.address}, {lastOrder?.city}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 pt-4">
            <span>Amount Paid:</span>
            <span>${cartTotal}</span>
          </div>
        </div>
      </div>
      <button 
        onClick={() => {
          setCart([]);
          setCurrentView('home');
        }}
        className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-2xl transition-all"
      >
        Back to Home
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentView={currentView} setView={setCurrentView} cartCount={cartCount} />
      
      <main className="flex-grow">
        {currentView === 'home' && renderHome()}
        {currentView === 'products' && renderProducts()}
        {currentView === 'cart' && (
          <Cart 
            items={cart} 
            updateQuantity={updateQuantity} 
            removeItem={removeFromCart}
            onCheckout={() => setCurrentView('checkout')}
            onContinueShopping={() => setCurrentView('products')}
          />
        )}
        {currentView === 'checkout' && (
          <Checkout 
            total={cartTotal}
            onCancel={() => setCurrentView('cart')}
            onComplete={(details) => {
              setLastOrder(details);
              setCurrentView('success');
            }}
          />
        )}
        {currentView === 'success' && renderSuccess()}
      </main>

      <footer className="bg-white border-t border-gray-100 py-16 px-4 md:px-8 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="text-xl font-extrabold text-gray-900 mb-6">NOVA<span className="text-blue-600">SUPPLY</span></div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Curating premium essentials for the modern lifestyle. Quality first, always.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-all">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-all">
                <i className="fa-brands fa-twitter"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-blue-600">All Products</a></li>
              <li><a href="#" className="hover:text-blue-600">New Arrivals</a></li>
              <li><a href="#" className="hover:text-blue-600">Gift Cards</a></li>
              <li><a href="#" className="hover:text-blue-600">Sales</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-blue-600">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">Join for early access to drops and exclusive offers.</p>
            <div className="flex space-x-2">
              <input type="email" placeholder="Email address" className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full" />
              <button className="bg-gray-900 text-white px-4 py-3 rounded-xl hover:bg-blue-600 transition-colors">
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-gray-50 text-center text-xs text-gray-400">
          © 2024 NovaSupply Goods. Built for the modern workspace.
        </div>
      </footer>

      <GeminiAssistant />
    </div>
  );
};

export default App;
