import { motion } from 'motion/react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'accessories' | 'clothing' | 'footwear' | 'electronics';
  image: string;
  rating: number;
  description: string;
}

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  index: number;
}

export function ProductCard({ product, onProductClick, onAddToCart, index }: ProductCardProps) {
  const getCategoryAnimation = () => {
    switch (product.category) {
      case 'accessories':
        return {
          whileHover: { 
            rotateY: 15,
            rotateX: 5,
            scale: 1.05,
            transition: { type: "spring", stiffness: 300 }
          },
          initial: { opacity: 0, rotateY: -90 },
          animate: { 
            opacity: 1, 
            rotateY: 0,
            transition: { delay: index * 0.1 }
          }
        };
      case 'clothing':
        return {
          whileHover: { 
            y: -15,
            scale: 1.05,
            transition: { type: "spring", stiffness: 400 }
          },
          initial: { opacity: 0, y: 50 },
          animate: { 
            opacity: 1, 
            y: 0,
            transition: { 
              delay: index * 0.1,
              type: "spring",
              stiffness: 100
            }
          }
        };
      case 'footwear':
        return {
          whileHover: { 
            scale: 1.08,
            rotate: [0, -3, 3, -3, 0],
            transition: { 
              scale: { type: "spring", stiffness: 300 },
              rotate: { duration: 0.5 }
            }
          },
          initial: { opacity: 0, scale: 0.5, y: 100 },
          animate: { 
            opacity: 1, 
            scale: 1,
            y: 0,
            transition: { 
              delay: index * 0.1,
              type: "spring",
              stiffness: 200,
              damping: 15
            }
          }
        };
      case 'electronics':
        return {
          whileHover: { 
            scale: 1.05,
            boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
            transition: { type: "spring", stiffness: 300 }
          },
          initial: { opacity: 0, x: -100, filter: "blur(10px)" },
          animate: { 
            opacity: 1, 
            x: 0,
            filter: "blur(0px)",
            transition: { 
              delay: index * 0.1,
              duration: 0.5
            }
          }
        };
      default:
        return {};
    }
  };

  const categoryColors = {
    accessories: 'from-amber-400 to-orange-500',
    clothing: 'from-pink-400 to-rose-500',
    footwear: 'from-blue-400 to-cyan-500',
    electronics: 'from-purple-400 to-indigo-500'
  };

  return (
    <motion.div
      {...getCategoryAnimation()}
      className="group cursor-pointer relative"
      style={{ perspective: 1000 }}
    >
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden border-2 border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 transition-all duration-300">
        {/* Image Container */}
        <div 
          className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800"
          onClick={() => onProductClick(product)}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full"
          >
            <ImageWithFallback 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Category Badge */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${categoryColors[product.category]} shadow-lg`}
          >
            {product.category}
          </motion.div>

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart className="w-5 h-5 text-pink-500" />
          </motion.button>

          {/* Quick Add to Cart Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white dark:bg-gray-800 rounded-full flex items-center gap-2 shadow-xl font-medium text-gray-900 dark:text-white"
            >
              <ShoppingCart className="w-5 h-5" />
              Quick Add
            </motion.button>
          </motion.div>
        </div>

        {/* Product Info */}
        <motion.div 
          className="p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  delay: index * 0.1 + 0.4 + i * 0.05,
                  type: "spring",
                  stiffness: 200
                }}
              >
                <Star
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              </motion.div>
            ))}
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">({product.rating})</span>
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 line-clamp-1">
            {product.name}
          </h3>

          {/* Description - Shows as paragraph on hover */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-4 group-hover:h-auto"
          >
            <motion.p
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              {product.description}
            </motion.p>
          </motion.div>

          {/* Price and Add Button */}
          <div className="flex items-center justify-between mt-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent"
            >
              ₹{product.price.toLocaleString('en-IN')}
            </motion.div>
            
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl text-white font-medium bg-gradient-to-r ${categoryColors[product.category]} shadow-lg hover:shadow-xl transition-shadow`}
            >
              Add to Cart
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}