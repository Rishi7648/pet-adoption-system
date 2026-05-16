import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, PawPrint, SearchX } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { petsData } from '../data/pets'
import { useApp } from '../context/AppContext'
import PetCard from '../components/pets/PetCard'

const petTypes = ['All', 'Dog', 'Cat', 'Bird', 'Rabbit']
const genders = ['All', 'Male', 'Female']
const ageRanges = ['All', '0-1 years', '1-3 years', '3-5 years', '5+ years']

export default function Pets() {
  const navigate = useNavigate()
  const { toggleFavorite, favorites, showToast } = useApp()

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [genderFilter, setGenderFilter] = useState('All')
  const [ageFilter, setAgeFilter] = useState('All')
  const [visibleCount, setVisibleCount] = useState(6)
  const [loading, setLoading] = useState(false)

  const filteredPets = useMemo(() => {
    return petsData.filter((pet) => {
      const matchesSearch =
        search.trim() === '' ||
        pet.name.toLowerCase().includes(search.toLowerCase()) ||
        pet.breed.toLowerCase().includes(search.toLowerCase()) ||
        pet.description.toLowerCase().includes(search.toLowerCase())

      const matchesType = typeFilter === 'All' || pet.type === typeFilter
      const matchesGender = genderFilter === 'All' || pet.gender === genderFilter

      let matchesAge = true
      if (ageFilter !== 'All') {
        const age = pet.age
        if (ageFilter === '0-1 years') matchesAge = age <= 1
        else if (ageFilter === '1-3 years') matchesAge = age > 1 && age <= 3
        else if (ageFilter === '3-5 years') matchesAge = age > 3 && age <= 5
        else if (ageFilter === '5+ years') matchesAge = age > 5
      }

      return matchesSearch && matchesType && matchesGender && matchesAge
    })
  }, [search, typeFilter, genderFilter, ageFilter])

  const visiblePets = filteredPets.slice(0, visibleCount)
  const hasMore = visibleCount < filteredPets.length

  const loadMore = () => {
    setLoading(true)
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6)
      setLoading(false)
    }, 500)
  }

  const resetFilters = () => {
    setSearch('')
    setTypeFilter('All')
    setGenderFilter('All')
    setAgeFilter('All')
    setVisibleCount(6)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pet-gradient-hero relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0 paw-pattern opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 text-4xl font-extrabold text-gray-900 md:text-5xl"
          >
            Find Your <span className="text-orange-500">Perfect Pet</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            {filteredPets.length} pet{filteredPets.length !== 1 ? 's' : ''} available for adoption
          </motion.p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-0 z-30 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setVisibleCount(6) }}
                placeholder="Search by name, breed, or description..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Filter dropdowns */}
            <div className="flex flex-wrap gap-2">
              <select
                value={typeFilter}
                onChange={(e) => { setTypeFilter(e.target.value); setVisibleCount(6) }}
                className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              >
                {petTypes.map((t) => (
                  <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
                ))}
              </select>

              <select
                value={genderFilter}
                onChange={(e) => { setGenderFilter(e.target.value); setVisibleCount(6) }}
                className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              >
                {genders.map((g) => (
                  <option key={g} value={g}>{g === 'All' ? 'All Genders' : g}</option>
                ))}
              </select>

              <select
                value={ageFilter}
                onChange={(e) => { setAgeFilter(e.target.value); setVisibleCount(6) }}
                className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              >
                {ageRanges.map((a) => (
                  <option key={a} value={a}>{a === 'All' ? 'All Ages' : a}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Pet Grid */}
      <section className="py-10 px-6">
        <div className="mx-auto max-w-6xl">
          {filteredPets.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                <SearchX className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">No pets found</h3>
              <p className="mb-6 max-w-sm text-gray-500">
                Try adjusting your search or filters to find your perfect companion.
              </p>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-orange-600 px-6 py-2.5 font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visiblePets.map((pet, i) => (
                    <motion.div
                      key={pet.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <PetCard
                        pet={{ ...pet, image: pet.images?.[0] }}
                        isFavorite={favorites.includes(pet.id)}
                        onToggleFavorite={toggleFavorite}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Skeleton loading placeholders */}
                {loading &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={`skeleton-${i}`}
                      className="animate-pulse rounded-2xl border border-gray-100 bg-white p-5"
                    >
                      <div className="mb-4 h-56 rounded-xl bg-gray-200" />
                      <div className="mb-2 h-5 w-2/3 rounded bg-gray-200" />
                      <div className="mb-2 h-4 w-1/2 rounded bg-gray-200" />
                      <div className="mb-4 h-4 w-3/4 rounded bg-gray-200" />
                      <div className="flex gap-3">
                        <div className="h-10 flex-1 rounded-lg bg-gray-200" />
                        <div className="h-10 flex-1 rounded-lg bg-gray-200" />
                      </div>
                    </div>
                  ))}
              </div>

              {/* Load More */}
              {hasMore && (
                <div className="mt-10 text-center">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={loadMore}
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-orange-600 px-8 py-3 font-semibold text-white shadow-md shadow-orange-500/20 transition-shadow hover:shadow-lg disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Loading...
                      </>
                    ) : (
                      <>
                        Load More
                        <SlidersHorizontal className="h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                  <p className="mt-2 text-sm text-gray-400">
                    Showing {visiblePets.length} of {filteredPets.length}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}