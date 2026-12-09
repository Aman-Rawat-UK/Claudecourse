import Link from "next/link";
import { navLinks } from "@/lib/data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <p className="bg-ink py-2 text-center text-label text-canvas">
        Complimentary shipping on orders over $500
      </p>
      <div className="border-b border-line">
        <div className="container-page grid h-14 grid-cols-[1fr_auto_1fr] items-center">
          {/* Mobile menu (no JS) */}
          <details className="group lg:hidden">
            <summary className="nav-link cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Primary"
              className="absolute inset-x-0 top-full border-b border-line bg-canvas"
            >
              <ul className="container-page flex flex-col gap-5 py-6">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-display text-xl">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex gap-8">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="nav-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/" className="text-display text-xl uppercase tracking-[0.3em] sm:text-2xl">
            Atelier
          </Link>

          <ul className="flex items-center justify-end gap-5">
            <li className="hidden sm:block">
              <Link href="/search" className="nav-link">Search</Link>
            </li>
            <li className="hidden sm:block">
              <Link href="/account" className="nav-link">Account</Link>
            </li>
            <li>
              <Link href="/bag" className="nav-link">Bag (0)</Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
