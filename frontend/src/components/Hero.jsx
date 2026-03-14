import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

export default function Hero({ onOpenModal }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Generate random stars for background - Multiple layers
  const starLayers = {
    back: Array.from({ length: 150 }, (_, i) => ({
      id: `back-${i}`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2,
      opacity: 0.3 + Math.random() * 0.4,
    })),
    mid: Array.from({ length: 100 }, (_, i) => ({
      id: `mid-${i}`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
      opacity: 0.5 + Math.random() * 0.3,
    })),
    front: Array.from({ length: 50 }, (_, i) => ({
      id: `front-${i}`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 1.5,
      delay: Math.random() * 3,
      duration: 1.5 + Math.random() * 1.5,
      opacity: 0.7 + Math.random() * 0.3,
    })),
  };

  // Shooting stars
  const shootingStars = Array.from({ length: 8 }, (_, i) => ({
    id: `shooting-${i}`,
    delay: 5 + Math.random() * 10,
    duration: 1 + Math.random() * 0.5,
    startLeft: Math.random() * 100,
    startTop: Math.random() * 50,
    length: 80 + Math.random() * 40,
  }));

  // Floating lanterns
  const lanterns = Array.from({ length: 12 }, (_, i) => ({
    id: `lantern-${i}`,
    left: `${Math.random() * 100}%`,
    startBottom: `${-20 - Math.random() * 30}%`,
    endBottom: `${120 + Math.random() * 20}%`,
    delay: Math.random() * 10,
    duration: 15 + Math.random() * 10,
    size: 0.6 + Math.random() * 0.4,
    sway: Math.random() * 30,
  }));

  // Golden glow particles
  const glowParticles = Array.from({ length: 40 }, (_, i) => ({
    id: `glow-${i}`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 2 + Math.random() * 4,
    delay: Math.random() * 5,
    duration: 6 + Math.random() * 4,
  }));

  // Track mouse movement for parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePosition({ x, y });
      }
    };

    // Use requestAnimationFrame for smooth updates
    let rafId;
    const smoothMouseMove = (e) => {
      rafId = requestAnimationFrame(() => {
        handleMouseMove(e);
      });
    };

    window.addEventListener('mousemove', smoothMouseMove);
    return () => {
      window.removeEventListener('mousemove', smoothMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-800 to-night-700" />
      
      {/* Parallax Container */}
      <div 
        ref={containerRef}
        className="absolute inset-0 overflow-hidden"
        style={{
          transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
          transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'transform',
        }}
      >
        {/* Back Stars Layer - Furthest */}
        <div className="absolute inset-0">
          {starLayers.back.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
              }}
              animate={{
                opacity: [star.opacity, star.opacity + 0.3, star.opacity],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Mid Stars Layer */}
        <div className="absolute inset-0">
          {starLayers.mid.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
              }}
              animate={{
                opacity: [star.opacity, star.opacity + 0.4, star.opacity],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Front Stars Layer */}
        <div className="absolute inset-0">
          {starLayers.front.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
              }}
              animate={{
                opacity: [star.opacity, star.opacity + 0.5, star.opacity],
                scale: [1, 1.8, 1],
              }}
              transition={{
                duration: star.duration,
                repeat: Infinity,
                delay: star.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Shooting Stars */}
        {shootingStars.map((shootingStar) => (
          <motion.div
            key={shootingStar.id}
            className="absolute"
            style={{
              width: shootingStar.length,
              height: 2,
              background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,215,0,0.8) 50%, rgba(255,255,255,0) 100%)',
              borderRadius: '50%',
              filter: 'blur(2px)',
            }}
            initial={{ 
              left: `${shootingStar.startLeft}%`, 
              top: `${shootingStar.startTop}%`,
              opacity: 0,
            }}
            animate={{ 
              left: `${shootingStar.startLeft + 60}%`, 
              top: `${shootingStar.startTop + 40}%`,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: shootingStar.duration,
              repeat: Infinity,
              delay: shootingStar.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Floating Lanterns */}
        {lanterns.map((lantern) => (
          <motion.div
            key={lantern.id}
            className="absolute lantern"
            style={{
              left: lantern.left,
              bottom: lantern.startBottom,
            }}
            animate={{
              bottom: lantern.endBottom,
              x: [0, lantern.sway, 0, -lantern.sway, 0],
              opacity: [0.6, 0.9, 0.6],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: lantern.duration,
              repeat: Infinity,
              delay: lantern.delay,
              ease: "easeInOut",
            }}
          >
            {/* Lantern glow */}
            <div 
              className="rounded-full bg-gradient-radial from-orange-400/60 to-orange-600/20 blur-md"
              style={{
                width: 30 * lantern.size,
                height: 30 * lantern.size,
              }}
            />
            {/* Lantern core */}
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300"
              style={{
                width: 8 * lantern.size,
                height: 8 * lantern.size,
                boxShadow: '0 0 20px 10px rgba(255, 160, 50, 0.6)',
              }}
            />
          </motion.div>
        ))}

        {/* Golden Glow Particles */}
        {glowParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              background: 'radial-gradient(circle, rgba(255,215,0,0.8) 0%, rgba(255,215,0,0) 70%)',
              filter: 'blur(1px)',
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content Container - Perfectly Centered */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-4 max-w-7xl mx-auto">
        {/* Text Content - Perfect Spacing */}
        <div className="flex flex-col items-center justify-center gap-6 md:gap-8">
          {/* Calligraphy Style Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-center"
          >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-5xl xl:text-9xl font-elegant gradient-gold text-glow mb-3 md:mb-4 flex items-center justify-center gap-3 md:gap-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 2, 
                delay: 1,
                type: "spring",
                stiffness: 100,
              }}
            >       
              {/* Left Moon Icon with Glow */}
              <motion.div
                className="text-4xl sm:text-5xl md:text-6xl relative"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
                }}
              >
                🌙
              </motion.div>
              
              Eid Mubarak
              
              {/* Right Moon Icon with Glow */}
              <motion.div
                className="text-4xl sm:text-5xl md:text-6xl relative"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
                }}
              >
                🌙
              </motion.div>
            </motion.h1>
            
            {/* Decorative Line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "200px", opacity: 1 }}
              transition={{ duration: 1.5, delay: 1.5 }}
              className="h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-4 md:mb-6"
            />
          </motion.div>

          {/* Subtext Message */}
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/85 font-light text-center max-w-3xl mx-auto px-4 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.8 }}
          >
            May Allah fill your life with happiness, peace and endless blessings.
          </motion.p>

          {/* Send Wishes Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
            className="mt-4 md:mt-6"
          >
            <motion.button
              onClick={onOpenModal}
              className="button-glow px-8 py-3 md:px-12 md:py-4 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full text-white font-semibold text-base md:text-lg shadow-lg border border-gold-400/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2 md:gap-3">
                ✨ Send Eid Wishes
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Overlay - Smoother Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-night-900 to-transparent pointer-events-none" />
    </section>
  );
}
