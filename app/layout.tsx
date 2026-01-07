import "./globals.css";

export const metadata = {
  title: "The Cricket Armory",
  description: "Forge your weapon — custom cricket bats built by masters.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
        <div className="mx-auto max-w-6xl px-4">
          <header className="flex items-center justify-between py-6">
            <a href="/" className="font-semibold tracking-wide">
              The Cricket Armory
            </a>
            <nav className="flex gap-4 text-sm text-neutral-300">
              <a className="hover:text-white" href="/themes">Themes</a>
              <a className="hover:text-white" href="/forge">Forge</a>
              <a className="hover:text-white" href="/how-it-works">How it works</a>
              <a className="hover:text-white" href="/contact">Contact</a>
            </nav>
          </header>

          <main className="pb-16">{children}</main>

          <footer className="border-t border-neutral-800 py-8 text-xs text-neutral-500">
            © {new Date().getFullYear()} The Cricket Armory • Concept build
          </footer>
        </div>
      </body>
    </html>
  );
}
