"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle hardware-accelerated reveal. One shared IntersectionObserver per
 * page, no animation library. Content is fully visible by default — the
 * hidden state is only armed on the client, so no-JS users and crawlers
 * always see everything.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
  }
  return observer;
}

export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "header";
  /** Stagger in milliseconds, capped so the page still feels immediate. */
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.revealed = "true";
      return;
    }

    node.dataset.armed = "true";
    if (delay) node.style.transitionDelay = `${Math.min(delay, 220)}ms`;

    const io = getObserver();
    if (!io) {
      node.dataset.revealed = "true";
      return;
    }

    io.observe(node);
    return () => {
      io.unobserve(node);
    };
  }, [delay]);

  return (
    <Tag ref={ref as never} className={cn("reveal-item", className)}>
      {children}
    </Tag>
  );
}
