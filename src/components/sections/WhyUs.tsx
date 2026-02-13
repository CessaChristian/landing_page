"use client";

import { motion, useReducedMotion } from "framer-motion";

import { SECTION_HEADINGS, UI_TEXT, WHY_US_ITEMS } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function WhyUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="why-us" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="why-us-heading">
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="why-us-heading" className="text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          {SECTION_HEADINGS.whyUs}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:mt-4 sm:text-base">{UI_TEXT.whyUs.intro}</p>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? {} : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:mt-10 lg:grid-cols-4"
        >
          {WHY_US_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Card className="h-full border-border/50 transition-colors hover:border-accent/30">
                  <CardHeader className="p-3.5 sm:p-5">
                    <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-accent/25 bg-accent/8 text-accent sm:mb-3 sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <CardTitle className="text-sm sm:text-base">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-3.5 pb-3.5 pt-0 sm:px-5 sm:pb-5">
                    <p className="text-xs text-muted-foreground sm:text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
