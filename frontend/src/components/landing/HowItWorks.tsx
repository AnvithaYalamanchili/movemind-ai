
const steps = [
  {
    number: '01',
    title: 'Share your preferences',
    description:
      'Tell us your preferred location, budget, apartment size, amenities, and moving timeline.',
    icon: '⌕',
  },
  {
    number: '02',
    title: 'Discover your matches',
    description:
      'Explore apartments that fit your needs and compare your options with personalized recommendations.',
    icon: '⌂',
  },
  {
    number: '03',
    title: 'Plan your move',
    description:
      'Organize your moving tasks, track expenses, and keep your relocation on schedule.',
    icon: '✓',
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#287C70]">
            Simple process
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#1C302D] md:text-4xl">
            Your move, made simpler
          </h2>

          <p className="mt-4 leading-7 text-[#596B65]">
            From discovering your next apartment to settling into your new
            home, MoveMind AI helps you stay organized at every step.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-[#E3EAE5] bg-[#F7F8F5] p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-[#287C70]">
                  STEP {step.number}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2ED] text-2xl text-[#164C48]">
                  {step.icon}
                </div>
              </div>

              <h3 className="mt-8 text-xl font-bold text-[#1C302D]">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#596B65]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
