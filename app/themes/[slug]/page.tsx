const content: Record<string, { title: string; lore: string }> = {
  excalibur: {
    title: "Excalibur Line",
    lore: "A royal weapon — silver, gold, and gemstone detail. Built to look like legend in your hands.",
  },
  shogun: {
    title: "Shogun Forge",
    lore: "Clean discipline — lacquer tones, steel geometry, and crests that speak quietly but sharply.",
  },
  spartan: {
    title: "Spartan Foundry",
    lore: "Battle-worn power — bronze, leather, and grit. Designed for hitters who want presence.",
  },
};

export default async function ThemePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = content[slug] ?? content.excalibur;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">{c.title}</h1>
      <p className="max-w-2xl text-neutral-300">{c.lore}</p>

      <a
        href={`/forge?theme=${slug}`}
        className="inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-200"
      >
        Forge this weapon
      </a>
    </div>
  );
}
