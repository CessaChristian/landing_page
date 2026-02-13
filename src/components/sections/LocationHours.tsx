import { Clock3, MapPin, MessageCircle } from "lucide-react";

import {
  LOCATION_CONTENT,
  MAPS_EMBED_URL,
  MAPS_URL,
  SECTION_HEADINGS,
  UI_TEXT,
  WA_URL,
} from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LocationHours() {
  return (
    <section id="location" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="location-heading">
      <div className="mx-auto grid w-full max-w-6xl gap-4 sm:gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="rounded-sm border border-border/50 bg-card p-5 sm:p-6 md:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs">{SECTION_HEADINGS.location}</p>
          <h2 id="location-heading" className="mt-3 text-4xl font-bold uppercase leading-[0.9] tracking-tight sm:mt-4 sm:text-5xl md:text-6xl lg:text-7xl">
            OPEN<br />24 HOURS
          </h2>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground sm:mt-6">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {LOCATION_CONTENT.address}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
            {LOCATION_CONTENT.chips.map((chip) => (
              <Badge key={chip}>{chip}</Badge>
            ))}
            <Badge variant="secondary">
              <Clock3 className="mr-1 h-3.5 w-3.5" />
              {UI_TEXT.location.openAllDayChip}
            </Badge>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3 md:mt-8">
            <Button asChild className="w-full sm:w-auto">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                {UI_TEXT.location.mapsButton}
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                {UI_TEXT.location.whatsappButton}
              </a>
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-sm border border-border/50 bg-card p-1 sm:p-1.5">
          <iframe
            title={UI_TEXT.location.iframeTitle}
            src={MAPS_EMBED_URL}
            className="h-[240px] w-full rounded-sm sm:h-[300px] md:h-full md:min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
