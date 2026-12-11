
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import GoogleSignInButton from '../../components/auth/GoogleSignInButton'

function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleGoogleLogin = () => {
    console.log('Google login will be connected next')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setError('')
    setIsLoading(true)

    try {
      const response = await fetch(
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

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password')
      }

      localStorage.setItem('accessToken', data.accessToken)

      localStorage.setItem(
        'user',
        JSON.stringify({
          id: data.id,
          fullName: data.fullName,
          email: data.email,
        })
      )

      navigate('/dashboard', { replace: true })

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your MoveMind AI journey."
    >
      <div className="space-y-6">

        <GoogleSignInButton onClick={handleGoogleLogin} />

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E3EAE5]" />
          <span className="text-xs font-medium text-[#8A9992]">
            OR CONTINUE WITH EMAIL
          </span>
          <div className="h-px flex-1 bg-[#E3EAE5]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#1C302D]"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-[#1C302D]"
              >
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#287C70] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-[#164C48] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

        </form>

        <p className="text-center text-sm text-[#596B65]">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#287C70] hover:underline"
          >
            Create an account
          </Link>
        </p>

      </div>
    </AuthLayout>
  )
}

export default LoginPage
