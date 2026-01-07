export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-neutral-800 bg-neutral-900/30 p-10">
        <h1 className="text-4xl font-semibold tracking-tight">
          Forge your weapon.
        </h1>
        <p className="mt-4 max-w-2xl text-neutral-300">
          Custom cricket bats inspired by legend and built by master makers —
          shipped direct to you.
        </p>
        <div className="mt-6 flex gap-3">
          <a
            href="/forge"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-200"
          >
            Enter the Armory
          </a>
          <a
            href="/themes"
            className="rounded-xl border border-neutral-700 px-5 py-3 text-sm font-semibold text-white hover:border-neutral-500"
          >
            View Themes
          </a>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { name: "Excalibur Line", desc: "Royal, jeweled, silver & gold.", slug: "excalibur" },
          { name: "Shogun Forge", desc: "Precision, discipline, lacquer & steel.", slug: "shogun" },
          { name: "Spartan Foundry", desc: "Power, bronze, battle-worn grit.", slug: "spartan" },
        ].map((t) => (
          <a
            key={t.slug}
            href={`/themes/${t.slug}`}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/20 p-6 hover:border-neutral-600"
          >
            <div className="text-lg font-semibold">{t.name}</div>
            <div className="mt-2 text-sm text-neutral-300">{t.desc}</div>
            <div className="mt-4 text-xs text-neutral-400">Open theme →</div>
          </a>
        ))}
      </section>
    </div>
  );
}
