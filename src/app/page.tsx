const pillars = [
  { number: "01", title: "Learn with structure", description: "Bring courses, exams, skills, and personal learning goals into one workspace." },
  { number: "02", title: "Make material useful", description: "Turn notes, syllabi, and question papers into organized learning resources." },
  { number: "03", title: "Understand your progress", description: "Plan focused sessions, revisit topics, and build a clearer picture of your learning." },
];

const contributionAreas = ["Frontend & design systems", "Backend, database & APIs", "AI and document intelligence", "Testing, accessibility & docs"];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090b10] text-[#f4f5f7]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(91,93,255,0.18),transparent_48%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 sm:px-10">
        <header className="flex items-center justify-between border-b border-white/10 py-6">
          <a href="/" className="flex items-center gap-3" aria-label="Quantx home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500 text-lg font-black text-white">Q</span>
            <span className="text-xl font-semibold tracking-tight">quantx<span className="text-indigo-400">.</span></span>
          </a>
          <nav className="flex items-center gap-5 text-sm text-zinc-400">
            <a className="hidden transition hover:text-white sm:inline" href="#vision">Our vision</a>
            <a className="hidden transition hover:text-white sm:inline" href="#contribute">Contribute</a>
            <a className="rounded-full border border-white/15 px-4 py-2 text-white transition hover:border-indigo-400 hover:bg-white/5" href="https://github.com/Abhinavjs903/Quantx_Learning">GitHub ↗</a>
          </nav>
        </header>

        <section className="grid flex-1 items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-400/10 px-3 py-1.5 text-xs font-medium tracking-wide text-indigo-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> OPEN SOURCE · BUILT TO LEARN
            </div>
            <h1 className="max-w-3xl text-6xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-8xl">
              Learning,<br /><span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent">with direction.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">Quantx is an open learning platform in the making. Bring your materials, shape your learning path, and make every study session count.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="https://github.com/Abhinavjs903/Quantx_Learning/issues" className="rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400">Explore open issues ↗</a>
              <a href="https://github.com/Abhinavjs903/Quantx_Learning/blob/main/CONTRIBUTING.md" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5">How to contribute</a>
            </div>
            <p className="mt-5 text-xs text-zinc-600">Early foundation · Contributions and ideas are welcome</p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-8 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="relative rounded-3xl border border-white/10 bg-[#11141d]/90 p-5 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-sm font-medium"><span className="h-2 w-2 rounded-full bg-indigo-400" /> Your learning space</div>
                <span className="text-xs text-zinc-600">CONCEPT</span>
              </div>
              <div className="py-7">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Start with a goal</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">What do you want to learn?</p>
                <div className="mt-6 space-y-3">
                  {["A subject or course", "An exam or certification", "A skill or personal goal"].map((item, index) => (
                    <div key={item} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-400/10 text-xs font-semibold text-indigo-300">0{index + 1}</span>
                      <span className="text-sm text-zinc-300">{item}</span><span className="ml-auto text-zinc-600">↗</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-dashed border-indigo-400/20 bg-indigo-400/[0.05] p-4">
                <p className="text-sm font-medium text-indigo-200">Built in the open.</p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">This is an early visual direction, not a working dashboard. Help shape what comes next.</p>
              </div>
            </div>
            <div className="absolute -right-5 -top-5 hidden rounded-2xl border border-white/10 bg-[#171b27] px-4 py-3 text-xs text-zinc-400 shadow-xl sm:block"><span className="block text-lg font-semibold text-white">01</span> Start anywhere</div>
          </div>
        </section>

        <section id="vision" className="border-t border-white/10 py-16">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-300">The direction</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">One space. A better way to learn.</h2></div>
            <p className="max-w-sm text-sm leading-6 text-zinc-500">We are building the foundation with the community. These are product principles, not shipped features.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.number} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-indigo-400/30 hover:bg-white/[0.04]">
                <span className="text-xs font-medium tracking-widest text-indigo-300">{pillar.number}</span><h3 className="mt-7 text-xl font-semibold">{pillar.title}</h3><p className="mt-3 text-sm leading-6 text-zinc-500">{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contribute" className="mb-16 rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/10 via-[#11141d] to-cyan-500/[0.06] p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-300">Your ideas belong here</p><h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">The first version is just a starting point.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">Pick an issue, suggest a direction, improve the interface, or help build the core systems. We want contributors to challenge the design and make Quantx better.</p>
              <div className="mt-6 flex flex-wrap gap-2">{contributionAreas.map((area) => <span key={area} className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-zinc-400">{area}</span>)}</div>
            </div>
            <a href="https://github.com/Abhinavjs903/Quantx_Learning/issues" className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#10121a] transition hover:bg-indigo-100">Find your first issue ↗</a>
          </div>
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Quantx Learning · Open source, built together.</span>
          <div className="flex gap-5"><a className="transition hover:text-white" href="https://github.com/Abhinavjs903/Quantx_Learning">Repository</a><a className="transition hover:text-white" href="https://github.com/Abhinavjs903/Quantx_Learning/blob/main/CONTRIBUTING.md">Contributing guide</a></div>
        </footer>
      </div>
    </main>
  );
}
