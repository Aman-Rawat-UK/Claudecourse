import Link from "next/link";

const columns = [
  { title: "Client care", links: ["Contact us", "Shipping", "Returns", "Size guide"] },
  { title: "The house", links: ["Our story", "Craftsmanship", "Sustainability", "Careers"] },
  { title: "Legal", links: ["Privacy", "Terms", "Cookies", "Accessibility"] },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="container-page section-sm grid gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <p className="text-display text-xl uppercase tracking-[0.3em]">Atelier</p>
          <p className="mt-4 max-w-xs text-ink-soft">
            Considered clothing and accessories, made to last.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="text-label font-sans">{c.title}</h2>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <Link href="#" className="link-inline text-ink-soft">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="container-page py-6 text-xs text-ink-muted">
          © Atelier. Sample storefront, not a real store.
        </p>
      </div>
    </footer>
  );
}
