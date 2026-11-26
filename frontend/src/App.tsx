
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/layout/Navbar'

import HeroSection from './components/landing/HeroSection'
import ApartmentSearch from './components/landing/ApartmentSearch'
import FeaturedApartments from './components/landing/FeaturedApartments'
import AIMatchingSection from './components/landing/AIMatchingSection'
import MovingPlannerSection from './components/landing/MovingPlannerSection'
import HowItWorks from './components/landing/HowItWorks'
import ProviderCTA from './components/landing/ProviderCTA'

import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <Navbar />
      <main>
        <HeroSection />
        <ApartmentSearch />
        <FeaturedApartments />
        <AIMatchingSection />
        <MovingPlannerSection />
        <HowItWorks />
        <ProviderCTA />
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App