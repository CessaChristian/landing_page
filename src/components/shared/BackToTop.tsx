"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { UI_TEXT } from "@/lib/data";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Button
      variant="outline"
      size="icon"
      className={cn(
        "fixed bottom-4 right-4 z-40 h-9 w-9 border-border/50 bg-background/90 backdrop-blur transition-opacity duration-300 sm:bottom-5 sm:right-5 sm:h-10 sm:w-10",
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-label={UI_TEXT.backToTop.ariaLabel}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp className="h-4 w-4" />
    </Button>
  );
}
