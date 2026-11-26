
const apartments = [
  {
    id: 1,
    name: 'The Grand Residence',
    location: 'Austin, Texas',
    price: 1450,
    beds: 2,
    baths: 2,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    tag: 'Popular',
  },
  {
    id: 2,
    name: 'The Urban Nest',
    location: 'Dallas, Texas',
    price: 1250,
    beds: 1,
    baths: 1,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0',
    tag: 'Great value',
  },
  {
    id: 3,
    name: 'Parkside Apartments',
    location: 'Charlotte, North Carolina',
    price: 1750,
    beds: 3,
    baths: 2,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea',
    tag: 'New listing',
  },
]

function FeaturedApartments() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#287C70]">
            Explore homes
          </p>
          <h2 className="text-3xl font-bold text-[#1C302D] md:text-4xl">
            Featured apartments
          </h2>
          <p className="mt-3 text-[#596B65]">
            Discover spaces that could feel like home.
          </p>
        </div>

        <a
          href="#explore"
          className="font-semibold text-[#164C48] hover:text-[#287C70]"
        >
          View all apartments →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {apartments.map((apartment) => (
          <article
            key={apartment.id}
            className="overflow-hidden rounded-2xl border border-[#E3EAE5] bg-white transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative">
              <img
                src={apartment.image}
                alt={apartment.name}
                className="h-60 w-full object-cover"
              />

              <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#164C48]">
                {apartment.tag}
              </span>

              <button
                type="button"
                aria-label={`Save ${apartment.name}`}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg text-[#164C48] shadow"
              >
                ♡
              </button>
            </div>

            <div className="p-5">
              <p className="text-sm text-[#596B65]">{apartment.location}</p>

              <h3 className="mt-2 text-xl font-bold text-[#1C302D]">
                {apartment.name}
              </h3>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-xl font-bold text-[#164C48]">
                  ${apartment.price.toLocaleString()}
                  <span className="text-sm font-normal text-[#596B65]">
                    /month
                  </span>
                </p>
              </div>

              <div className="mt-4 flex gap-5 border-t border-[#E3EAE5] pt-4 text-sm text-[#596B65]">
                <span>{apartment.beds} Beds</span>
                <span>{apartment.baths} Baths</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeaturedApartments
