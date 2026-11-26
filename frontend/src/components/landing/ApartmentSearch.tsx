
function ApartmentSearch() {
  return (
    <section id="explore" className="relative z-10 mx-auto -mt-4 max-w-[1100px] px-6 pb-20">
      <div className="rounded-2xl border border-[#E3EAE5] bg-white p-6 shadow-xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#1C302D]">
            Find your next home
          </h2>
          <p className="mt-2 text-sm text-[#596B65]">
            Tell us what you're looking for.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#1C302D]">
              Location
            </label>
            <input
              type="text"
              placeholder="City, ZIP or neighborhood"
              className="w-full rounded-lg border border-[#E3EAE5] px-3 py-3 text-sm outline-none focus:border-[#287C70]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#1C302D]">
              Monthly budget
            </label>
            <select className="w-full rounded-lg border border-[#E3EAE5] bg-white px-3 py-3 text-sm outline-none focus:border-[#287C70]">
              <option value="">Any budget</option>
              <option>Under $1,000</option>
              <option>$1,000–$1,500</option>
              <option>$1,500–$2,000</option>
              <option>$2,000+</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#1C302D]">
              Bedrooms
            </label>
            <select className="w-full rounded-lg border border-[#E3EAE5] bg-white px-3 py-3 text-sm outline-none focus:border-[#287C70]">
              <option value="">Any</option>
              <option>Studio</option>
              <option>1 Bedroom</option>
              <option>2 Bedrooms</option>
              <option>3+ Bedrooms</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#1C302D]">
              Move-in date
            </label>
            <input
              type="date"
              className="w-full rounded-lg border border-[#E3EAE5] px-3 py-3 text-sm outline-none focus:border-[#287C70]"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              className="w-full rounded-lg bg-[#164C48] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39]"
            >
              Search Apartments
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ApartmentSearch