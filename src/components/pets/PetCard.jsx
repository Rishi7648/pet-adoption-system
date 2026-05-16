import { motion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const genderBadge = {
  Male: 'bg-sky-100 text-sky-700',
  Female: 'bg-pink-100 text-pink-700',
};

const vaccinationBadge = {
  'Fully Vaccinated': 'bg-emerald-100 text-emerald-700',
  Partial: 'bg-amber-100 text-amber-700',
  'Not Vaccinated': 'bg-red-100 text-red-700',
};

const typeBadge = 'bg-orange-100 text-orange-700';

export default function PetCard({ pet, isFavorite, onToggleFavorite }) {
  const navigate = useNavigate();

  const genderClass = genderBadge[pet.gender] || 'bg-gray-100 text-gray-700';
  const vaccClass = vaccinationBadge[pet.vaccination] || 'bg-gray-100 text-gray-700';

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      {/* ── Image ── */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={pet.image}
          alt={pet.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.(pet.id);
          }}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow transition-colors hover:bg-white"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`h-4.5 w-4.5 transition-colors ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-500'
            }`}
          />
        </button>

        {/* Badges overlay */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          {pet.featured && (
            <span className="rounded-full bg-gradient-to-r from-orange-400 to-orange-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow">
              ★ Featured
            </span>
          )}
          {pet.status && (
            <span className="rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              {pet.status}
            </span>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Name + badges */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{pet.name}</h3>
        </div>

        {/* Badge row */}
        <div className="flex flex-wrap gap-1.5">
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${typeBadge}`}>
            {pet.type}
          </span>
          {pet.gender && (
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${genderClass}`}>
              {pet.gender}
            </span>
          )}
          {pet.vaccination && (
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${vaccClass}`}>
              {pet.vaccination}
            </span>
          )}
        </div>

        {/* Breed */}
        {pet.breed && (
          <p className="text-sm text-gray-500">{pet.breed}</p>
        )}

        {/* Age & Location */}
        <div className="flex items-center gap-4 text-xs text-gray-400">
          {pet.age && <span>{pet.age}</span>}
          {pet.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {pet.location}
            </span>
          )}
        </div>

        {/* Description */}
        {pet.description && (
          <p className="line-clamp-2 text-sm text-gray-500 leading-relaxed">
            {pet.description}
          </p>
        )}

        {/* Action buttons */}
        <div className="mt-auto flex gap-3 pt-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/pets/${pet.id}`)}
            className="flex-1 rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition-shadow hover:shadow-lg hover:shadow-orange-500/30 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
          >
            Adopt Me
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(`/pets/${pet.id}`)}
            className="flex-1 rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
          >
            View
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
