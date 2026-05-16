import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Heart, Upload, X, ImagePlus, PawPrint, Dog, Cat, Bird,
  Rabbit, User, Mail, Phone, MapPin, Loader2
} from 'lucide-react'
import { useApp } from '../context/AppContext'

// ✅ Nepal locations
const locations = [
  'Kathmandu',
  'Pokhara',
  'Lalitpur',
  'Bhaktapur',
  'Biratnagar',
  'Birgunj',
  'Butwal',
  'Dharan',
  'Hetauda',
  'Nepalgunj',
  'Itahari',
  'Dhangadhi'
]

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const petTypes = ['Dog', 'Cat', 'Bird', 'Rabbit']
const petSizes = ['Small', 'Medium', 'Large']
const petGenders = ['Male', 'Female']
const petIcons = { Dog, Cat, Bird, Rabbit }

export default function GiveForAdoption() {
  const navigate = useNavigate()
  const { addPet, isLoggedIn, showToast } = useApp()
  const fileInputRef = useRef(null)

  const [images, setImages] = useState([])
  const [dragActive, setDragActive] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    name: '',
    type: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    size: 'Medium',
    vaccination: 'Fully Vaccinated',
    location: '',
    color: '',
    weight: '',
    description: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'))
    addImageFiles(files)
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'))
    addImageFiles(files)
  }

  const addImageFiles = (files) => {
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImages((prev) => {
          if (prev.length >= 5) return prev
          return [...prev, { file, preview: e.target.result }]
        })
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Pet name is required'
    if (!form.breed.trim()) newErrors.breed = 'Breed is required'
    if (!form.age || Number(form.age) <= 0) newErrors.age = 'Valid age is required'
    if (!form.color.trim()) newErrors.color = 'Color is required'
    if (!form.weight || Number(form.weight) <= 0) newErrors.weight = 'Valid weight is required'
    if (!form.description.trim()) newErrors.description = 'Description is required'
    if (!form.contactName.trim()) newErrors.contactName = 'Contact name is required'
    if (!form.contactEmail.trim()) newErrors.contactEmail = 'Contact email is required'
    else if (!/\S+@\S+\.\S+/.test(form.contactEmail)) newErrors.contactEmail = 'Invalid email format'
    if (!form.contactPhone.trim()) newErrors.contactPhone = 'Contact phone is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!isLoggedIn) {
      showToast('Please log in to list a pet for adoption.', 'warning')
      navigate('/login')
      return
    }

    if (!validate()) {
      showToast('Please fix the errors in the form.', 'warning')
      return
    }

    setSubmitting(true)

    setTimeout(() => {
      addPet({
        name: form.name,
        type: form.type,
        breed: form.breed,
        age: Number(form.age),
        gender: form.gender,
        size: form.size,
        vaccination: form.vaccination,
        location: form.location,
        color: form.color,
        weight: Number(form.weight),
        description: form.description,
        longDescription: form.description,
        images: images.length > 0 ? images.map((img) => img.preview) : ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop'],
        image: images.length > 0 ? images[0].preview : 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop',
        vaccinated: form.vaccination === 'Fully Vaccinated',
        neutered: false,
        goodWithKids: true,
        goodWithPets: true,
        healthStatus: 'Good - Awaiting vet checkup',
        adoptionFee: 0,
        featured: false,
      })
      setSubmitting(false)
      showToast(`${form.name} has been listed for adoption!`, 'success')
      navigate('/pets')
    }, 1500)
  }

  const inputClass = (fieldName) =>
    `w-full rounded-xl border bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:bg-white focus:ring-2 ${
      errors[fieldName]
        ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
        : 'border-gray-200 focus:border-orange-400 focus:ring-orange-100'
    }`

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 py-10 px-4">
      <motion.div
        className="mx-auto max-w-2xl"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100">
            <Heart className="h-7 w-7 text-orange-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Give for Adoption</h1>
          <p className="mt-1 text-sm text-gray-500">Help your pet find a loving new home</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Image Upload */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <h2 className="mb-4 text-base font-semibold text-gray-800 flex items-center gap-2">
              <ImagePlus className="h-4 w-4 text-orange-400" /> Pet Photos
            </h2>
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                dragActive ? 'border-orange-400 bg-orange-50' : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/50'
              }`}
            >
              <Upload className="mx-auto mb-2 h-8 w-8 text-gray-400" />
              <p className="text-sm text-gray-500">Drag & drop or click to upload (max 5)</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
            </div>
            {images.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {images.map((img, i) => (
                  <div key={i} className="relative h-20 w-20 overflow-hidden rounded-lg border border-gray-200">
                    <img src={img.preview} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute right-0.5 top-0.5 rounded-full bg-white/80 p-0.5 text-gray-600 hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pet Details */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <h2 className="mb-4 text-base font-semibold text-gray-800 flex items-center gap-2">
              <PawPrint className="h-4 w-4 text-orange-400" /> Pet Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">

              {/* Pet Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Pet Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g., Buddy"
                  className={inputClass('name')}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              {/* Pet Type */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Pet Type *</label>
                <div className="flex gap-2">
                  {petTypes.map((type) => {
                    const Icon = petIcons[type]
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, type }))}
                        className={`flex flex-1 flex-col items-center gap-1 rounded-xl border py-2 text-xs font-medium transition-colors ${
                          form.type === type
                            ? 'border-orange-400 bg-orange-50 text-orange-600'
                            : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-orange-200'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Breed */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Breed *</label>
                <input
                  type="text"
                  name="breed"
                  value={form.breed}
                  onChange={handleChange}
                  placeholder="e.g., Labrador"
                  className={inputClass('breed')}
                />
                {errors.breed && <p className="mt-1 text-xs text-red-500">{errors.breed}</p>}
              </div>

              {/* Age */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Age (years) *</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="e.g., 2"
                  min="0"
                  step="0.1"
                  className={inputClass('age')}
                />
                {errors.age && <p className="mt-1 text-xs text-red-500">{errors.age}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Gender *</label>
                <div className="flex gap-2">
                  {petGenders.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, gender: g }))}
                      className={`flex-1 rounded-xl border py-2 text-sm font-medium transition-colors ${
                        form.gender === g
                          ? 'border-orange-400 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-orange-200'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Size *</label>
                <div className="flex gap-2">
                  {petSizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, size: s }))}
                      className={`flex-1 rounded-xl border py-2 text-sm font-medium transition-colors ${
                        form.size === s
                          ? 'border-orange-400 bg-orange-50 text-orange-600'
                          : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-orange-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Color *</label>
                <input
                  type="text"
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  placeholder="e.g., Golden"
                  className={inputClass('color')}
                />
                {errors.color && <p className="mt-1 text-xs text-red-500">{errors.color}</p>}
              </div>

              {/* ✅ Weight in kg — no lbs */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Weight (kg) *</label>
                <input
                  type="number"
                  name="weight"
                  value={form.weight}
                  onChange={handleChange}
                  placeholder="e.g., 25"
                  min="0"
                  step="0.1"
                  className={inputClass('weight')}
                />
                {errors.weight && <p className="mt-1 text-xs text-red-500">{errors.weight}</p>}
              </div>

              {/* Vaccination */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Vaccination *</label>
                <select
                  name="vaccination"
                  value={form.vaccination}
                  onChange={handleChange}
                  className={inputClass('vaccination')}
                >
                  <option>Fully Vaccinated</option>
                  <option>Partially Vaccinated</option>
                  <option>Not Vaccinated</option>
                </select>
              </div>

              {/* ✅ Location — free text input, no suggestions */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g., Kathmandu"
                  autoComplete="off"
                  className={inputClass('location')}
                />
                {errors.location && <p className="mt-1 text-xs text-red-500">{errors.location}</p>}
              </div>

            </div>

            {/* Description */}
            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-gray-700">Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Tell us about your pet's personality, habits, and why you're giving them up for adoption..."
                rows={4}
                className={inputClass('description')}
              />
              {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
            </div>
          </div>

          {/* Contact Info */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <h2 className="mb-4 text-base font-semibold text-gray-800 flex items-center gap-2">
              <User className="h-4 w-4 text-orange-400" /> Contact Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Your Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="contactName"
                    value={form.contactName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className={`${inputClass('contactName')} pl-10`}
                  />
                </div>
                {errors.contactName && <p className="mt-1 text-xs text-red-500">{errors.contactName}</p>}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Email *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="contactEmail"
                    value={form.contactEmail}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputClass('contactEmail')} pl-10`}
                  />
                </div>
                {errors.contactEmail && <p className="mt-1 text-xs text-red-500">{errors.contactEmail}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-700">Phone *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    name="contactPhone"
                    value={form.contactPhone}
                    onChange={handleChange}
                    placeholder="+977-XXXXXXXXXX"
                    className={`${inputClass('contactPhone')} pl-10`}
                  />
                </div>
                {errors.contactPhone && <p className="mt-1 text-xs text-red-500">{errors.contactPhone}</p>}
              </div>

            </div>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full rounded-2xl bg-orange-500 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-orange-600 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Heart className="h-4 w-4" />
                List for Adoption
              </>
            )}
          </motion.button>

        </form>
      </motion.div>
    </div>
  )
}