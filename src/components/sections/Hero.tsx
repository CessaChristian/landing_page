"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { MapPinned, MessageCircle, MenuSquare } from "lucide-react";

import { HERO_CONTENT, MAPS_URL, UI_TEXT, WA_URL } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);
  const lightARef = useRef<HTMLDivElement>(null);
  const lightBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion || !visualRef.current || window.matchMedia("(max-width: 767px)").matches) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(lightARef.current, {
        x: 20,
        y: -10,
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(lightBRef.current, {
        x: -16,
        y: 12,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, visualRef);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-14 pt-20 sm:px-6 sm:pb-16 sm:pt-24 md:pb-32 md:pt-40">
      {/* Cinematic ambient light — hidden on small mobile for perf */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block" aria-hidden="true">
        <div className="absolute -top-1/4 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-accent/[0.04] blur-[120px]" />
        <div className="absolute -bottom-1/3 right-0 h-[400px] w-[600px] rounded-full bg-white/[0.02] blur-[100px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-8 sm:gap-10 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Badge className="mb-4 border-accent/30 bg-accent/10 text-accent sm:mb-6">Open 24 Hours</Badge>

          <h1 className="text-[2.5rem] font-bold uppercase leading-[0.88] tracking-tight sm:text-5xl md:text-6xl lg:text-8xl">
            {HERO_CONTENT.heading}
            <span className="mt-2 block text-accent sm:mt-3">{HERO_CONTENT.headingHighlight}</span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base md:mt-8 md:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3 md:mt-10">
            <Button asChild className="w-full sm:w-auto">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label={UI_TEXT.hero.mapsAria}>
                <MapPinned className="h-4 w-4" />
                {UI_TEXT.hero.mapsCta}
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label={UI_TEXT.hero.whatsappAria}>
                <MessageCircle className="h-4 w-4" />
                {UI_TEXT.hero.whatsappCta}
              </a>
            </Button>
            <Button asChild variant="ghost" className="w-full sm:w-auto">
              <a href="#menu" aria-label={UI_TEXT.hero.menuAria}>
                <MenuSquare className="h-4 w-4" />
                {UI_TEXT.hero.viewMenuCta}
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          ref={visualRef}
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative h-56 overflow-hidden rounded-sm border border-border/60 bg-[linear-gradient(160deg,oklch(0.11_0.005_260),oklch(0.17_0.005_260))] p-4 sm:h-72 sm:p-6 md:h-[30rem]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.04),transparent_40%),radial-gradient(circle_at_80%_75%,oklch(0.62_0.09_60_/_0.12),transparent_45%)]" />
          <div ref={lightARef} className="absolute left-8 top-10 h-32 w-32 rounded-full bg-white/[0.04] blur-3xl" />
          <div ref={lightBRef} className="absolute bottom-8 right-10 h-28 w-28 rounded-full bg-accent/15 blur-3xl" />

          {/* Centered logo */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center">
            <Image
              src="/images/Logo.jpg"
              alt="Anak Panah Kopi Salatiga"
              width={280}
              height={280}
              className="h-28 w-28 rounded-full opacity-80 sm:h-40 sm:w-40 md:h-52 md:w-52"
              priority
            />
          </div>

          {/* Bottom label */}
          <div className="absolute bottom-4 left-4 z-10 sm:bottom-6 sm:left-6">
            <div className="border border-border/50 bg-black/40 px-3 py-2.5 backdrop-blur-sm sm:px-5 sm:py-4">
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]">{UI_TEXT.hero.visualTag}</p>
              <p className="mt-1 text-sm font-semibold tracking-tight sm:mt-1.5 sm:text-lg">{UI_TEXT.hero.visualTitle}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
