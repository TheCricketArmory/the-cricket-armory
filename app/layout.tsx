import "./globals.css";
import { Cinzel, Inter } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "The Cricket Armory",
  description: "Bespoke cricket bats forged by master makers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${inter.variable} bg-[#07070A] text-zinc-100`}>
        <div className="min-h-screen">
          {/* Ambient */}
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,215,140,0.10),transparent_55%)]" />
            <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />
          </div>

          <div className="mx-auto max-w-6xl px-6">
            <header className="flex items-center justify-between py-8">
              <a href="/" className="group inline-flex items-baseline gap-2">
                <span className="font-display text-lg tracking-[0.22em] uppercase">
                  The Cricket
                </span>
                <span className="font-display text-lg tracking-[0.22em] uppercase text-zinc-300">
                  Armory
                </span>
                <span className="ml-2 hidden text-xs text-zinc-500 group-hover:block">
                  Bespoke Forge
                </span>
              </a>

              <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
                <a className="hover:text-white" href="/themes">Themes</a>
                <a className="hover:text-white" href="/forge">Forge</a>
                <a className="hover:text-white" href="/how-it-works">Process</a>
                <a className="hover:text-white" href="/contact">Contact</a>
              </nav>

              <a
                href="/forge"
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
              >
                Enter the Forge
              </a>
            </header>

            <main className="pb-20">{children}</main>

            <footer className="border-t border-white/10 py-10 text-xs text-zinc-500">
              © {new Date().getFullYear()} The Cricket Armory • Crafted to order
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
