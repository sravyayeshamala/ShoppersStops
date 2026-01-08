import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Animated logo icon */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="relative"
      >
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-12 h-12 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg"
        >
          <ShoppingBag className="w-6 h-6 text-white" />
          
          {/* Decorative dots */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"
          />
        </motion.div>
      </motion.div>

      {/* Brand text */}
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
          ShopperStop
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">Your Shopping Paradise</p>
      </div>
    </div>
  );
}
