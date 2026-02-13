import Image from "next/image";
import Link from "next/link";

import { FOOTER_CONTENT, MAPS_URL, UI_TEXT, WA_URL } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background" aria-labelledby="footer-heading">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 md:py-14">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/images/Logo.jpg"
                alt="Anak Panah Kopi Logo"
                width={48}
                height={48}
                className="h-10 w-10 rounded-full sm:h-12 sm:w-12"
              />
              <h2 id="footer-heading" className="text-lg font-bold uppercase tracking-[0.06em] sm:text-xl">
                {FOOTER_CONTENT.brand}
              </h2>
            </div>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-sm">{FOOTER_CONTENT.description}</p>
            <p className="mt-2 text-xs text-muted-foreground sm:mt-3 sm:text-sm">{FOOTER_CONTENT.address}</p>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">{UI_TEXT.footer.quickLinksTitle}</h3>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {FOOTER_CONTENT.quickLinks.map((link) => (
                <li key={link.sectionId}>
                  <Link href={link.href} className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">{UI_TEXT.footer.connectTitle}</h3>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {FOOTER_CONTENT.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
              <Button asChild size="sm" className="text-xs sm:text-sm">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label={UI_TEXT.footer.waAriaLabel}>
                  {FOOTER_CONTENT.ctaLabel}
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="text-xs sm:text-sm">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={UI_TEXT.footer.mapsAriaLabel}
                >
                  {UI_TEXT.footer.mapsLabel}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
