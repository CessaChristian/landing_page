import Image from "next/image";

import { ABOUT_CONTENT, SECTION_HEADINGS } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="px-4 py-14 sm:px-6 sm:py-16 md:py-28" aria-labelledby="about-heading">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-14">
          {/* Logo side */}
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/images/Logo.jpg"
              alt="Anak Panah Kopi Logo"
              width={200}
              height={200}
              className="h-28 w-28 rounded-full sm:h-36 sm:w-36 md:h-44 md:w-44"
            />
            <div className="mt-5 flex gap-6 sm:mt-6 sm:gap-8 md:mt-8">
              {ABOUT_CONTENT.stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="text-2xl font-bold tracking-tight text-accent sm:text-3xl">{stat.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content side */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs">
              {SECTION_HEADINGS.about}
            </p>
            <h2 id="about-heading" className="mt-2 text-3xl font-bold uppercase leading-[0.92] tracking-tight sm:mt-3 sm:text-4xl md:text-5xl">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">
              {ABOUT_CONTENT.subheading}
            </p>

            <div className="mt-5 space-y-4 sm:mt-6">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-xs leading-relaxed text-muted-foreground sm:text-sm md:text-base md:leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
