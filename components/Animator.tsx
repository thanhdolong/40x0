"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Animator() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // ---- Hero load sequence (skipped under reduced-motion) ----
      const heroEls = gsap.utils.toArray<HTMLElement>("[data-hero]");
      if (heroEls.length && !reduce) {
        gsap.set(heroEls, { opacity: 0, y: 28 });
        gsap.to(heroEls, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
          delay: 0.15,
        });
      }

      // ---- Scroll reveals ----
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (reduce) {
          gsap.set(el, { opacity: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ---- Count-up metrics ----
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = parseFloat(el.dataset.count || "0");
        const decimals = (el.dataset.count || "").includes(".") ? 1 : 0;
        if (reduce) {
          el.textContent = target.toFixed(decimals);
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      });

      // ---- Parallax images (motion only) ----
      if (!reduce) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }

      // ---- Scroll progress bar ----
      const bar = document.querySelector<HTMLElement>("[data-progress]");
      if (bar) {
        gsap.to(bar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });
      }
    });

    // ---- Custom cursor (desktop, fine pointer only) ----
    let removeCursor: (() => void) | undefined;
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      const dot = document.createElement("div");
      dot.className = "cursor-dot";
      document.body.appendChild(dot);
      const xTo = gsap.quickTo(dot, "x", { duration: 0.25, ease: "power3" });
      const yTo = gsap.quickTo(dot, "y", { duration: 0.25, ease: "power3" });
      const move = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const grow = () => gsap.to(dot, { scale: 3.5, duration: 0.2 });
      const shrink = () => gsap.to(dot, { scale: 1, duration: 0.2 });
      window.addEventListener("mousemove", move);
      document
        .querySelectorAll("a, button")
        .forEach((el) => {
          el.addEventListener("mouseenter", grow);
          el.addEventListener("mouseleave", shrink);
        });
      removeCursor = () => {
        window.removeEventListener("mousemove", move);
        dot.remove();
      };
    }

    // ---- Failsafe: never leave hero content stuck invisible ----
    // If rAF is throttled (background/headless) or the entrance is interrupted,
    // force the hero into its final visible state so content is always usable.
    const heroFailsafe = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>("[data-hero]")
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
    }, 1600);

    return () => {
      clearTimeout(heroFailsafe);
      ctx.revert();
      removeCursor?.();
    };
  }, []);

  return (
    <div
      data-progress
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left scale-x-0 bg-acid"
      aria-hidden
    />
  );
}
