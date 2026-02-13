"use client";

import Image from "next/image";
import { Menu } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { NAV_ITEMS, UI_TEXT } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const ids = useMemo(() => NAV_ITEMS.map((item) => item.sectionId), []);

  useEffect(() => {
    const getSections = () =>
      ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));

    const onScroll = () => {
      const sections = getSections();
      if (!sections.length) {
        return;
      }

      const offset = 130;
      const scrollY = window.scrollY + offset;
      const current = sections
        .filter((section) => section.offsetTop <= scrollY)
        .sort((a, b) => b.offsetTop - a.offsetTop)[0];

      if (current) {
        setActiveId(current.id);
      }

      setIsScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  const handleSectionClick = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-transparent transition-all duration-300",
        isScrolled && "border-border/40 bg-background/80 backdrop-blur-xl"
      )}
    >
      <nav
        className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6"
        aria-label={UI_TEXT.navbar.navAriaLabel}
      >
        <button
          type="button"
          className="flex items-center gap-2 sm:gap-2.5"
          onClick={() => handleSectionClick("home")}
        >
          <Image
            src="/images/Logo.jpg"
            alt="Anak Panah Kopi Logo"
            width={36}
            height={36}
            className="h-7 w-7 rounded-full sm:h-8 sm:w-8"
          />
          <span className="text-xs font-bold uppercase tracking-[0.12em] sm:text-sm sm:tracking-[0.14em]">
            {UI_TEXT.navbar.brand}
          </span>
        </button>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.sectionId}>
              <button
                type="button"
                onClick={() => handleSectionClick(item.sectionId)}
                className={cn(
                  "relative py-2 text-xs uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground",
                  "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300",
                  activeId === item.sectionId
                    ? "text-foreground after:scale-x-100"
                    : "after:scale-x-0"
                )}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9" aria-label={UI_TEXT.navbar.openMenuAriaLabel}>
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent aria-label={UI_TEXT.navbar.mobileMenuAriaLabel}>
              <SheetHeader>
                <SheetTitle>{UI_TEXT.navbar.mobileTitle}</SheetTitle>
                <SheetDescription>{UI_TEXT.navbar.mobileDescription}</SheetDescription>
              </SheetHeader>
              <ul className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.sectionId}>
                    <SheetClose asChild>
                      <button
                        type="button"
                        onClick={() => handleSectionClick(item.sectionId)}
                        className={cn(
                          "block w-full border-l-2 px-3 py-3 text-left text-sm uppercase tracking-[0.08em]",
                          activeId === item.sectionId
                            ? "border-accent text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.label}
                      </button>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
