
function HeroSection() {
  return (
    <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
      {/* Left content */}
      <div>
        <span className="mb-6 inline-block rounded-full bg-[#EAF2ED] px-4 py-2 text-sm font-medium text-[#287C70]">
          Your next chapter starts here
        </span>

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#1C302D] md:text-6xl">
          Find your place.
          <br />
          Plan your move.
          <br />
          <span className="text-[#287C70]">Start fresh.</span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-8 text-[#596B65]">
          Discover apartments that match your lifestyle and budget.
          Let MoveMind AI help you find a place and organize your move
          with less stress.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#explore"
            className="rounded-lg bg-[#164C48] px-7 py-4 font-semibold text-white hover:bg-[#103C39]"
          >
            Explore Apartments
          </a>

          <a
            href="#how-it-works"
            className="rounded-lg border border-[#E3EAE5] px-7 py-4 font-semibold text-[#164C48] hover:bg-[#EAF2ED]"
          >
            How It Works
          </a>
        </div>

        <p className="mt-8 text-sm text-[#596B65]">
          Apartment discovery and moving planning in one place.
        </p>
      </div>

      {/* Right image */}
      <div className="overflow-hidden rounded-2xl">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
          alt="Modern apartment living room"
          className="h-[420px] w-full object-cover"
        />
      </div>
    </section>
  )
}

export default HeroSection
