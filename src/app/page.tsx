
const games = [
  { name: "Royal Slots", category: "SLOT LOUNGE", icon: "👑", color: "from-amber-700/40 to-yellow-950/20" },
  { name: "Dragon Fortune", category: "ASIAN CLASSICS", icon: "🐉", color: "from-red-900/50 to-amber-950/20" },
  { name: "Golden Palace", category: "TABLE GAMES", icon: "🏛️", color: "from-yellow-800/40 to-stone-950/20" },
  { name: "Lucky 9", category: "ARCADE LOUNGE", icon: "🎴", color: "from-emerald-900/40 to-slate-950/20" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090c13] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090c13]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#" className="text-xl font-black tracking-tight sm:text-2xl">
            <span className="text-[#e5c477]">PLAY</span>WINCLUB
            <span className="text-[#e5c477]">88</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-[#e5c477]">Home</a>
            <a href="#games" className="hover:text-[#e5c477]">Game Lounge</a>
            <a href="#about" className="hover:text-[#e5c477]">About Us</a>
          </nav>

          <div className="flex gap-2">
            <a href="#member" className="rounded-lg border border-[#b99755] px-4 py-2 text-sm text-[#e5c477]">
              Member Login
            </a>
            <a href="#member" className="hidden rounded-lg bg-[#c5a15c] px-4 py-2 text-sm font-bold text-black sm:block">
              Join Club
            </a>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(164,119,48,0.18),transparent_65%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <div className="mb-7 inline-flex rounded-full border border-[#c5a15c]/40 bg-[#c5a15c]/10 px-4 py-2 text-xs font-semibold tracking-[0.25em] text-[#e5c477]">
              THE PREMIUM GAMING EXPERIENCE
            </div>

            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              ENTER THE
              <br />
              <span className="text-[#e5c477]">WORLD OF</span>
              <br />
              IMPERIAL PLAY.
            </h1>

            <p className="mt-7 max-w-lg leading-8 text-gray-400">
              Discover a premium entertainment destination inspired by
              royal Asian heritage, timeless elegance and modern design.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#games" className="rounded-lg bg-gradient-to-r from-[#b38a43] to-[#e8ce8a] px-7 py-4 font-bold text-[#101010] transition hover:brightness-110">
                EXPLORE GAME LOUNGE
              </a>
              <a href="#about" className="rounded-lg border border-white/20 px-7 py-4 font-semibold hover:border-[#e5c477]">
                DISCOVER MORE
              </a>
            </div>

            <p className="mt-5 text-xs text-gray-500">
              Demo entertainment environment · No real-money wagering
            </p>
          </div>

          <div className="relative flex min-h-[360px] items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full border border-[#c5a15c]/20 shadow-[0_0_100px_rgba(197,161,92,0.12)]" />
            <div className="absolute h-60 w-60 rounded-full border border-[#c5a15c]/30" />
            <div className="relative text-center">
              <div className="text-8xl drop-shadow-[0_0_35px_rgba(229,196,119,0.3)]">♛</div>
              <div className="mt-5 text-3xl font-black tracking-[0.2em] text-[#e5c477]">
                IMPERIAL
              </div>
              <div className="mt-2 text-xs tracking-[0.6em] text-gray-400">
                PLAYWINCLUB88
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="border-y border-white/10 bg-[#0d111b] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.3em] text-[#c5a15c]">DISCOVER</p>
              <h2 className="text-3xl font-bold md:text-4xl">The Game Lounge</h2>
              <p className="mt-3 text-sm text-gray-400">Explore our entertainment categories.</p>
            </div>
            <span className="rounded-full border border-[#c5a15c]/30 px-4 py-2 text-xs text-[#e5c477]">
              DEMO PREVIEW
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {games.map((game) => (
              <div key={game.name} className={`group rounded-2xl border border-white/10 bg-gradient-to-br ${game.color} p-6 transition hover:-translate-y-1 hover:border-[#c5a15c]/60`}>
                <div className="flex h-36 items-center justify-center text-7xl transition group-hover:scale-110">
                  {game.icon}
                </div>
                <p className="mt-5 text-[10px] font-bold tracking-[0.25em] text-[#c5a15c]">
                  {game.category}
                </p>
                <h3 className="mt-2 text-xl font-bold">{game.name}</h3>
                <p className="mt-3 text-xs text-gray-400">Coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-[#c5a15c]/20 bg-gradient-to-br from-[#191714] to-[#0d111b] p-10 text-center md:p-16">
          <div className="text-4xl text-[#e5c477]">♛</div>
          <h2 className="mt-5 text-3xl font-bold">Your Game. Your Club.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            PLAYWINCLUB88 brings together premium design, entertainment
            and a distinctive royal-inspired identity.
          </p>
        </div>
      </section>

      <section id="member" className="border-t border-white/10 bg-[#0d111b] px-6 py-12 text-center">
        <h2 className="text-xl font-bold">Member Area</h2>
        <p className="mt-2 text-sm text-gray-400">
          Account services will be introduced in a later development phase.
        </p>
      </section>

      <footer className="border-t border-white/10 px-6 py-7 text-center text-xs text-gray-500">
        <p className="font-bold tracking-widest text-[#c5a15c]">PLAYWINCLUB88</p>
        <p className="mt-3">© 2026 PLAYWINCLUB88. All rights reserved.</p>
        <p className="mt-2">Demo environment. No real-money gambling is available.</p>
      </footer>
    </main>
  );
}
