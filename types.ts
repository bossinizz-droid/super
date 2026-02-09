
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderDetails {
  email: string;
  fullName: string;
  address: string;
  city: string;
  zip: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export type View = 'home' | 'products' | 'cart' | 'checkout' | 'success';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
