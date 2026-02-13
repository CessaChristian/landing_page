import { PROMO_CONTENT, UI_TEXT } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PromoStrip() {
  return (
    <section className="px-4 py-4 sm:px-6 sm:py-6" aria-label={UI_TEXT.promo.ariaLabel}>
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 rounded-sm border border-border/50 bg-card p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <Badge className="border-accent/30 bg-accent/10 text-accent">{PROMO_CONTENT.badge}</Badge>
          <h3 className="mt-2 text-lg font-bold uppercase tracking-tight sm:mt-3 sm:text-xl md:text-2xl">{PROMO_CONTENT.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground sm:mt-1.5 sm:text-sm">{PROMO_CONTENT.description}</p>
        </div>
        <Button asChild className="w-full shrink-0 sm:w-auto">
          <a href={PROMO_CONTENT.buttonHref}>{PROMO_CONTENT.buttonLabel}</a>
        </Button>
      </div>
    </section>
  );
}
