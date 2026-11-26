
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import GoogleSignInButton from '../../components/auth/GoogleSignInButton'

function RegisterPage() {
  const [role, setRole] = useState<'RENTER' | 'PROVIDER'>('RENTER')

  const handleGoogleSignup = () => {
    console.log('Google registration will be connected next')
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('Registration will be connected to backend')
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join MoveMind AI and make your next move easier."
    >
      <div className="space-y-6">

        <GoogleSignInButton onClick={handleGoogleSignup} />

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E3EAE5]" />
          <span className="text-xs font-medium text-[#8A9992]">
            OR SIGN UP WITH EMAIL
          </span>
          <div className="h-px flex-1 bg-[#E3EAE5]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="role" className="mb-2 block text-sm font-medium text-[#1C302D]">
              I want to join as
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('RENTER')}
                className={`rounded-xl border p-3 text-sm font-medium transition ${
                  role === 'RENTER'
                    ? 'border-[#287C70] bg-[#EAF2ED] text-[#164C48]'
                    : 'border-[#E3EAE5] bg-white text-[#596B65]'
                }`}
              >
                Renter
              </button>

              <button
                type="button"
                onClick={() => setRole('PROVIDER')}
                className={`rounded-xl border p-3 text-sm font-medium transition ${
                  role === 'PROVIDER'
                    ? 'border-[#287C70] bg-[#EAF2ED] text-[#164C48]'
                    : 'border-[#E3EAE5] bg-white text-[#596B65]'
                }`}
              >
                Property Provider
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-[#1C302D]">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#1C302D]">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#1C302D]">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="Create a password (minimum 8 characters)"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-[#1C302D]">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#164C48] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39]"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-sm text-[#596B65]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#287C70] hover:underline">
            Sign in
          </Link>
        </p>

      </div>
    </AuthLayout>
  )
}

export default RegisterPage
