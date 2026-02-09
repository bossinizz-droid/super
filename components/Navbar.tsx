
import React from 'react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 glass-morphism shadow-sm px-4 md:px-8 py-4 flex items-center justify-between">
      <div 
        className="text-2xl font-extrabold tracking-tight cursor-pointer text-gray-900" 
        onClick={() => setView('home')}
      >
        NOVA<span className="text-blue-600">SUPPLY</span>
      </div>
      
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
        <button 
          onClick={() => setView('home')} 
          className={`${currentView === 'home' ? 'text-blue-600' : 'hover:text-gray-900'} transition-colors`}
        >
          Home
        </button>
        <button 
          onClick={() => setView('products')} 
          className={`${currentView === 'products' ? 'text-blue-600' : 'hover:text-gray-900'} transition-colors`}
        >
          Shop All
        </button>
      </div>

      <div className="flex items-center space-x-5">
        <button 
          onClick={() => setView('cart')}
          className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <i className="fa-solid fa-cart-shopping text-xl"></i>
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-blue-600 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
        <button className="md:hidden p-2 text-gray-600">
          <i className="fa-solid fa-bars text-xl"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
