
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
import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import DashboardPage from './pages/dashboard/DashboardPage'
import RenterOnboardingPage from './pages/onboarding/RenterOnboardingPage'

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

function ProtectedRoute({ children }: { children: ReactNode }) {
  const token = localStorage.getItem('accessToken')

  return token ? <>{children}</> : <Navigate to="/login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/onboarding" element={<RenterOnboardingPage />} />
        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  )
}

export default App