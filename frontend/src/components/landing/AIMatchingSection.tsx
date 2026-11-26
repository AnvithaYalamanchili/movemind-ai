
function AIMatchingSection() {
  return (
    <section className="bg-[#EAF2ED] py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:grid-cols-2">

        {/* Left content */}
        <div>
          <span className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#287C70]">
            Smarter apartment discovery
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#1C302D] md:text-5xl">
            Find an apartment that
            <span className="text-[#287C70]"> fits your life.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-[#596B65]">
            Finding a home is about more than rent and bedrooms.
            MoveMind AI considers your budget, preferences, lifestyle,
            and moving timeline to help you discover apartments
            that make sense for you.
          </p>

          <ul className="mt-8 space-y-4 text-[#1C302D]">
            <li className="flex gap-3">
              <span className="font-bold text-[#287C70]">✓</span>
              Personalized apartment recommendations
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-[#287C70]">✓</span>
              Matches based on your preferences
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-[#287C70]">✓</span>
              Clear explanations for every recommendation
            </li>
          </ul>

          <a
            href="/register"
            className="mt-9 inline-block rounded-lg bg-[#164C48] px-7 py-4 font-semibold text-white transition hover:bg-[#103C39]"
          >
            Discover Your Matches
          </a>
        </div>

        {/* Right matching preview */}
        <div className="rounded-2xl border border-[#E3EAE5] bg-white p-7 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#596B65]">Your apartment match</p>
              <h3 className="mt-1 text-xl font-bold text-[#1C302D]">
                Apartment recommendation
              </h3>
            </div>
            <span className="rounded-full bg-[#EAF2ED] px-3 py-2 text-sm font-semibold text-[#287C70]">
              AI Preview
            </span>
          </div>

          <div className="mt-8 flex items-center gap-6">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-[10px] border-[#B7D2C4]">
              <span className="text-3xl font-bold text-[#164C48]">94%</span>
            </div>

            <div>
              <h4 className="text-lg font-bold text-[#1C302D]">
                Strong preference match
              </h4>
              <p className="mt-2 text-sm leading-6 text-[#596B65]">
                This illustrative match fits your selected budget,
                preferred bedroom count, and apartment amenities.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-[#596B65]">Budget fit</span>
                <span className="font-semibold text-[#164C48]">Excellent</span>
              </div>
              <div className="h-2 rounded-full bg-[#EAF2ED]">
                <div className="h-2 w-[95%] rounded-full bg-[#287C70]" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-[#596B65]">Location preference</span>
                <span className="font-semibold text-[#164C48]">Great</span>
              </div>
              <div className="h-2 rounded-full bg-[#EAF2ED]">
                <div className="h-2 w-[88%] rounded-full bg-[#287C70]" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-[#596B65]">Amenities</span>
                <span className="font-semibold text-[#164C48]">Excellent</span>
              </div>
              <div className="h-2 rounded-full bg-[#EAF2ED]">
                <div className="h-2 w-[92%] rounded-full bg-[#287C70]" />
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#596B65]">
            Illustrative preview only. Actual recommendations will use
            your preferences and available listing information.
          </p>
        </div>

      </div>
    </section>
  )
}

export default AIMatchingSection
