
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DestinationMap from './DestinationMap'

type OnboardingData = {
  destinationCity: string
  destinationState: string
  destinationCountry: string
  preferredNeighborhood: string
  moveInDate: string | null
  moveInTimeframe: string
  accommodationType: string
  bedrooms: string
  bathrooms: string
  furnishingPreference: string
  budgetType: string
  minimumBudget: number | null
  maximumBudget: number | null
  utilitiesPreference: string
  amenities: string[]
  commutePreference: string
  hasPets: string
  roommateSearchPreference: string
  roommateLifestylePreferences: string[]
  onboardingCompleted: boolean
}

function DashboardPage() {
  const navigate = useNavigate()

  const [onboarding, setOnboarding] = useState<OnboardingData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOnboarding = async () => {
      try {
        const token = localStorage.getItem('accessToken')

        if (!token) {
          navigate('/login', { replace: true })
          return
        }

        const response = await fetch(
          'http://localhost:8082/api/v1/users/onboarding',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('accessToken')
          localStorage.removeItem('user')
          navigate('/login', { replace: true })
          return
        }

        if (!response.ok) {
          throw new Error('Unable to load your moving preferences.')
        }

        const data: OnboardingData = await response.json()

        if (data.onboardingCompleted === false) {
          navigate('/onboarding', { replace: true })
          return
        }

        setOnboarding(data)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong.'
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchOnboarding()
  }, [navigate])

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const firstName = user.fullName?.trim().split(' ')[0] || 'there'

  const hour = new Date().getHours()
  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 17
        ? 'Good afternoon'
        : 'Good evening'

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  const formatBudget = () => {
    if (!onboarding) return 'Not specified'

    const min = onboarding.minimumBudget
    const max = onboarding.maximumBudget

    if (min == null && max == null) return 'Not specified'

    const format = (value: number) =>
      `$${value.toLocaleString('en-US')}`

    if (min != null && max != null) {
      return `${format(min)} – ${format(max)}`
    }

    if (min != null) return `From ${format(min)}`
    return `Up to ${format(max!)}`
  }

  const formatMoveDate = () => {
    if (!onboarding) return 'Flexible'

    if (onboarding.moveInDate) {
      const [year, month, day] = onboarding.moveInDate
        .split('-')
        .map(Number)

      const date = new Date(year, month - 1, day)

      return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    }

    return onboarding.moveInTimeframe || 'Flexible'
  }

  const destination = onboarding
    ? [
        onboarding.destinationCity,
        onboarding.destinationState,
        onboarding.destinationCountry,
      ]
        .filter(Boolean)
        .join(', ')
    : ''

  const photos = {
    apartment:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    people:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85',
    moving:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1200&q=85',
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#F1EFE5] text-[#263B32]">

      {/* Top navigation */}
      <nav className="relative z-20 flex items-center justify-between border-b border-[#D9D6C9] px-6 py-5 sm:px-10 lg:px-16">

        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#174B3F]">
            MoveMind<span className="text-[#D4774C]">.</span>
          </h1>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[3px] text-[#899087]">
            Find your place. Make your move.
          </p>
        </div>

        <div className="hidden items-center gap-8 text-xs font-semibold text-[#68766C] md:flex">
          <span className="text-[#174B3F]">My journey</span>
          <span>Discover</span>
          <span>Roommates</span>
          <span>Moving planner</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-semibold">{user.fullName || 'Your account'}</p>
            <p className="text-[10px] text-[#899087]">Your personal space</p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-full border border-[#CFCDBF] px-4 py-2 text-xs font-semibold transition hover:bg-[#E4E1D5]"
          >
            Sign out
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-[1500px] px-5 py-8 sm:px-10 lg:px-16 lg:py-12">

        {/* Intro */}
        <section className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[3px] text-[#B06C4A]">
              {greeting}, {firstName} · Your moving atlas
            </p>

            <h2 className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-2px] text-[#183D32] sm:text-6xl lg:text-7xl">
              Somewhere new.
              <br />
              <span className="font-serif italic text-[#B46D4D]">
                Something wonderful.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#778077]">
            Every great chapter begins somewhere. Let's make your next move
            feel less like a task and more like a beginning.
          </p>
        </section>

        {isLoading ? (
          <div className="rounded-3xl border border-[#D9D6C9] bg-[#EAE7DA] p-10 text-center">
            <p className="text-sm text-[#68766C]">
              Preparing your moving atlas...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-white p-8">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-sm font-semibold text-[#174B3F] underline"
            >
              Try again
            </button>
          </div>
        ) : onboarding ? (
          <>
            {/* Destination feature */}
            <section className="relative overflow-hidden rounded-[30px] bg-[#1B493C] text-[#F4F0E5]">

              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">

                {/* Destination details */}
                <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-14">

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-9 bg-[#D78B64]" />
                      <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#D8B99E]">
                        Your next destination
                      </p>
                    </div>

                    <p className="mt-10 font-serif text-lg italic text-[#B9C9B9]">
                      The place you're heading to
                    </p>

                    <h3 className="mt-3 break-words text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                      {onboarding.destinationCity || 'Your next city'}
                      {onboarding.destinationState && (
                        <>
                          <span className="text-[#D78B64]">,</span>
                          <br />
                          <span className="font-serif italic text-[#D9B99E]">
                            {onboarding.destinationState}
                          </span>
                        </>
                      )}
                    </h3>

                    <p className="mt-4 text-sm text-[#B9C9B9]">
                      {onboarding.destinationCountry || ''}
                    </p>

                    {onboarding.preferredNeighborhood && (
                      <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#E3E5D9]">
                        <span>⌖</span>
                        {onboarding.preferredNeighborhood}
                      </div>
                    )}
                  </div>

                  <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/20 pt-7">

                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#AFC1B4]">
                        Planned move
                      </p>
                      <p className="mt-2 text-lg font-medium">
                        {formatMoveDate()}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#AFC1B4]">
                        Monthly budget
                      </p>
                      <p className="mt-2 text-lg font-medium">
                        {formatBudget()}
                      </p>
                    </div>

                  </div>
                </div>

                {/* Illustrated destination map */}
                {/* Interactive destination map */}
                <DestinationMap
                  city={onboarding.destinationCity}
                  state={onboarding.destinationState}
                  country={onboarding.destinationCountry}
                  neighborhood={onboarding.preferredNeighborhood}
                />

              </div>
            </section>

            {/* Personal profile index */}
            <section className="mt-14">

              <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#B06C4A]">
                    Your personal index / 001
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-[#183D32] sm:text-4xl">
                    The details of your next chapter.
                  </h3>
                </div>

                <p className="text-xs text-[#899087]">
                  Your saved onboarding preferences
                </p>
              </div>

              <div className="grid gap-px overflow-hidden rounded-2xl border border-[#D9D6C9] bg-[#D9D6C9] sm:grid-cols-2 lg:grid-cols-4">

                <div className="bg-[#F8F6EF] p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A0A092]">
                    01 / Budget
                  </p>
                  <p className="mt-7 font-serif text-2xl text-[#1B493C]">
                    {formatBudget()}
                  </p>
                  <p className="mt-2 text-xs text-[#899087]">
                    {onboarding.budgetType || 'Monthly budget'}
                  </p>
                </div>

                <div className="bg-[#F8F6EF] p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A0A092]">
                    02 / Home type
                  </p>
                  <p className="mt-7 font-serif text-xl text-[#1B493C]">
                    {onboarding.accommodationType || 'Not specified'}
                  </p>
                  <p className="mt-2 text-xs text-[#899087]">
                    {onboarding.bedrooms
                      ? `${onboarding.bedrooms} bedroom(s)`
                      : 'Bedrooms not specified'}
                  </p>
                </div>

                <div className="bg-[#F8F6EF] p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A0A092]">
                    03 / Move date
                  </p>
                  <p className="mt-7 font-serif text-xl text-[#1B493C]">
                    {formatMoveDate()}
                  </p>
                  <p className="mt-2 text-xs text-[#899087]">
                    Your preferred timeframe
                  </p>
                </div>

                <div className="bg-[#F8F6EF] p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A0A092]">
                    04 / Living
                  </p>
                  <p className="mt-7 font-serif text-xl text-[#1B493C]">
                    {onboarding.furnishingPreference || 'Flexible'}
                  </p>
                  <p className="mt-2 text-xs text-[#899087]">
                    {onboarding.hasPets
                      ? `Pets: ${onboarding.hasPets}`
                      : 'Pet preference not specified'}
                  </p>
                </div>

              </div>
            </section>

            {/* Lifestyle preferences */}
            {onboarding.amenities?.length > 0 && (
              <section className="mt-10 border-y border-[#D9D6C9] py-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B06C4A]">
                      Your lifestyle
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#183D32]">
                      What makes a place feel right?
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {onboarding.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-full border border-[#CFCDBF] px-4 py-2 text-xs text-[#52665A]"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* The three paths */}
            <section className="mt-16">

              <div className="mb-8">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#B06C4A]">
                  The MoveMind collection / 002
                </p>
                <h3 className="mt-2 max-w-2xl font-serif text-4xl leading-tight text-[#183D32] sm:text-5xl">
                  Three things to make
                  <span className="italic text-[#B46D4D]"> your move.</span>
                </h3>
              </div>

              <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">

                {/* Apartment feature */}
                <div className="group relative min-h-[430px] overflow-hidden rounded-[25px] bg-[#263F35]">

                  <img
                    src={photos.apartment}
                    alt="Warm and modern apartment interior"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#142D25]/90 via-[#142D25]/20 to-transparent" />

                  <div className="absolute left-7 top-7">
                    <span className="rounded-full bg-[#F1EFE5] px-4 py-2 text-[9px] font-bold uppercase tracking-[2px] text-[#1B493C]">
                      Collection 01
                    </span>
                  </div>

                  <div className="absolute bottom-0 p-8 sm:p-10">
                    <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#E4C3A7]">
                      Find your space
                    </p>
                    <h4 className="mt-3 max-w-md font-serif text-4xl text-white sm:text-5xl">
                      A place to call your own.
                    </h4>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
                      Discover apartments that match your budget,
                      preferences, and way of living.
                    </p>
                    <p className="mt-6 text-xs font-bold uppercase tracking-[2px] text-[#F1C5A4]">
                      Apartment discovery ↗
                    </p>
                  </div>
                </div>

                {/* Side features */}
                <div className="grid gap-5">

                  <div className="group relative min-h-[205px] overflow-hidden rounded-[25px] bg-[#D9E0D4]">

                    <img
                      src={photos.people}
                      alt="Friends spending time together"
                      className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-[#D9E0D4] via-[#D9E0D4]/90 to-transparent" />

                    <div className="relative z-10 flex h-full flex-col justify-between p-7">
                      <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#668174]">
                        Collection 02 / People
                      </p>
                      <div>
                        <h4 className="font-serif text-3xl text-[#1B493C]">
                          Better together.
                        </h4>
                        <p className="mt-2 max-w-xs text-xs leading-5 text-[#64776A]">
                          Meet compatible roommates and find your housing group.
                        </p>
                        <p className="mt-4 text-[10px] font-bold uppercase tracking-[2px] text-[#1B493C]">
                          Roommate discovery ↗
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="group relative min-h-[205px] overflow-hidden rounded-[25px] bg-[#E8D7C7]">

                    <img
                      src={photos.moving}
                      alt="Moving boxes prepared for relocation"
                      className="absolute inset-0 h-full w-full object-cover opacity-25 transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-[#E8D7C7] via-[#E8D7C7]/90 to-transparent" />

                    <div className="relative z-10 flex h-full flex-col justify-between p-7">
                      <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#9D7054]">
                        Collection 03 / Planning
                      </p>
                      <div>
                        <h4 className="font-serif text-3xl text-[#573D2D]">
                          Make the move.
                        </h4>
                        <p className="mt-2 max-w-xs text-xs leading-5 text-[#816B5A]">
                          Keep your tasks, moving costs, and deadlines together.
                        </p>
                        <p className="mt-4 text-[10px] font-bold uppercase tracking-[2px] text-[#815A40]">
                          Moving planner ↗
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Journey timeline */}
            <section className="mt-16 rounded-[25px] bg-[#E4E1D5] p-7 sm:p-10 lg:p-12">

              <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#B06C4A]">
                    Your journey / 003
                  </p>
                  <h3 className="mt-4 font-serif text-4xl leading-tight text-[#183D32]">
                    One step at a time.
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-[#758076]">
                    From finding the right home to settling into your new
                    neighborhood, keep your moving journey organized.
                  </p>
                </div>

                <div className="relative space-y-7">

                  <div className="absolute bottom-4 left-[15px] top-4 w-px bg-[#B8B7A9]" />

                  {[
                    ['01', 'Discover your home', 'Explore places that fit your needs.'],
                    ['02', 'Find your people', 'Connect with roommates and housing groups.'],
                    ['03', 'Prepare your move', 'Organize services, tasks, and expenses.'],
                    ['04', 'Settle in', 'Get ready to make your new place home.'],
                  ].map(([number, title, description]) => (
                    <div key={number} className="relative flex gap-5">
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A8AB9C] bg-[#E4E1D5] text-[10px] font-bold text-[#1B493C]">
                        {number}
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-[#29483A]">
                          {title}
                        </h4>
                        <p className="mt-1 text-xs text-[#7D867B]">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </section>

            {/* Closing statement */}
            <section className="py-20 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#B06C4A]">
                Wherever life takes you
              </p>

              <h3 className="mt-4 font-serif text-4xl text-[#183D32] sm:text-6xl">
                We'll help you find your place.
              </h3>

              <p className="mt-5 text-xs tracking-wide text-[#899087]">
                MOVE MINDFULLY. LIVE FULLY.
              </p>
            </section>

          </>
        ) : (
          <div className="rounded-3xl border border-[#D9D6C9] bg-[#EAE7DA] p-10 text-center">
            <p className="text-sm text-[#68766C]">
              No onboarding information found.
            </p>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-[#D9D6C9] px-6 py-7 text-center">
        <p className="font-serif text-lg italic text-[#557366]">
          MoveMind — A better way to move.
        </p>
        <p className="mt-2 text-[9px] font-semibold uppercase tracking-[2px] text-[#A0A092]">
          Find your place. Make your move.
        </p>
      </footer>

    </div>
  )
}

export default DashboardPage
