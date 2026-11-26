
function ProviderCTA() {
  return (
    <section id="providers" className="px-6 py-24">
      <div className="mx-auto max-w-[1200px] overflow-hidden rounded-3xl bg-[#164C48]">
        <div className="grid items-center gap-10 px-8 py-14 md:grid-cols-2 md:px-16 md:py-20">

          {/* Content */}
          <div>
            <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-[#B7D2C4]">
              For property providers
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl">
              Have a property to rent?
              <span className="text-[#B7D2C4]"> Let renters find you.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/75">
              Bring your apartment listings to MoveMind AI.
              Connect with renters, showcase your available units,
              and manage inquiries from one place.
            </p>

            <a
              href="/provider/register"
              className="mt-9 inline-block rounded-lg bg-white px-7 py-4 font-semibold text-[#164C48] transition hover:bg-[#EAF2ED]"
            >
              Register as a Provider
            </a>
          </div>

          {/* Provider benefits */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-8">
            <h3 className="text-xl font-bold text-white">
              Manage your listings with ease
            </h3>

            <div className="mt-8 space-y-7">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xl text-[#B7D2C4]">
                  +
                </div>
                <div>
                  <h4 className="font-semibold text-white">
                    Showcase your properties
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Add property details, photos, amenities, and available units.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xl text-[#B7D2C4]">
                  ↗
                </div>
                <div>
                  <h4 className="font-semibold text-white">
                    Connect with renters
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Receive inquiries and tour requests from interested renters.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xl text-[#B7D2C4]">
                  ✓
                </div>
                <div>
                  <h4 className="font-semibold text-white">
                    Manage availability
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Keep your rental listings and unit information updated.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ProviderCTA