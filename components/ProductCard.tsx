
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 product-card-hover transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden group">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-700 shadow-sm">
          {product.category}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{product.name}</h3>
          <span className="text-blue-600 font-bold text-lg">${product.price}</span>
        </div>
        
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center mb-5">
          <div className="flex text-yellow-400 mr-2">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`fa-solid fa-star ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-200'} text-xs`}></i>
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.rating})</span>
        </div>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-gray-900 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
        >
          <i className="fa-solid fa-plus text-sm"></i>
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
