import HeroSection from '../components/home/HeroSection.jsx'
import FeaturedPets from '../components/home/FeaturedPets.jsx'
import PetCategories from '../components/home/PetCategories.jsx'
import AdoptionProcess from '../components/home/AdoptionProcess.jsx'
import WhyChooseUs from '../components/home/WhyChooseUs.jsx'
import Statistics from '../components/home/Statistics.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import Newsletter from '../components/home/Newsletter.jsx'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedPets />
      <PetCategories />
      <AdoptionProcess />
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
      <Newsletter />
    </>
  )
}
