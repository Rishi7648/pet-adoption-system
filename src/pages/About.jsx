import { motion } from 'framer-motion'
import { Heart, Shield, Users, Lightbulb, PawPrint } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'


const values = [
  { icon: Heart, title: 'Compassion', desc: 'Every decision we make is guided by love and empathy for animals and their humans.', color: 'text-rose-500' },
  { icon: Shield, title: 'Trust', desc: 'We build transparent, honest relationships with adopters, shelters, and volunteers.', color: 'text-teal-500' },
  { icon: Users, title: 'Community', desc: 'We foster a welcoming community of pet lovers who support one another.', color: 'text-orange-500' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We leverage technology to make pet adoption easier, faster, and more accessible.', color: 'text-amber-500' },
]


const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
}

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pet-gradient-hero relative overflow-hidden px-4 py-20 md:py-28">
        <div className="paw-pattern absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <PawPrint className="mx-auto mb-6 h-12 w-12 text-pet-orange" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-4 text-4xl font-extrabold md:text-5xl lg:text-6xl">
            About <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">PetPal</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We're on a mission to connect every pet with a loving home, making adoption simple, joyful, and life-changing.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="px-4 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-3 text-center text-3xl font-bold md:text-4xl">Our Mission</motion.h2>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass mx-auto max-w-3xl rounded-2xl p-8 text-center shadow-sm md:p-10">
            <p className="text-lg leading-relaxed text-muted-foreground">
              At PetPal, we believe that every animal deserves a safe, loving, and permanent home. Our platform bridges the gap between shelters brimming with wonderful pets and families eager to welcome them. By simplifying the adoption journey and providing trusted resources, we ensure that each match is built to last — because a pet isn't just a companion, they're family.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">Our Values</h2>
          <p className="mx-auto mb-10 max-w-xl text-center text-muted-foreground">The principles that drive everything we do.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div key={v.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="h-full rounded-xl border-0 bg-white dark:bg-gray-800 p-6 text-center shadow-md transition-shadow hover:shadow-lg">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-950/30">
                    <v.icon className={`h-7 w-7 ${v.color}`} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  )
}