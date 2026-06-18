import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useMousePosition } from '@/hooks/useMousePosition';

const HERO_BG_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663128741413/Bg53Ju9chaqGGsXv46pCJ5/hero-background-7sGrMuGsczZKd6HJ4XBmhT.webp';

export const Hero = () => {
  const mousePosition = useMousePosition();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const words = ['Turning', 'Ideas', 'Into', 'Intelligent', 'Digital', 'Experiences'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG_URL}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
      </div>

      {/* Animated grid background */}
      <motion.div
        className="absolute inset-0 z-1"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '50px 50px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
      />

      {/* Mouse-following spotlight */}
      <motion.div
        className="absolute pointer-events-none z-2"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(0, 255, 255, 0.1) 0%, rgba(0, 255, 255, 0) 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          left: mousePosition.x - 200,
          top: mousePosition.y - 200,
        }}
        transition={{ type: 'spring', damping: 30, mass: 0.2 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Headline with word-by-word animation */}
        <motion.h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          {words.map((word, index) => (
            <motion.span
              key={word}
              className="inline-block mr-3"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{
                delay: 0.5 + index * 0.1,
                duration: 0.8,
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Software Engineer • Full Stack Developer • AI Enthusiast
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          variants={itemVariants}
        >
          <motion.button
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore My Work
          </motion.button>
          <motion.button
            className="px-8 py-3 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/10 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Floating glass cards */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 glass rounded-2xl p-4 hidden lg:flex items-center justify-center"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">5+</div>
            <div className="text-xs text-muted-foreground">Years</div>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-32 right-10 w-32 h-32 glass rounded-2xl p-4 hidden lg:flex items-center justify-center"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
          }}
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-xs text-muted-foreground">Projects</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-primary" />
      </motion.div>
    </section>
  );
};
