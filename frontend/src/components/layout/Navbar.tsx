
function Navbar() {
  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold tracking-tight text-[#164C48]">
          MoveMind<span className="text-[#287C70]"> AI</span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#explore" className="text-sm text-[#596B65] hover:text-[#164C48]">
            Explore
          </a>
          <a href="#how-it-works" className="text-sm text-[#596B65] hover:text-[#164C48]">
            How it works
          </a>
          <a href="#providers" className="text-sm text-[#596B65] hover:text-[#164C48]">
            For Providers
          </a>
        </div>

        {/* Authentication buttons */}
        <div className="flex items-center gap-4">
          <a href="/login" className="hidden text-sm font-medium text-[#164C48] sm:block">
            Log in
          </a>
          <a
            href="/register"
            className="rounded-lg bg-[#164C48] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103C39]"
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar