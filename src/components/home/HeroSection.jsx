import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PawPrint } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const floatingEmojis = [
  { emoji: '🐾', top: '10%', left: '8%', delay: 0 },
  { emoji: '🐱', top: '20%', right: '10%', delay: 0.5 },
  { emoji: '🐶', bottom: '25%', left: '12%', delay: 1 },
  { emoji: '🐾', top: '40%', right: '5%', delay: 1.5 },
  { emoji: '🐱', bottom: '15%', right: '15%', delay: 0.8 },
];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative pet-gradient-hero paw-pattern overflow-hidden">
      {/* Floating decorative emojis */}
      {floatingEmojis.map((item, index) => (
        <motion.span
          key={index}
          className="absolute text-3xl md:text-4xl opacity-20 select-none pointer-events-none"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
          }}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-medium border border-orange-200">
              <PawPrint className="w-4 h-4" />
              Find Your Perfect Companion
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
          >
            Find Your Perfect{' '}
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
              Pet Companion
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            PetPal makes pet adoption simple, safe, and loving. Browse thousands of adorable pets
            from verified shelters and find the perfect addition to your family.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate('/pets')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Adopt Now
            </button>
            <button
              onClick={() => navigate('/give-adoption')}
              className="px-8 py-4 rounded-xl border-2 border-orange-300 text-orange-600 font-semibold text-lg hover:bg-orange-50 hover:border-orange-400 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Give Pet for Adoption
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}