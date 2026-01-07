export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-10 md:p-14">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,215,140,0.25),transparent_60%)] blur-2xl" />
        </div>

        <div className="relative grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-200/80" />
              Crafted to order • Shipped direct from the maker
            </div>

            <h1 className="font-display text-4xl leading-[1.05] tracking-[0.08em] uppercase md:text-5xl">
              Forge a bat
              <span className="block text-zinc-300">worthy of legend.</span>
            </h1>

            <p className="max-w-xl font-ui text-sm leading-7 text-zinc-300 md:text-base">
              The Cricket Armory is a bespoke configurator — choose a theme, select
              your components, and commission a weapon made for your hands.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="/forge"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200"
              >
                Enter the Forge
              </a>
              <a
                href="/themes"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Themes
              </a>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-4 pt-4 text-xs text-zinc-400">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-white">1</div>
                <div className="mt-1">Choose a theme</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-white">2</div>
                <div className="mt-1">Assemble parts</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-white">3</div>
                <div className="mt-1">Commission build</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
              <div className="font-display text-xs tracking-[0.22em] uppercase text-zinc-300">
                Featured Line
              </div>
              <div className="mt-2 font-display text-2xl tracking-[0.12em] uppercase">
                Excalibur
              </div>
              <p className="mt-3 font-ui text-sm leading-7 text-zinc-300">
                Royal metals, gemstone crests, and carved runes — a bat that looks
                commissioned, not purchased.
              </p>
              <a
                href="/forge?theme=excalibur"
                className="mt-5 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
              >
                Forge Excalibur →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { name: "Excalibur Line", desc: "Royal metals, gemstone crests, carved runes.", slug: "excalibur" },
          { name: "Shogun Forge", desc: "Discipline, lacquer tones, steel geometry, crests.", slug: "shogun" },
          { name: "Spartan Foundry", desc: "Bronze grit, battle-worn texture, leather wrap.", slug: "spartan" },
        ].map((t) => (
          <a
            key={t.slug}
            href={`/themes/${t.slug}`}
            className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.06]"
          >
            <div className="font-display text-sm tracking-[0.22em] uppercase text-zinc-300">
              Theme
            </div>
            <div className="mt-2 font-display text-xl tracking-[0.12em] uppercase">
              {t.name}
            </div>
            <div className="mt-3 font-ui text-sm leading-7 text-zinc-300">
              {t.desc}
            </div>
            <div className="mt-6 font-ui text-xs text-zinc-400 group-hover:text-zinc-200">
              View details →
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
