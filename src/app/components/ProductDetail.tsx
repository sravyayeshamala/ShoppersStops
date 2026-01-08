import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShoppingCart, Heart, Share2, Package, Truck, Shield } from 'lucide-react';
import { Product } from './ProductCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({ product, onClose, onAddToCart }: ProductDetailProps) {
  if (!product) return null;

  const features = [
    { icon: Package, text: "Premium Quality", color: "text-blue-500" },
    { icon: Truck, text: "Free Shipping", color: "text-green-500" },
    { icon: Shield, text: "1 Year Warranty", color: "text-purple-500" }
  ];

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90%] md:max-w-4xl z-50"
          >
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden h-full flex flex-col md:flex-row">
              {/* Image Section */}
              <div className="md:w-1/2 relative bg-gradient-to-br from-gray-50 to-gray-100">
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="h-64 md:h-full relative overflow-hidden"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                      rotate: [0, 2, -2, 0]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="h-full w-full"
                  >
                    <ImageWithFallback 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Floating particles */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ y: 0, opacity: 0 }}
                        animate={{ 
                          y: [-20, -100],
                          opacity: [0, 1, 0],
                          x: [0, (i % 2 ? 20 : -20)]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.5,
                          ease: "easeOut"
                        }}
                        className={`absolute bottom-0 left-${i * 20}% w-2 h-2 rounded-full bg-gradient-to-r ${
                          product.category === 'electronics' ? 'from-blue-400 to-purple-400' :
                          product.category === 'accessories' ? 'from-amber-400 to-orange-400' :
                          product.category === 'footwear' ? 'from-cyan-400 to-blue-400' :
                          'from-pink-400 to-rose-400'
                        }`}
                        style={{ left: `${(i + 1) * 15}%` }}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Details Section */}
              <div className="md:w-1/2 flex flex-col overflow-y-auto">
                <div className="p-6 md:p-8 flex-1">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="flex-1"
                    >
                      <div className="text-sm font-medium text-purple-600 mb-1 uppercase tracking-wide">
                        {product.category}
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {product.name}
                      </h2>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ 
                                delay: 0.4 + i * 0.05,
                                type: "spring",
                                stiffness: 200
                              }}
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  i < Math.floor(product.rating)
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            </motion.div>
                          ))}
                        </div>
                        <span className="text-gray-600">({product.rating} / 5.0)</span>
                      </div>
                    </motion.div>

                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={onClose}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </motion.button>
                  </div>

                  {/* Price */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="mb-6"
                  >
                    <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                      ₹{product.price.toLocaleString('en-IN')}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Tax included. Shipping calculated at checkout.</p>
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mb-6"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {product.description}
                    </p>
                  </motion.div>

                  {/* Features */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="grid grid-cols-3 gap-3 mb-6"
                  >
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ 
                          delay: 0.8 + index * 0.1,
                          type: "spring",
                          stiffness: 200
                        }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="bg-gray-50 rounded-xl p-3 text-center"
                      >
                        <feature.icon className={`w-6 h-6 mx-auto mb-2 ${feature.color}`} />
                        <p className="text-xs font-medium text-gray-700">{feature.text}</p>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="space-y-3"
                  >
                    <motion.button
                      onClick={() => {
                        onAddToCart(product);
                        onClose();
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart
                    </motion.button>

                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-medium text-gray-700 flex items-center justify-center gap-2 hover:border-pink-300 hover:text-pink-600 transition-colors"
                      >
                        <Heart className="w-5 h-5" />
                        Wishlist
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-medium text-gray-700 flex items-center justify-center gap-2 hover:border-blue-300 hover:text-blue-600 transition-colors"
                      >
                        <Share2 className="w-5 h-5" />
                        Share
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}