import { MapPin } from "lucide-react";

import { OUTLETS_EMBED_URL, SECTION_HEADINGS, UI_TEXT } from "@/lib/data";

export function Outlets() {
  return (
    <section id="outlets" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="outlets-heading">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs">
            {SECTION_HEADINGS.outlets}
          </p>
        </div>
        <h2
          id="outlets-heading"
          className="mt-2 text-2xl font-bold uppercase tracking-tight sm:mt-3 sm:text-3xl md:text-4xl lg:text-5xl"
        >
          Temukan Outlet Kami
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:mt-4 sm:text-base">
          {UI_TEXT.outlets.intro}
        </p>

        <div className="mt-6 overflow-hidden rounded-sm border border-border/50 bg-card p-1 sm:mt-8 sm:p-1.5 md:mt-10">
          <iframe
            title={UI_TEXT.outlets.iframeTitle}
            src={OUTLETS_EMBED_URL}
            className="h-[300px] w-full rounded-sm sm:h-[400px] md:h-[480px] lg:h-[540px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
