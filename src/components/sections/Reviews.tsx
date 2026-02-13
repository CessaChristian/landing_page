import { Star } from "lucide-react";

import { REVIEWS, SECTION_HEADINGS, UI_TEXT } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Reviews() {
  return (
    <section id="reviews" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="reviews-heading">
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="reviews-heading" className="text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          {SECTION_HEADINGS.reviews}
        </h2>
        <p className="mt-3 text-xs text-muted-foreground sm:mt-4 sm:text-sm">{UI_TEXT.reviews.intro}</p>

        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-8 sm:gap-4 sm:px-0 sm:pb-2 md:mt-10">
          {REVIEWS.map((review) => (
            <Card key={review.id} className="min-w-[240px] shrink-0 snap-start border-border/50 sm:min-w-[280px] md:min-w-[360px]">
              <CardHeader className="p-4 sm:p-5">
                <div className="mb-1.5 flex items-center gap-0.5 text-accent sm:mb-2" aria-label={`${review.rating} ${UI_TEXT.reviews.ratingSuffix}`}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={`${review.id}-${index}`}
                      className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                      fill={index < review.rating ? "currentColor" : "none"}
                      strokeWidth={index < review.rating ? 0 : 1.5}
                    />
                  ))}
                </div>
                <CardTitle className="text-sm sm:text-base">{review.name}</CardTitle>
                <p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground sm:text-xs">{review.role}</p>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">&ldquo;{review.comment}&rdquo;</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
