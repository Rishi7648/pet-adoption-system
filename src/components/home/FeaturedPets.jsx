import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Star, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { petsData } from '../../data/pets';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function FeaturedPets() {
  const navigate = useNavigate();
  const { favorites, toggleFavorite, isLoggedIn } = useApp();

  const featuredPets = petsData.filter((pet) => pet.featured).slice(0, 4);

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Featured{' '}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Pets
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Meet our stars — adorable pets waiting for their forever homes
          </p>
        </motion.div>

        {/* Pet Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {featuredPets.map((pet) => {
            const isFavorited = favorites.includes(pet.id);
            return (
              <motion.div
                key={pet.id}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="group bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={pet.images[0]}
                    alt={pet.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Featured Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-semibold shadow-md">
                      <Award className="w-3 h-3" />
                      Featured
                    </span>
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(pet.id);
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors ${
                        isFavorited
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-gray-500 hover:text-rose-400'
                      }`}
                    />
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-bold text-foreground">{pet.name}</h3>
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {pet.gender}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-1">
                    {pet.breed}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span>{pet.age} yrs</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                    <span className="flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" />
                      {pet.location}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/pets/${pet.id}`)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 cursor-pointer"
                  >
                    Meet {pet.name}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <button
            onClick={() => navigate('/pets')}
            className="px-8 py-3 rounded-xl border-2 border-orange-300 text-orange-600 font-semibold hover:bg-orange-50 hover:border-orange-400 transition-all duration-300 cursor-pointer"
          >
            View All Pets
          </button>
        </motion.div>
      </div>
    </section>
  );
}
