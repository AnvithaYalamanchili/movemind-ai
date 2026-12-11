
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import GoogleSignInButton from '../../components/auth/GoogleSignInButton'

type RegisterApiResponse = {
  id?: string
  message?: string
  error?: string
  detail?: string
}

function RegisterPage() {
  const navigate = useNavigate()

  const [role, setRole] = useState<'RENTER' | 'PROVIDER'>('RENTER')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGoogleSignup = () => {
    console.log('Google registration will be connected next')
  }

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      // Step 1: Register the user
      const registerResponse = await fetch(
        'http://localhost:8081/api/v1/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName,
            email,
            password,
            role,
          }),
        }
      )

      const registerData: RegisterApiResponse =
        await registerResponse.json().catch(() => ({}))

      if (!registerResponse.ok) {
        throw new Error(
          registerData.message ||
          registerData.detail ||
          registerData.error ||
          'Registration failed. Please try again.'
        )
      }

      // Step 2: Automatically log in the newly registered user
      const loginResponse = await fetch(
        'http://localhost:8081/api/v1/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      )

      const loginData = await loginResponse.json()

      if (!loginResponse.ok) {
        throw new Error(
          loginData.message ||
          'Account created successfully, but automatic login failed. Please sign in.'
        )
      }

      // Step 3: Store authentication information
      localStorage.setItem('accessToken', loginData.accessToken)

      localStorage.setItem(
        'user',
        JSON.stringify({
          id: loginData.id,
          fullName: loginData.fullName,
          email: loginData.email,
        })
      )

      // Step 4: Navigate to onboarding
      navigate('/onboarding', { replace: true })

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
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

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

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
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#164C48] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Account'}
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
