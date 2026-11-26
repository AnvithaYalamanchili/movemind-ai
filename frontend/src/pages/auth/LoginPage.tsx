
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'
import GoogleSignInButton from '../../components/auth/GoogleSignInButton'

function LoginPage() {
  const handleGoogleLogin = () => {
    console.log('Google login will be connected next')
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('Email login will be connected to backend')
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
              placeholder="Enter your password"
              className="w-full rounded-xl border border-[#E3EAE5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#287C70] focus:ring-2 focus:ring-[#287C70]/10"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#164C48] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39]"
          >
            Sign In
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
