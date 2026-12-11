
import { useNavigate } from 'react-router-dom'

function DashboardPage() {
  const navigate = useNavigate()

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  )

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <header className="flex items-center justify-between border-b border-[#E3EAE5] bg-white px-8 py-5">
        <h1 className="text-xl font-bold text-[#164C48]">
          MoveMind AI
        </h1>

        <button
          onClick={handleLogout}
          className="rounded-xl bg-[#164C48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103C39]"
        >
          Logout
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-bold text-[#1C302D]">
          Welcome back, {user.fullName || 'User'}!
        </h2>

        <p className="mt-3 text-[#596B65]">
          Welcome to your MoveMind AI dashboard.
          Let's make your next move easier.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E3EAE5] bg-white p-6">
            <h3 className="font-semibold text-[#164C48]">
              Find Apartments
            </h3>
            <p className="mt-2 text-sm text-[#596B65]">
              Discover apartments that match your preferences.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E3EAE5] bg-white p-6">
            <h3 className="font-semibold text-[#164C48]">
              AI Recommendations
            </h3>
            <p className="mt-2 text-sm text-[#596B65]">
              Get personalized apartment recommendations.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E3EAE5] bg-white p-6">
            <h3 className="font-semibold text-[#164C48]">
              Moving Planner
            </h3>
            <p className="mt-2 text-sm text-[#596B65]">
              Organize your moving tasks and expenses.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage