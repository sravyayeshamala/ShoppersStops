import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ShoppingBag, Heart, Search } from 'lucide-react';

interface AnimeGuideProps {
  onClose: () => void;
  message?: string;
}

export function AnimeGuide({ onClose, message }: AnimeGuideProps) {
  const [currentTip, setCurrentTip] = useState(0);
  
  const tips = [
    { icon: ShoppingBag, text: "Click on any product to see amazing details!", color: "text-purple-400" },
    { icon: Heart, text: "Hover over products to see them come alive!", color: "text-pink-400" },
    { icon: Search, text: "Filter by category to explore different collections!", color: "text-blue-400" },
    { icon: Sparkles, text: "Add items to cart and watch the magic happen!", color: "text-yellow-400" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = tips[currentTip].icon;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ type: "spring", damping: 20 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <div className="relative">
        {/* Anime Character Container */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          {/* Character */}
          <div className="w-32 h-32 bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="text-6xl"
            >
              😊
            </motion.div>
          </div>

          {/* Sparkle effects */}
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: { duration: 3, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity },
            }}
            className="absolute -top-2 -right-2"
          >
            <Sparkles className="w-6 h-6 text-yellow-300 fill-yellow-300" />
          </motion.div>
        </motion.div>

        {/* Speech Bubble */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-full right-0 mb-4 w-64 bg-white rounded-2xl shadow-xl p-4 border-2 border-purple-200"
        >
          {/* Bubble tail */}
          <div className="absolute -bottom-3 right-8 w-6 h-6 bg-white border-r-2 border-b-2 border-purple-200 transform rotate-45" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTip}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-3"
            >
              <CurrentIcon className={`w-6 h-6 mt-1 ${tips[currentTip].color}`} />
              <div>
                <p className="text-sm font-medium text-gray-700">
                  {message || tips[currentTip].text}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Tip indicator dots */}
          <div className="flex justify-center gap-1 mt-3">
            {tips.map((_, index) => (
              <motion.div
                key={index}
                className={`w-1.5 h-1.5 rounded-full ${
                  index === currentTip ? 'bg-purple-500' : 'bg-gray-300'
                }`}
                animate={{
                  scale: index === currentTip ? 1.3 : 1,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Mini guide button that triggers the full guide
export function GuideButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        y: [0, -5, 0],
      }}
      transition={{
        y: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-500 rounded-full flex items-center justify-center shadow-xl z-50 text-3xl border-4 border-white hover:shadow-2xl transition-shadow"
    >
      😊
    </motion.button>
  );
}
