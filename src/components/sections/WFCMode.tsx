import { WFC_POINTS, SECTION_HEADINGS, UI_TEXT } from "@/lib/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function WFCMode() {
  return (
    <section className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="wfc-heading">
      <div className="mx-auto grid w-full max-w-6xl gap-6 sm:gap-8 md:grid-cols-2 md:items-start md:gap-10">
        <div>
          <h2 id="wfc-heading" className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            {SECTION_HEADINGS.wfc}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:mt-4 sm:text-base">{UI_TEXT.wfc.intro}</p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {UI_TEXT.wfc.badges.map((badge) => (
              <Badge key={badge} variant="secondary">{badge}</Badge>
            ))}
          </div>
        </div>

        <Accordion type="single" collapsible className="space-y-2 sm:space-y-3">
          {WFC_POINTS.map((point) => (
            <AccordionItem key={point.id} value={point.id}>
              <AccordionTrigger className="text-sm sm:text-base">{point.title}</AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm">{point.description}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
