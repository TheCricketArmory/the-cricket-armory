const themes = [
  { name: "Excalibur Line", slug: "excalibur", desc: "Royal, jeweled, silver & gold." },
  { name: "Shogun Forge", slug: "shogun", desc: "Precision, discipline, lacquer & steel." },
  { name: "Spartan Foundry", slug: "spartan", desc: "Power, bronze, battle-worn grit." },
];

export default function ThemesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Themes</h1>
      <p className="max-w-2xl text-sm text-neutral-300">
        Each line is a visual language. Choose one, then forge your parts inside the Armory.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {themes.map((t) => (
          <a
            key={t.slug}
            href={`/themes/${t.slug}`}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/20 p-6 hover:border-neutral-600"
          >
            <div className="text-lg font-semibold">{t.name}</div>
            <div className="mt-2 text-sm text-neutral-300">{t.desc}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
