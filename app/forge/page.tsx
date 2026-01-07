"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";


type Theme = "excalibur" | "shogun" | "spartan";

type Build = {
  theme: Theme;
  blade: "royal" | "clean" | "worn";
  hilt: "blue" | "black" | "leather";
  pommel: "gem" | "coin" | "iron";
  crest: "center" | "lower" | "none";
  runes: string;
};

const presets: Record<Theme, Partial<Build>> = {
  excalibur: { blade: "royal", hilt: "blue", pommel: "gem", crest: "center" },
  shogun: { blade: "clean", hilt: "black", pommel: "coin", crest: "lower" },
  spartan: { blade: "worn", hilt: "leather", pommel: "iron", crest: "center" },
};

function readThemeFromUrl(): Theme {
  if (typeof window === "undefined") return "excalibur";
  const url = new URL(window.location.href);
  const t = (url.searchParams.get("theme") || "").toLowerCase();
  if (t === "shogun" || t === "spartan" || t === "excalibur") return t;
  return "excalibur";
}
const searchParams = useSearchParams();
const themeParam = (searchParams.get("theme") || "").toLowerCase();
const initialTheme: Theme =
  themeParam === "shogun" || themeParam === "spartan" || themeParam === "excalibur"
    ? (themeParam as Theme)
    : "excalibur";

export default function ForgePage() {
  const initialTheme = readThemeFromUrl();

  const [build, setBuild] = useState<Build>({
    theme: initialTheme,
    blade: (presets[initialTheme].blade as Build["blade"]) ?? "royal",
    hilt: (presets[initialTheme].hilt as Build["hilt"]) ?? "blue",
    pommel: (presets[initialTheme].pommel as Build["pommel"]) ?? "gem",
    crest: (presets[initialTheme].crest as Build["crest"]) ?? "center",
    runes: "KAZIM",
  });

  const buildCode = useMemo(() => {
    const obj = { ...build };
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).slice(0, 32);
  }, [build]);

  const themeLabel: Record<Theme, string> = {
    excalibur: "Excalibur Line",
    shogun: "Shogun Forge",
    spartan: "Spartan Foundry",
  };

  const themeAccent: Record<Theme, string> = {
    excalibur: "from-yellow-200/20 to-blue-300/10",
    shogun: "from-red-300/15 to-neutral-300/5",
    spartan: "from-amber-200/15 to-neutral-300/5",
  };

  function setTheme(t: Theme) {
    const p = presets[t];
    setBuild((b) => ({
      ...b,
      theme: t,
      blade: (p.blade as Build["blade"]) ?? b.blade,
      hilt: (p.hilt as Build["hilt"]) ?? b.hilt,
      pommel: (p.pommel as Build["pommel"]) ?? b.pommel,
      crest: (p.crest as Build["crest"]) ?? b.crest,
    }));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">The Armory — Forge</h1>
        <p className="mt-2 max-w-2xl text-sm text-neutral-300">
          Choose a theme and assemble your weapon. This is a concept-stage builder (visual mockup),
          but the spec you submit will be used to craft your bat.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr_320px]">
        {/* LEFT: Controls */}
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/20 p-5">
          <div className="text-sm font-semibold text-neutral-200">Theme</div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
            {(["excalibur", "shogun", "spartan"] as Theme[]).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`rounded-xl border px-3 py-2 ${
                  build.theme === t
                    ? "border-white bg-white text-neutral-950"
                    : "border-neutral-700 hover:border-neutral-500"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-5">
            <SelectRow
              label="The Blade (Face style)"
              value={build.blade}
              options={[
                ["royal", "Royal"],
                ["clean", "Clean"],
                ["worn", "Battle-worn"],
              ]}
              onChange={(v) => setBuild((b) => ({ ...b, blade: v as Build["blade"] }))}
            />
            <SelectRow
              label="The Hilt (Grip)"
              value={build.hilt}
              options={[
                ["blue", "Blue wrap"],
                ["black", "Black wrap"],
                ["leather", "Leather wrap"],
              ]}
              onChange={(v) => setBuild((b) => ({ ...b, hilt: v as Build["hilt"] }))}
            />
            <SelectRow
              label="The Pommel (End cap)"
              value={build.pommel}
              options={[
                ["gem", "Gem"],
                ["coin", "Coin"],
                ["iron", "Iron"],
              ]}
              onChange={(v) => setBuild((b) => ({ ...b, pommel: v as Build["pommel"] }))}
            />
            <SelectRow
              label="The Crest (Logo placement)"
              value={build.crest}
              options={[
                ["center", "Center"],
                ["lower", "Lower"],
                ["none", "None"],
              ]}
              onChange={(v) => setBuild((b) => ({ ...b, crest: v as Build["crest"] }))}
            />

            <div>
              <div className="text-xs font-semibold text-neutral-200">The Runes (Engraving)</div>
              <input
                value={build.runes}
                onChange={(e) => setBuild((b) => ({ ...b, runes: e.target.value.slice(0, 18) }))}
                className="mt-2 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none focus:border-neutral-400"
                placeholder="Name / initials"
              />
              <div className="mt-1 text-[11px] text-neutral-500">Max 18 characters.</div>
            </div>
          </div>
        </div>

        {/* CENTER: Preview */}
        <div className="rounded-2xl border border-neutral-800 bg-gradient-to-b p-6 shadow-inner shadow-black/30">
          <div className={`rounded-2xl bg-gradient-to-b ${themeAccent[build.theme]} p-6`}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-neutral-400">Current line</div>
                <div className="text-lg font-semibold">{themeLabel[build.theme]}</div>
              </div>
              <div className="text-xs text-neutral-400">
                Build code: <span className="text-neutral-200">{buildCode}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center">
              <BatPreview build={build} />
            </div>

            <div className="mt-5 text-xs text-neutral-400">
              Preview is a stylized mockup. Final appearance depends on materials & maker process.
            </div>
          </div>
        </div>

        {/* RIGHT: Summary */}
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/20 p-5">
          <div className="text-sm font-semibold text-neutral-200">Spec Summary</div>
          <ul className="mt-3 space-y-2 text-sm text-neutral-300">
            <li><span className="text-neutral-500">Theme:</span> {themeLabel[build.theme]}</li>
            <li><span className="text-neutral-500">Blade:</span> {build.blade}</li>
            <li><span className="text-neutral-500">Hilt:</span> {build.hilt}</li>
            <li><span className="text-neutral-500">Pommel:</span> {build.pommel}</li>
            <li><span className="text-neutral-500">Crest:</span> {build.crest}</li>
            <li><span className="text-neutral-500">Runes:</span> {build.runes || "—"}</li>
          </ul>

          <div className="mt-5 rounded-xl border border-neutral-800 bg-neutral-950 p-3 text-xs text-neutral-400">
            Next step: add a submission endpoint (email/db) so builds can be sent to you and the maker.
          </div>

          <button
            onClick={() => {
              const payload = JSON.stringify(build, null, 2);
              navigator.clipboard.writeText(payload);
              alert("Build JSON copied to clipboard.");
            }}
            className="mt-4 w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-200"
          >
            Copy Build JSON
          </button>
        </div>
      </div>
    </div>
  );
}

function SelectRow({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="text-xs font-semibold text-neutral-200">{label}</div>
      <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
        {options.map(([v, txt]) => (
          <button
            key={v}
            onClick={() => onChange(v)}
            className={`rounded-xl border px-3 py-2 ${
              value === v
                ? "border-white bg-white text-neutral-950"
                : "border-neutral-700 hover:border-neutral-500"
            }`}
          >
            {txt}
          </button>
        ))}
      </div>
    </div>
  );
}

function BatPreview({ build }: { build: Build }) {
  // Placeholder bat made from "layers".
  // Later: swap these for real PNG/SVG layers in /public and stack them.

  const bladeTone =
    build.blade === "royal"
      ? "bg-gradient-to-b from-neutral-100 to-neutral-300"
      : build.blade === "clean"
      ? "bg-gradient-to-b from-neutral-200 to-neutral-400"
      : "bg-gradient-to-b from-neutral-300 to-neutral-600";

  const hiltTone =
    build.hilt === "blue"
      ? "bg-gradient-to-b from-blue-300 to-blue-700"
      : build.hilt === "black"
      ? "bg-gradient-to-b from-neutral-400 to-neutral-900"
      : "bg-gradient-to-b from-amber-200 to-neutral-700";

  const pommelTone =
    build.pommel === "gem"
      ? "bg-gradient-to-b from-cyan-200 to-blue-700"
      : build.pommel === "coin"
      ? "bg-gradient-to-b from-yellow-200 to-amber-700"
      : "bg-gradient-to-b from-neutral-300 to-neutral-800";

  return (
    <div className="relative h-[460px] w-[220px]">
      {/* Handle */}
      <div className={`absolute left-[96px] top-[0px] h-[130px] w-[28px] rounded-full ${hiltTone} shadow-lg`} />

      {/* Pommel */}
      <div className={`absolute left-[90px] top-[120px] h-[22px] w-[40px] rounded-full ${pommelTone} shadow`} />

      {/* Blade */}
      <div className={`absolute left-[70px] top-[140px] h-[300px] w-[80px] rounded-[28px] ${bladeTone} shadow-xl`} />

      {/* Crest */}
      {build.crest !== "none" && (
        <div
          className={`absolute left-[82px] ${
            build.crest === "center" ? "top-[270px]" : "top-[360px]"
          } w-[56px] rounded-lg border border-neutral-700 bg-neutral-950/70 px-2 py-1 text-center text-[10px] text-neutral-100`}
        >
          THE CRICKET ARMORY
        </div>
      )}

      {/* Runes */}
      {!!build.runes && (
        <div className="absolute left-[75px] top-[240px] w-[70px] -rotate-90 text-center text-[11px] tracking-widest text-neutral-700">
          {build.runes.toUpperCase()}
        </div>
      )}
    </div>
  );
}
useEffect(() => {
setTheme(initialTheme);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [themeParam]);
function setTheme(initialTheme: string) {
    throw new Error("Function not implemented.");
}

