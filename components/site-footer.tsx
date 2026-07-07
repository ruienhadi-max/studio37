import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { site, navItems, footer, offers } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-line/60 bg-canvas-warm/95">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo showMotto />
            <p className="mt-5 text-sm leading-relaxed text-ink-light">
              {footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-wide text-ink">Studio</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-light">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-wide text-ink">Angebote</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-light">
              {offers.slice(0, 4).map((offer) => (
                <li key={offer.title}>{offer.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-wide text-ink">Kontakt</h3>
            <address className="mt-4 space-y-1 text-sm not-italic text-ink-light">
              <p>{site.address.street}</p>
              <p>
                {site.address.zip} {site.address.city}
              </p>
              <p className="pt-3">
                <a href={`tel:${site.phoneHref}`} className="transition-colors hover:text-ink">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-xs text-ink-light sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · Poststraße 37, {site.address.city}
          </p>
          <div className="flex gap-6">
            {footer.legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
