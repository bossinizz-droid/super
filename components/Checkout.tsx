
import React, { useState } from 'react';
import { OrderDetails } from '../types';

interface CheckoutProps {
  total: number;
  onComplete: (details: OrderDetails) => void;
  onCancel: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ total, onComplete, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState<OrderDetails>({
    email: '',
    fullName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      onComplete(formData);
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button 
        onClick={onCancel}
        className="mb-8 text-sm font-semibold text-gray-500 hover:text-gray-900 flex items-center"
      >
        <i className="fa-solid fa-arrow-left mr-2"></i>
        Back to Cart
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Contact Information</h3>
              <input
                required
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              />
              <input
                required
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              />
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Shipping Address</h3>
              <input
                required
                type="text"
                name="address"
                placeholder="Street Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
                <input
                  required
                  type="text"
                  name="zip"
                  placeholder="ZIP Code"
                  value={formData.zip}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Payment Details</h3>
              <div className="relative">
                <input
                  required
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none pr-12"
                />
                <i className="fa-solid fa-credit-card absolute right-4 top-5 text-gray-300"></i>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  name="expiry"
                  placeholder="MM/YY"
                  value={formData.expiry}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
                <input
                  required
                  type="text"
                  name="cvv"
                  placeholder="CVV"
                  value={formData.cvv}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
              </div>
            </div>

            <button
              disabled={isProcessing}
              type="submit"
              className={`w-full ${isProcessing ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-blue-200 mt-8 relative overflow-hidden`}
            >
              {isProcessing ? (
                <span className="flex items-center justify-center">
                  <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
                  Processing Securely...
                </span>
              ) : (
                `Pay $${total}`
              )}
            </button>
          </form>
        </div>

        <div className="hidden md:block">
          <div className="bg-blue-50 rounded-3xl p-10 h-full border border-blue-100 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm">
              <i className="fa-solid fa-shield-halved text-blue-500 text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Secure Checkout</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Your security is our top priority. Every transaction is encrypted using industry-standard SSL technology.
            </p>
            <div className="space-y-4 w-full">
              <div className="flex items-center text-sm text-gray-500">
                <i className="fa-solid fa-circle-check text-green-500 mr-3"></i>
                <span>Fast & Free Shipping</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <i className="fa-solid fa-circle-check text-green-500 mr-3"></i>
                <span>30-Day Money Back Guarantee</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <i className="fa-solid fa-circle-check text-green-500 mr-3"></i>
                <span>Dedicated Customer Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
