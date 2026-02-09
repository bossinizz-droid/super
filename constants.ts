
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Minimalist Mechanical Keyboard',
    price: 159,
    category: 'Tech',
    description: 'A sleek, tactile typing experience with aluminum casing and PBT keycaps.',
    image: 'https://picsum.photos/seed/keyboard/600/600',
    rating: 4.8,
    inStock: true
  },
  {
    id: '2',
    name: 'Ergonomic Mesh Chair',
    price: 349,
    category: 'Furniture',
    description: 'Breathable mesh and adjustable lumbar support for long working sessions.',
    image: 'https://picsum.photos/seed/chair/600/600',
    rating: 4.5,
    inStock: true
  },
  {
    id: '3',
    name: 'Leather Desk Mat',
    price: 45,
    category: 'Lifestyle',
    description: 'Premium vegan leather mat to protect your desk and enhance your workspace aesthetic.',
    image: 'https://picsum.photos/seed/deskmat/600/600',
    rating: 4.7,
    inStock: true
  },
  {
    id: '4',
    name: 'Noise Cancelling Headphones',
    price: 299,
    category: 'Tech',
    description: 'State-of-the-art audio quality with industry-leading active noise cancellation.',
    image: 'https://picsum.photos/seed/audio/600/600',
    rating: 4.9,
    inStock: true
  },
  {
    id: '5',
    name: 'Smart Ambient Lighting Kit',
    price: 89,
    category: 'Tech',
    description: 'Dynamic lighting to match your mood or sync with your screen content.',
    image: 'https://picsum.photos/seed/light/600/600',
    rating: 4.4,
    inStock: true
  },
  {
    id: '6',
    name: 'Solid Wood Monitor Stand',
    price: 120,
    category: 'Furniture',
    description: 'Handcrafted walnut stand that elevates your monitor to the perfect eye level.',
    image: 'https://picsum.photos/seed/monitor/600/600',
    rating: 4.6,
    inStock: true
  }
];

export const CATEGORIES = ['All', 'Tech', 'Furniture', 'Lifestyle'];
