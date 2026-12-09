"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/* ==========================================================================
   Motion primitives for the Atlas version
   --------------------------------------------------------------------------
   Every reveal is armed only after JavaScript runs, so the static HTML is
   fully readable without hydration. All animation is disabled under
   `prefers-reduced-motion: reduce` (handled globally in globals.css) and none
   of it is required to understand the page.
   ========================================================================== */

const ReducedMotionContext = createContext(false);

export function usePrefersReducedMotion() {
  return useContext(ReducedMotionContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <ReducedMotionContext.Provider value={reduced}>{children}</ReducedMotionContext.Provider>
  );
}

/**
 * Reveal — fades and rises an element once it enters the viewport.
 *
 * `variant` selects the CSS transform: "rise" (default), "wipe" for rules, or
 * "stagger" to cascade the element's direct children.
 */
export function Reveal({
  children,
  className,
  variant = "rise",
  delay = 0,
  as: Tag = "div",
  once = true,
}: {
  children: ReactNode;
  className?: string;
  variant?: "rise" | "wipe" | "stagger" | "path";
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "span";
  once?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setRevealed(true);
      return;
    }
    const node = ref.current;
    if (!node) return;

    setArmed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setRevealed(false);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, once]);

  const variantClass =
    variant === "wipe"
      ? "wipe"
      : variant === "stagger"
        ? "stagger"
        : variant === "path"
          ? "path-draw"
          : "rise";

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-armed={armed ? "true" : "false"}
      data-revealed={revealed ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(variantClass, className)}
    >
      {children}
    </Tag>
  );
}

/**
 * Parallax — translates a child with scroll position.
 *
 * Uses a single rAF-throttled scroll listener per instance and writes a CSS
 * custom property rather than a transform, so the child keeps control of its
 * own transform stack.
 */
export function Parallax({
  children,
  className,
  strength = 1,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      // -1 when the element's centre sits at the viewport bottom, +1 at the top.
      const progress = 1 - (rect.top + rect.height / 2) / (viewport / 2 + rect.height / 2);
      node.style.setProperty(
        "--parallax",
        (Math.max(-1, Math.min(1, progress)) * strength).toFixed(3),
      );
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, strength]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * CountUp — animates a numeral once it is visible.
 *
 * Kept deliberately small: parses a leading integer out of strings like
 * "2,900+", keeps any prefix/suffix intact, and never changes the accessible
 * text — the final value is what lands in the DOM.
 */
export function CountUp({
  value,
  duration = 1400,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  // Server-rendered markup must carry the final figure, not a placeholder: a
  // static export or a no-JS read must never show "0%" where the source says
  // "100%". The counter resets to zero only once it is running on the client.
  const [display, setDisplay] = useState(value);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    // Only values that are unambiguously a single leading number are animated.
    // "04" (a zero-padded code), "CBU · SKD · CKD" (a label) and "18,000 ft²"
    // (a unit inside the string) must render verbatim — an animation that
    // re-formats them would change the meaning of the figure.
    const match = value.match(/^(\d{1,3}(?:,\d{3})+|\d+)(%?)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    // Keep codes like "04" as codes.
    if (digits.length > 1 && digits.startsWith("0")) {
      setDisplay(value);
      return;
    }
    if (!Number.isFinite(target) || target === 0) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    // Reduced motion (or no motion yet) shows the final value immediately.
    if (reduced) {
      setDisplay(value);
      return;
    }

    // A figure already on screen when the page opens is read, not watched:
    // animating it from zero would flash a wrong number at anyone who loads the
    // page, screenshots it or crawls it. Below-the-fold figures keep their real
    // value until they are scrolled to — a placeholder zero that waits for a
    // scroll is a published lie for every reader that never scrolls, and for
    // every crawler.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;

    const run = () => {
      setDisplay(`0${suffix}`);
      const start = performance.now();
      const step = (now: number) => {
        // A rAF timestamp can predate the performance.now() read above, which
        // made t negative, the cubic ease negative, and the counter render
        // values like "-147%" for a frame. Clamp the progress to [0, 1] and
        // the result to [0, target].
        const t = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.min(target, Math.max(0, Math.round(target * eased)));
        setDisplay(`${current.toLocaleString("en-GB")}${suffix}`);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/**
 * ScrollProgress — a hairline at the top of the viewport showing read position.
 * Pure CSS variable write, no re-render per frame.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      node.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-px bg-transparent" aria-hidden="true">
      <div
        ref={ref}
        className="h-px origin-left bg-cobalt"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
