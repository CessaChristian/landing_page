"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  FULL_MENU_URL,
  MENU_CATEGORIES,
  MENU_ITEMS,
  SECTION_HEADINGS,
  UI_TEXT,
  type MenuItem,
} from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="w-full text-left" aria-label={`${UI_TEXT.signatureMenu.itemAriaPrefix} ${item.name}`}>
          <Card className="h-full border-border/50 transition-colors hover:border-accent/40 hover:shadow-[0_0_20px_rgba(180,130,70,0.06)]">
            <CardHeader className="p-4 sm:p-5">
              <CardTitle className="text-base sm:text-lg">{item.name}</CardTitle>
              <CardDescription className="text-xs sm:text-sm">{item.priceStartingFrom}</CardDescription>
            </CardHeader>
            <CardContent className="px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
              <p className="text-xs text-muted-foreground sm:text-sm">{item.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="px-2 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>{item.priceStartingFrom}</DialogDescription>
        </DialogHeader>
        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SignatureMenu() {
  const [activeTab, setActiveTab] = useState<string>(MENU_CATEGORIES[0].value);

  const grouped = useMemo(
    () =>
      MENU_CATEGORIES.reduce<Record<string, MenuItem[]>>((acc, category) => {
        acc[category.value] = MENU_ITEMS.filter((item) => item.category === category.value);
        return acc;
      }, {}),
    []
  );

  return (
    <section id="menu" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="menu-heading">
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="menu-heading" className="text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          {SECTION_HEADINGS.menu}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:mt-4 sm:text-base">{UI_TEXT.signatureMenu.intro}</p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6 sm:mt-8 md:mt-10">
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
            <TabsList className="w-max min-w-full sm:w-full">
              {MENU_CATEGORIES.map((category) => (
                <TabsTrigger key={category.value} value={category.value} className="text-xs sm:text-sm">
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {MENU_CATEGORIES.map((category) => (
            <TabsContent key={category.value} value={category.value}>
              <motion.p
                key={`${category.value}-description`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 text-xs text-muted-foreground sm:mb-5 sm:text-sm"
              >
                {category.description}
              </motion.p>
              <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
                {grouped[category.value]?.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Full Menu Book Cover */}
        <div className="mt-8 flex flex-col items-center sm:mt-12">
          <p className="mb-4 text-xs uppercase tracking-[0.14em] text-muted-foreground sm:mb-5 sm:text-sm">
            {UI_TEXT.signatureMenu.fullMenuLabel}
          </p>

          <a
            href={FULL_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={UI_TEXT.signatureMenu.fullMenuCtaAria}
            className="group relative overflow-hidden rounded-sm border border-border/50 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_40px_rgba(180,130,70,0.1)]"
          >
            <Image
              src="/images/buku_menu_apk.png"
              alt="Buku Menu Anak Panah Kopi"
              width={400}
              height={560}
              className="h-auto w-48 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:w-56 md:w-64"
            />
            <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-4 pt-10 sm:px-5 sm:pb-5 sm:pt-14">
              <p className="text-center text-xs font-medium text-white/90 sm:text-sm">
                {UI_TEXT.signatureMenu.fullMenuCta}
              </p>
            </div>
          </a>

          <p className="mt-3 text-[10px] text-muted-foreground sm:mt-4 sm:text-xs">
            {UI_TEXT.signatureMenu.fullMenuDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
