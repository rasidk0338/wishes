import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SuccessToast({ message, isVisible, onClose }) {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    if (isVisible) {
      // Generate sparkle particles
      const newSparkles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 100,
        size: Math.random() * 8 + 4,
        delay: Math.random() * 0.3,
      }));
      setSparkles(newSparkles);

      // Auto-close after 3 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="glass-strong rounded-2xl px-8 py-5 shadow-2xl glow-gold border border-gold-500/30">
            <div className="flex items-center gap-4 relative overflow-hidden">
              {/* Sparkle Particles */}
              <div className="absolute inset-0 pointer-events-none">
                {sparkles.map((sparkle) => (
                  <motion.div
                    key={sparkle.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, sparkle.size / 4, 0],
                      x: sparkle.x,
                      y: sparkle.y,
                    }}
                    transition={{
                      duration: 1.5,
                      delay: sparkle.delay,
                      repeat: Infinity,
                      repeatDelay: Math.random() * 0.5,
                    }}
                    className="absolute left-1/2 top-1/2 w-2 h-2 bg-gold-400 rounded-full"
                  />
                ))}
              </div>

              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.5, delay: 0.2 }}
                className="text-3xl"
              >
                ✨
              </motion.div>

              {/* Message */}
              <motion.p
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white font-medium text-lg"
              >
                {message}
              </motion.p>

              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={onClose}
                className="ml-4 text-white/40 hover:text-white transition-colors text-xl"
              >
                ×
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
