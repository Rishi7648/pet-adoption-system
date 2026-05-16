import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Heart, Share2, Calendar, MapPin, Ruler, Weight,
  Palette, Stethoscope, ShieldCheck, Baby, PawPrint, User,
  Phone, Mail, Clock, CheckCircle2, XCircle, AlertCircle,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import PetCard from '../components/pets/PetCard'

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function PetDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, favorites, toggleFavorite, submitAdoptionRequest, isLoggedIn, showToast } = useApp()

  const pet = pets.find((p) => p.id === Number(id))

  const [selectedImage, setSelectedImage] = useState(0)
  const [showAdoptionModal, setShowAdoptionModal] = useState(false)
  const [adoptionForm, setAdoptionForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const isFavorite = pet ? favorites.includes(pet.id) : false

  const similarPets = useMemo(() => {
    if (!pet) return []
    return pets
      .filter((p) => p.type === pet.type && p.id !== pet.id)
      .slice(0, 3)
  }, [pets, pet])

  if (!pet) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
        <PawPrint className="mb-4 h-16 w-16 text-gray-300" />
        <h2 className="mb-2 text-2xl font-bold text-gray-900">Pet Not Found</h2>
        <p className="mb-6 text-gray-500">The pet you&apos;re looking for doesn&apos;t exist.</p>
        <button
          onClick={() => navigate('/pets')}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-orange-600 px-6 py-2.5 font-semibold text-white shadow-md"
        >
          <ArrowLeft className="h-4 w-4" /> Browse Pets
        </button>
      </div>
    )
  }

  const images = pet.images || [pet.image]

  const keyInfoCards = [
    { icon: Calendar, label: 'Age', value: `${pet.age} year${pet.age !== 1 ? 's' : ''}` },
    { icon: pet.gender === 'Male' ? PawPrint : Heart, label: 'Gender', value: pet.gender },
    { icon: Ruler, label: 'Size', value: pet.size },
    { icon: Weight, label: 'Weight', value: `${pet.weight} kg` },
    { icon: Palette, label: 'Color', value: pet.color },
    { icon: Stethoscope, label: 'Health', value: pet.healthStatus?.split(' - ')[0] || 'Good' },
  ]

  const handleAdoptionSubmit = async () => {
    if (!adoptionForm.name || !adoptionForm.email || !adoptionForm.phone) {
      showToast('Please fill in all required fields.', 'warning')
      return
    }
    if (!isLoggedIn) {
      showToast('Please log in to submit an adoption request.', 'warning')
      navigate('/login')
      return
    }
    setSubmitting(true)
    setTimeout(() => {
      submitAdoptionRequest(pet.id, adoptionForm.message)
      setSubmitting(false)
      setShowAdoptionModal(false)
      setAdoptionForm({ name: '', email: '', phone: '', message: '' })
    }, 1000)
  }

  const prevImage = () => setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  const nextImage = () => setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))

  return (
    <div className="min-h-screen">
      {/* Back Bar */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <motion.button
            whileHover={{ x: -3 }}
            onClick={() => navigate('/pets')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Back to Pets</span>
          </motion.button>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleFavorite(pet.id)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                isFavorite
                  ? 'border-red-200 bg-red-50 text-red-500'
                  : 'border-gray-200 bg-white text-gray-400 hover:border-red-200 hover:text-red-400'
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500' : ''}`} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href)
                showToast('Link copied to clipboard!', 'success')
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 hover:border-orange-200 hover:text-orange-400 transition-colors"
            >
              <Share2 className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Image Gallery */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <div className="relative mb-4 overflow-hidden rounded-2xl bg-gray-100">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={images[selectedImage]}
                  alt={pet.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-[400px] w-full object-cover md:h-[500px]"
                />
              </AnimatePresence>
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 shadow backdrop-blur-sm hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5 text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 shadow backdrop-blur-sm hover:bg-white transition-colors"
                  >
                    <ChevronRight className="h-5 w-5 text-gray-700" />
                  </button>
                </>
              )}
              {/* Status badge */}
              <div className="absolute top-4 left-4">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm ${
                  pet.status === 'Available' ? 'bg-emerald-500/90 text-white' :
                  pet.status === 'Pending' ? 'bg-amber-500/90 text-white' :
                  'bg-gray-500/90 text-white'
                }`}>
                  {pet.status}
                </span>
              </div>
            </div>
            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      selectedImage === i ? 'border-orange-500 ring-2 ring-orange-200' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${pet.name} ${i + 1}`} className="h-20 w-20 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Pet Info */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible" custom={1}>
            <div className="mb-2 flex items-center gap-3">
              <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-700">
                {pet.type}
              </span>
              <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                pet.gender === 'Male' ? 'bg-sky-100 text-sky-700' : 'bg-pink-100 text-pink-700'
              }`}>
                {pet.gender}
              </span>
            </div>

            <h1 className="mb-1 text-3xl font-extrabold text-gray-900 md:text-4xl">{pet.name}</h1>
            <p className="mb-4 text-lg text-gray-500">{pet.breed}</p>

            <div className="mb-6 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-orange-400" />
                {pet.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-orange-400" />
                {pet.age} year{pet.age !== 1 ? 's' : ''} old
              </span>
            </div>

            <p className="mb-8 text-gray-600 leading-relaxed">{pet.description}</p>

            {/* Key Info Grid */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {keyInfoCards.map((info) => (
                <div key={info.label} className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center">
                  <info.icon className="mx-auto mb-2 h-5 w-5 text-orange-500" />
                  <p className="text-xs text-gray-400">{info.label}</p>
                  <p className="text-sm font-semibold text-gray-900">{info.value}</p>
                </div>
              ))}
            </div>

            {/* Adopt Now Button */}
            <div className="mb-6">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (!isLoggedIn) {
                    showToast('Please log in to adopt a pet.', 'warning')
                    navigate('/login')
                    return
                  }
                  setShowAdoptionModal(true)
                }}
                className="w-full rounded-xl bg-gradient-to-r from-orange-400 to-orange-600 px-8 py-3 font-semibold text-white shadow-lg shadow-orange-500/20 transition-shadow hover:shadow-xl"
              >
                Adopt Now
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* About Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12"
        >
          <h2 className="mb-6 text-2xl font-bold text-gray-900">About {pet.name}</h2>
          <div className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8">
            <p className="text-gray-600 leading-relaxed text-lg">{pet.longDescription}</p>
          </div>
        </motion.div>

        {/* Health & Compatibility */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Health Cards */}
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Health Information</h2>
            <div className="space-y-4">
              <div className={`flex items-center gap-4 rounded-xl border p-4 ${
                pet.vaccinated ? 'border-emerald-100 bg-emerald-50' : 'border-red-100 bg-red-50'
              }`}>
                {pet.vaccinated ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
                )}
                <div>
                  <p className="font-semibold text-gray-900">Vaccinated</p>
                  <p className="text-sm text-gray-500">{pet.vaccination}</p>
                </div>
              </div>

              <div className={`flex items-center gap-4 rounded-xl border p-4 ${
                pet.neutered ? 'border-emerald-100 bg-emerald-50' : 'border-amber-100 bg-amber-50'
              }`}>
                {pet.neutered ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
                )}
                <div>
                  <p className="font-semibold text-gray-900">Neutered/Spayed</p>
                  <p className="text-sm text-gray-500">{pet.neutered ? 'Yes' : 'Not yet'}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
                <Stethoscope className="h-6 w-6 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Health Status</p>
                  <p className="text-sm text-gray-500">{pet.healthStatus}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Compatibility Cards */}
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Compatibility</h2>
            <div className="space-y-4">
              <div className={`flex items-center gap-4 rounded-xl border p-4 ${
                pet.goodWithKids ? 'border-emerald-100 bg-emerald-50' : 'border-red-100 bg-red-50'
              }`}>
                {pet.goodWithKids ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
                )}
                <div>
                  <p className="font-semibold text-gray-900">Good with Kids</p>
                  <p className="text-sm text-gray-500">{pet.goodWithKids ? 'Yes, very gentle and patient' : 'May not be suitable for young children'}</p>
                </div>
              </div>

              <div className={`flex items-center gap-4 rounded-xl border p-4 ${
                pet.goodWithPets ? 'border-emerald-100 bg-emerald-50' : 'border-red-100 bg-red-50'
              }`}>
                {pet.goodWithPets ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
                )}
                <div>
                  <p className="font-semibold text-gray-900">Good with Other Pets</p>
                  <p className="text-sm text-gray-500">{pet.goodWithPets ? 'Yes, gets along well with other animals' : 'Prefers to be the only pet'}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Owner Info Card */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12"
        >
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Current Owner</h2>
          <div className="rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <img
                src={pet.owner?.avatar || 'https://i.pravatar.cc/150?img=0'}
                alt={pet.owner?.name}
                className="h-16 w-16 rounded-full object-cover border-2 border-orange-200"
              />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{pet.owner?.name}</h3>
                <p className="mb-3 text-sm text-gray-500">Pet Owner since {pet.owner?.joinedDate}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-orange-400" />
                    {pet.owner?.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-orange-400" />
                    {pet.owner?.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Similar Pets */}
        {similarPets.length > 0 && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-16"
          >
            <h2 className="mb-8 text-2xl font-bold text-gray-900">Similar Pets You Might Like</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarPets.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <PetCard
                    pet={{ ...p, image: p.images?.[0] }}
                    isFavorite={favorites.includes(p.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Adoption Modal */}
      <AnimatePresence>
        {showAdoptionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setShowAdoptionModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Adopt {pet.name}</h3>
                <button
                  onClick={() => setShowAdoptionModal(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                >
                  <XCircle className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Full Name *</label>
                  <input
                    type="text"
                    value={adoptionForm.name}
                    onChange={(e) => setAdoptionForm({ ...adoptionForm, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Email *</label>
                  <input
                    type="email"
                    value={adoptionForm.email}
                    onChange={(e) => setAdoptionForm({ ...adoptionForm, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Phone *</label>
                  <input
                    type="tel"
                    value={adoptionForm.phone}
                    onChange={(e) => setAdoptionForm({ ...adoptionForm, phone: e.target.value })}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Message</label>
                  <textarea
                    value={adoptionForm.message}
                    onChange={(e) => setAdoptionForm({ ...adoptionForm, message: e.target.value })}
                    placeholder="Tell us why you'd like to adopt this pet..."
                    rows={3}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100 resize-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowAdoptionModal(false)}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAdoptionSubmit}
                  disabled={submitting}
                  className="flex-1 rounded-xl bg-gradient-to-r from-orange-400 to-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md disabled:opacity-60"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    'Submit Request'
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}