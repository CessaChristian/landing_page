"use client";

import Image from "next/image";

import { GALLERY_ITEMS, SECTION_HEADINGS, UI_TEXT } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Gallery() {
  return (
    <section id="gallery" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="gallery-heading">
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="gallery-heading" className="text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          {SECTION_HEADINGS.gallery}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground sm:mt-4 sm:text-base">{UI_TEXT.gallery.intro}</p>

        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-4 md:mt-10 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <button
                  className="group relative overflow-hidden rounded-sm border border-border/50 text-left transition-colors hover:border-accent/30"
                  aria-label={`${UI_TEXT.gallery.itemAriaPrefix}: ${item.caption}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={600}
                    className="h-32 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-44 md:h-52"
                  />
                  <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/45" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 sm:translate-y-full sm:p-4 sm:transition-transform sm:duration-500 sm:group-hover:translate-y-0">
                    <p className="text-[10px] font-medium text-white/90 sm:text-sm">{item.caption}</p>
                  </div>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-3xl">
                <DialogHeader>
                  <DialogTitle className="text-base sm:text-lg">{item.caption}</DialogTitle>
                  <DialogDescription>{UI_TEXT.gallery.dialogDescription}</DialogDescription>
                </DialogHeader>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={800}
                  className="mt-2 w-full rounded-sm border border-border/50"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
