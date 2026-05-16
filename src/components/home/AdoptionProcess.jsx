import { motion } from 'framer-motion';
import { Search, FileText, Handshake, Home } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const steps = [
  {
    number: 1,
    title: 'Browse',
    description: 'Explore our curated collection of adorable pets. Filter by type, breed, age, and location to find your ideal companion.',
    icon: Search,
    gradient: 'from-orange-400 to-amber-500',
  },
  {
    number: 2,
    title: 'Apply',
    description: 'Submit your adoption application with details about your home and experience. Our team reviews each application carefully.',
    icon: FileText,
    gradient: 'from-teal-400 to-emerald-500',
  },
  {
    number: 3,
    title: 'Meet & Greet',
    description: 'Schedule a visit to meet your potential pet in person. Spend quality time together to ensure it\'s the right match.',
    icon: Handshake,
    gradient: 'from-violet-400 to-purple-500',
  },
  {
    number: 4,
    title: 'Welcome Home',
    description: 'Complete the adoption process and bring your new family member home. We provide ongoing support to help you both adjust.',
    icon: Home,
    gradient: 'from-rose-400 to-pink-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function AdoptionProcess() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            How It{' '}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Four simple steps to find and adopt your perfect pet companion
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Connecting Lines (desktop only) */}
          <div className="hidden lg:block absolute top-[52px] left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-0.5 bg-gradient-to-r from-orange-300 via-purple-300 to-rose-300" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  variants={stepVariants}
                  className="text-center relative"
                >
                  {/* Numbered Circle */}
                  <div className="relative inline-flex items-center justify-center mb-5">
                    <div
                      className={`w-[56px] h-[56px] rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg relative z-10`}
                    >
                      <span className="text-white font-bold text-xl">{step.number}</span>
                    </div>
                  </div>

                  {/* Step Content */}
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
