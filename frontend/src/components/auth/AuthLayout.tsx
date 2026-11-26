
import { Link } from 'react-router-dom'

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#F7F8F5]">

      {/* Left side - Branding */}
      <div className="hidden lg:flex flex-col justify-between bg-[#164C48] p-12 text-white">
        <Link to="/" className="text-2xl font-bold">
          MoveMind AI
        </Link>

        <div className="max-w-lg">
          <p className="text-4xl font-bold leading-tight">
            Find your place.
            <br />
            Plan your move.
            <br />
            Start fresh.
          </p>

          <p className="mt-6 text-white/75 leading-relaxed">
            Discover apartments that match your lifestyle and
            organize your move with confidence.
          </p>
        </div>

        <p className="text-sm text-white/60">
          © 2026 MoveMind AI. All rights reserved.
        </p>
      </div>

      {/* Right side - Authentication form */}
      <div className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">

          <Link
            to="/"
            className="text-xl font-bold text-[#164C48] lg:hidden"
          >
            MoveMind AI
          </Link>

          <div className="mt-10 lg:mt-0">
            <h1 className="text-3xl font-bold text-[#1C302D]">
              {title}
            </h1>

            <p className="mt-2 text-[#596B65]">
              {subtitle}
            </p>
          </div>

          <div className="mt-8">
            {children}
          </div>

        </div>
      </div>
    </div>
  )
}

export default AuthLayout