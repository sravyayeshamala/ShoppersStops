import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Filter, Moon, Sun } from 'lucide-react';
import { ProductCard, Product } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { CartDrawer } from './components/CartDrawer';
import { AnimeGuide, GuideButton } from './components/AnimeGuide';
import { Logo } from './components/Logo';
import { CheckoutModal } from './components/CheckoutModal';

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  // Accessories (8 items)
  {
    id: '1',
    name: 'Premium Leather Watch',
    price: 24999,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1636289141131-389e44e981c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2Nzg0MTgwNXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    description: 'Elegant timepiece with genuine leather strap and Swiss movement. Features sapphire crystal glass, water-resistant up to 50m, and precision quartz movement. Perfect for any occasion with its timeless design and sophisticated craftsmanship.'
  },
  {
    id: '2',
    name: 'Designer Sunglasses',
    price: 15999,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1577909698488-3c3705c9c265?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwc3VuZ2xhc3Nlc3xlbnwxfHx8fDE3Njc4OTMxNTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    description: 'UV protection meets style with these premium polarized sunglasses. Classic aviator design with modern comfort, anti-glare coating, and durable metal frames. Comes with protective case and cleaning cloth for maintenance.'
  },
  {
    id: '3',
    name: 'Luxury Leather Backpack',
    price: 19999,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1549943872-f7ff0b2b51be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmFja3BhY2t8ZW58MXx8fHwxNzY3ODYxMDkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    description: 'Handcrafted leather backpack with laptop compartment up to 15.6 inches. Features multiple pockets, adjustable straps, and water-resistant treatment. Combines functionality with sophisticated aesthetics for the modern professional.'
  },
  {
    id: '4',
    name: 'Gold Chain Necklace',
    price: 32999,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1643300866907-032b3baeeb1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwbmVja2xhY2V8ZW58MXx8fHwxNzY3ODEzNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    description: 'Stunning gold-plated chain necklace with intricate detailing. Hypoallergenic material suitable for sensitive skin, adjustable length, and secure clasp. A versatile piece that elevates any outfit with its elegant shimmer.'
  },
  {
    id: '5',
    name: 'Premium Leather Wallet',
    price: 8999,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1676276549701-668493cff405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWxsZXQlMjBsZWF0aGVyfGVufDF8fHx8MTc2Nzg3MzkxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.5,
    description: 'Genuine leather bifold wallet with RFID protection. Multiple card slots, bill compartments, and ID window. Slim design fits comfortably in pocket while offering maximum storage and security for your valuables.'
  },
  {
    id: '6',
    name: 'Smart Watch Band',
    price: 3499,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1641058569038-ea6ba317e7bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaCUyMGJhbmR8ZW58MXx8fHwxNzY3ODkzNzkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.4,
    description: 'Premium silicone watch band compatible with most smart watches. Comfortable, breathable design with secure magnetic closure. Available in multiple colors, sweat-resistant and perfect for sports and daily wear.'
  },
  {
    id: '7',
    name: 'Designer Belt',
    price: 6999,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1080',
    rating: 4.6,
    description: 'Italian leather belt with reversible design offering two colors in one. Polished metal buckle, adjustable sizing, and premium craftsmanship. Perfect for both formal and casual occasions with its versatile styling.'
  },
  {
    id: '8',
    name: 'Luxury Scarf',
    price: 5499,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=1080',
    rating: 4.3,
    description: 'Soft cashmere blend scarf with elegant patterns. Generous size for multiple styling options, lightweight yet warm. Hand-finished edges and vibrant colors that resist fading, perfect for all seasons.'
  },

  // Clothing (8 items)
  {
    id: '9',
    name: 'Premium Cotton Hoodie',
    price: 7499,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1764583473832-0a439620990f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwY2xvdGhpbmclMjBmYXNoaW9ufGVufDF8fHx8MTc2Nzg5MzE1MXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    description: 'Ultra-soft organic cotton hoodie with modern fit and kangaroo pocket. Pre-shrunk fabric, reinforced stitching, and comfortable drawstring hood. Perfect layering piece for casual comfort and contemporary style.'
  },
  {
    id: '10',
    name: 'Denim Jacket Classic',
    price: 10999,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1080',
    rating: 4.5,
    description: 'Timeless denim jacket with vintage wash and authentic detailing. Button closure, chest pockets, and adjustable waist tabs. A wardrobe essential that never goes out of style, perfect for year-round layering.'
  },
  {
    id: '11',
    name: 'Designer T-Shirt',
    price: 4999,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1080',
    rating: 4.4,
    description: 'Premium cotton t-shirt with unique graphic design and comfortable fit. Breathable fabric, reinforced neckline, and vibrant print that lasts. Artistic expression meets everyday comfort in this versatile piece.'
  },
  {
    id: '12',
    name: 'Elegant Summer Dress',
    price: 12999,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1635447272615-a414b7ea1df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzY3ODg4ODIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    description: 'Flowing summer dress with floral print and adjustable straps. Lightweight breathable fabric, flattering silhouette, and hidden side pockets. Perfect for beach days, garden parties, or casual summer outings.'
  },
  {
    id: '13',
    name: 'Classic Blue Jeans',
    price: 6499,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZWFucyUyMGRlbmltfGVufDF8fHx8MTc2NzgxOTgyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    description: 'Premium denim jeans with comfortable stretch and classic fit. Five-pocket styling, durable construction, and versatile wash. Built to last with reinforced stress points and timeless design.'
  },
  {
    id: '14',
    name: 'Tailored Blazer',
    price: 18999,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521510895919-46920266ddb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWNrZXQlMjBibGF6ZXJ8ZW58MXx8fHwxNzY3ODkzNzkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    description: 'Sophisticated tailored blazer with premium fabric and impeccable fit. Notched lapels, functional pockets, and lined interior. Perfect for business meetings, formal events, or elevating casual outfits.'
  },
  {
    id: '15',
    name: 'Sports Jersey',
    price: 3999,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1582552938357-32b906369f06?w=1080',
    rating: 4.3,
    description: 'Breathable athletic jersey with moisture-wicking technology. Lightweight mesh fabric, raglan sleeves for mobility, and team-inspired design. Ideal for workouts, sports activities, or casual athletic wear.'
  },
  {
    id: '16',
    name: 'Winter Coat',
    price: 22999,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=1080',
    rating: 4.7,
    description: 'Warm winter coat with insulated lining and water-resistant outer shell. Hood with faux fur trim, multiple pockets, and adjustable cuffs. Combines style and functionality for cold weather protection.'
  },

  // Footwear (8 items)
  {
    id: '17',
    name: 'Athletic Running Shoes',
    price: 13999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1758702701300-372126112cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbmVha2VycyUyMGZhc2hpb258ZW58MXx8fHwxNzY3ODkzMTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    description: 'High-performance running shoes with responsive cushioning and breathable mesh upper. Engineered for maximum comfort and speed with shock-absorbing midsole, flexible outsole, and supportive heel counter.'
  },
  {
    id: '18',
    name: 'Urban Sneakers',
    price: 9999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1080',
    rating: 4.6,
    description: 'Versatile sneakers perfect for everyday wear with modern design and premium materials. Cushioned insole, durable rubber outsole, and breathable lining. Modern design meets all-day comfort in these street-ready kicks.'
  },
  {
    id: '19',
    name: 'Classic Leather Boots',
    price: 19999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1080',
    rating: 4.8,
    description: 'Premium leather boots built to last with Goodyear welt construction. Full-grain leather upper, cushioned footbed, and slip-resistant sole. Timeless style with superior craftsmanship for years of wear.'
  },
  {
    id: '20',
    name: 'Fashion Boots',
    price: 16999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1761052720710-32349209f6b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib290cyUyMGZhc2hpb258ZW58MXx8fHwxNzY3ODkzNzkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    description: 'Trendy ankle boots with block heel and side zipper. Soft leather upper, padded insole, and stable heel. Perfect for transitioning from day to night with effortless style and comfort.'
  },
  {
    id: '21',
    name: 'Summer Sandals',
    price: 4999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1743591684800-c8cfba557087?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kYWxzJTIwc3VtbWVyfGVufDF8fHx8MTc2Nzg2NTQwNXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.4,
    description: 'Comfortable summer sandals with contoured footbed and adjustable straps. Water-friendly materials, cushioned sole, and secure buckle closure. Perfect for beach, pool, or casual summer adventures.'
  },
  {
    id: '22',
    name: 'Formal Dress Shoes',
    price: 14999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1668069226492-508742b03147?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3JtYWwlMjBzaG9lc3xlbnwxfHx8fDE3Njc4OTM3OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    description: 'Elegant oxford dress shoes with polished leather finish. Classic cap-toe design, leather lining, and cushioned insole. Essential for formal occasions, business meetings, or sophisticated evening events.'
  },
  {
    id: '23',
    name: 'Casual Loafers',
    price: 7999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1080',
    rating: 4.5,
    description: 'Slip-on loafers with premium suede upper and rubber sole. Comfortable fit, versatile styling, and elastic side gores for easy wear. Perfect for smart-casual occasions and everyday elegance.'
  },
  {
    id: '24',
    name: 'High-Top Sneakers',
    price: 11999,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1080',
    rating: 4.6,
    description: 'Classic high-top sneakers with canvas upper and rubber toe cap. Padded collar, lace-up closure, and iconic design. A timeless style statement that pairs perfectly with jeans, shorts, or casual wear.'
  },

  // Electronics (8 items)
  {
    id: '25',
    name: 'Wireless Headphones Pro',
    price: 29999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1754667167006-aad09810a454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjB0ZWNofGVufDF8fHx8MTc2Nzc3NTI0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    description: 'Premium noise-cancelling headphones with immersive sound quality. Active noise cancellation, 30-hour battery life, and crystal-clear audio. Bluetooth 5.0, comfortable ear cushions, and foldable design for travel.'
  },
  {
    id: '26',
    name: 'Smart Phone X',
    price: 84999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1676173646307-d050e097d181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3Njc4NDE4MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    description: 'Latest flagship smartphone with cutting-edge features and 6.7" OLED display. Pro camera system with 108MP sensor, 5G connectivity, lightning-fast processor, and all-day battery life with wireless charging.'
  },
  {
    id: '27',
    name: 'Ultra Laptop Pro',
    price: 129999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3Njc4NTExMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    description: 'Powerful laptop for professionals with 16GB RAM and 512GB SSD. Stunning 4K display, all-day battery, and exceptional build quality. Perfect for creative work, coding, and demanding applications.'
  },
  {
    id: '28',
    name: 'Smart Watch Elite',
    price: 24999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1579721840641-7d0e67f1204e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwdGVjaHxlbnwxfHx8fDE3Njc4MDA5ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    description: 'Advanced smartwatch with health tracking and fitness features. Heart rate monitor, GPS, sleep tracking, and 100+ workout modes. Water-resistant, customizable faces, and smartphone notifications.'
  },
  {
    id: '29',
    name: 'Premium Tablet',
    price: 54999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1760708369071-e8a50a8979cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2V8ZW58MXx8fHwxNzY3NzcyNzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    description: '11-inch tablet with stunning Retina display and powerful performance. All-day battery, Apple Pencil support, and desktop-class apps. Perfect for creativity, productivity, and entertainment on the go.'
  },
  {
    id: '30',
    name: 'Professional Camera',
    price: 94999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1579535984712-92fffbbaa266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3Njc4ODI5NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    description: 'Professional mirrorless camera with 24MP sensor and 4K video. Advanced autofocus, image stabilization, and weather-sealed body. Includes 18-55mm lens, perfect for photography enthusiasts and professionals.'
  },
  {
    id: '31',
    name: 'Wireless Earbuds',
    price: 12999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=1080',
    rating: 4.6,
    description: 'Compact wireless earbuds with premium sound quality and active noise cancellation. 24-hour battery with charging case, IPX4 water resistance, and touch controls. Perfect for music, calls, and workouts.'
  },
  {
    id: '32',
    name: 'Gaming Console',
    price: 49999,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1080',
    rating: 4.8,
    description: 'Next-gen gaming console with 4K graphics and ultra-fast SSD. Ray tracing support, 120fps gaming, and vast game library. Includes wireless controller and 1TB storage for immersive gaming experience.'
  }
];

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showGuide, setShowGuide] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const categories = ['all', 'accessories', 'clothing', 'footwear', 'electronics'];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== productId));
    } else {
      setCartItems(prev =>
        prev.map(item => (item.id === productId ? { ...item, quantity } : item))
      );
    }
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen relative transition-colors duration-500">
        {/* Smoky Background */}
        <div className="fixed inset-0 -z-10">
          {/* Base gradient */}
          <div className={`absolute inset-0 transition-colors duration-500 ${
            darkMode 
              ? 'bg-gradient-to-br from-violet-950 via-purple-900 to-gray-900' 
              : 'bg-gradient-to-br from-rose-100 via-pink-100 to-orange-50'
          }`} />
          
          {/* Smoky effects */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0,
                opacity: 0
              }}
              animate={{
                x: [
                  Math.random() * window.innerWidth,
                  Math.random() * window.innerWidth,
                  Math.random() * window.innerWidth,
                ],
                y: [
                  Math.random() * window.innerHeight,
                  Math.random() * window.innerHeight,
                  Math.random() * window.innerHeight,
                ],
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 2,
              }}
              className={`absolute w-96 h-96 rounded-full blur-3xl ${
                darkMode
                  ? i % 2 === 0 ? 'bg-black/40' : 'bg-violet-900/30'
                  : i % 2 === 0 ? 'bg-white/60' : 'bg-rose-200/40'
              }`}
            />
          ))}
        </div>

        {/* Header */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <Logo />

              <div className="flex items-center gap-4">
                {/* Dark Mode Toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 transition-colors"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </motion.button>

                {/* Cart Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsCartOpen(true)}
                  className="relative px-6 py-3 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Cart
                  {cartItemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 text-purple-900 rounded-full flex items-center justify-center text-sm font-bold"
                    >
                      {cartItemCount}
                    </motion.span>
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-7xl mx-auto px-6 py-16"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 transition-colors"
            >
              Shop with{' '}
              <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Passion
              </span>
            </motion.h2>
            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors"
            >
              Experience shopping like never before with animated interactions and creative designs
            </motion.p>
          </div>

          {/* Category Filter */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-4 mb-16 flex-wrap"
          >
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 transition-colors">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter:</span>
            </div>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium capitalize transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Products Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ProductCard
                    product={product}
                    onProductClick={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                    index={index}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.section>

        {/* Product Detail Modal */}
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />

        {/* Cart Drawer - Modified to show checkout */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              />

              {/* Drawer */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
              >
                {/* Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <motion.h2 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2"
                    >
                      <ShoppingBag className="w-6 h-6" />
                      Shopping Cart
                    </motion.h2>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsCartOpen(false)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </motion.button>
                  </div>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-sm text-gray-500 dark:text-gray-400"
                  >
                    {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'} in cart
                  </motion.p>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                  {cartItems.length === 0 ? (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center text-center"
                    >
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <ShoppingBag className="w-24 h-24 text-gray-300 dark:text-gray-600 mb-4" />
                      </motion.div>
                      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">Your cart is empty</h3>
                      <p className="text-gray-500 dark:text-gray-400">Add some products to get started!</p>
                    </motion.div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ x: 100, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: 100, opacity: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 relative"
                        >
                          <div className="flex gap-4">
                            {/* Image */}
                            <div className="w-20 h-20 rounded-xl overflow-hidden bg-white flex-shrink-0">
                              <ImageWithFallback 
                                src={item.image} 
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">{item.name}</h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{item.category}</p>
                              
                              {/* Quantity Controls */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                                  <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors"
                                  >
                                    <Minus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                                  </motion.button>
                                  <span className="font-medium text-gray-900 dark:text-white w-8 text-center">{item.quantity}</span>
                                  <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors"
                                  >
                                    <Plus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                                  </motion.button>
                                </div>
                                
                                <div className="font-bold text-purple-600 dark:text-purple-400">
                                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                </div>
                              </div>
                            </div>

                            {/* Remove Button */}
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleRemoveItem(item.id)}
                              className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                  <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
                  >
                    {/* Total */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-medium text-gray-700 dark:text-gray-300">Total</span>
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          repeatDelay: 2
                        }}
                        className="text-3xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent"
                      >
                        ₹{cartTotal.toLocaleString('en-IN')}
                      </motion.div>
                    </div>

                    {/* Checkout Button */}
                    <motion.button
                      onClick={handleCheckout}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <CreditCard className="w-5 h-5" />
                      Proceed to Checkout
                    </motion.button>

                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
                      Secure checkout • Free shipping on orders over ₹2000
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Checkout Modal */}
        <CheckoutModal
          isOpen={showCheckout}
          onClose={() => setShowCheckout(false)}
          total={cartTotal}
          itemCount={cartItemCount}
        />

        {/* Anime Guide */}
        <AnimatePresence>
          {showGuide ? (
            <AnimeGuide onClose={() => setShowGuide(false)} />
          ) : (
            <GuideButton onClick={() => setShowGuide(true)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
