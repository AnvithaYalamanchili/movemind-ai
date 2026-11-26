
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    console.log('Password reset will be connected to backend')
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email address and we'll help you reset your password."
    >
      {submitted ? (
        <div className="rounded-xl border border-[#E3EAE5] bg-white p-5">
          <h2 className="font-semibold text-[#164C48]">
            Check your email
          </h2>
          <p className="mt-2 text-sm text-[#596B65]">
            If an account exists for {email}, you'll receive instructions
            to reset your password.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 text-sm font-semibold text-[#287C70] hover:underline"
          >
            Try another email
          </button>
        </div>
      ) : (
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

          <button
            type="submit"
            className="w-full rounded-xl bg-[#164C48] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39]"
          >
            Send Reset Instructions
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-[#596B65]">
        Remember your password?{' '}
        <Link
          to="/login"
          className="font-semibold text-[#287C70] hover:underline"
        >
          Back to Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
