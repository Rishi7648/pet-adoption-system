import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

// Layout
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'

// Pages
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Pets from './pages/Pets.jsx'
import PetDetails from './pages/PetDetails.jsx'
import GiveForAdoption from './pages/GiveForAdoption.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import UserDashboard from './pages/UserDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Contact from './pages/Contact.jsx'

// Common
import BackToTop from './components/common/BackToTop.jsx'
import Toast from './components/common/Toast.jsx'
import { useApp } from './context/AppContext.jsx'

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  const { toast } = useApp()
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const isDashboard =
    location.pathname.startsWith('/user-dashboard') ||
    location.pathname.startsWith('/admin-dashboard')

  if (isDashboard) {
    return (
      <div className="min-h-screen bg-background">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/user-dashboard"
              element={
                <PageWrapper>
                  <UserDashboard />
                </PageWrapper>
              }
            />

            <Route
              path="/admin-dashboard"
              element={
                <PageWrapper>
                  <AdminDashboard />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>

        <BackToTop />
        <Toast message={toast?.message} type={toast?.type} />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />

            <Route
              path="/about"
              element={
                <PageWrapper>
                  <About />
                </PageWrapper>
              }
            />

            <Route
              path="/pets"
              element={
                <PageWrapper>
                  <Pets />
                </PageWrapper>
              }
            />

            <Route
              path="/pets/:id"
              element={
                <PageWrapper>
                  <PetDetails />
                </PageWrapper>
              }
            />

            <Route
              path="/give-adoption"
              element={
                <PageWrapper>
                  <GiveForAdoption />
                </PageWrapper>
              }
            />

            <Route
              path="/login"
              element={
                <PageWrapper>
                  <Login />
                </PageWrapper>
              }
            />

            <Route
              path="/signup"
              element={
                <PageWrapper>
                  <Signup />
                </PageWrapper>
              }
            />

            <Route
              path="/contact"
              element={
                <PageWrapper>
                  <Contact />
                </PageWrapper>
              }
            />

            <Route
              path="*"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      {location.pathname !== '/login' &&
        location.pathname !== '/signup' && <Footer />}

      <BackToTop />

      <Toast message={toast?.message} type={toast?.type} />
    </div>
  )
}