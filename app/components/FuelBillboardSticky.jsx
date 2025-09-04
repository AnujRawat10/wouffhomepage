"use client";

import {useEffect, useMemo, useRef, useState, useLayoutEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function FuelBillboardSticky({
  bg = "#000000",
  copyTopA = "UNLEASH",
  copyTopB = "THEIR INNER PUPPY",
  tagText = "WOUFF",
  copyBottomA = "GET READY FOR",
  copyBottomB = "A DAY OF ADVENTURE",
  sectionHeightVh = 120,
  tagTopVh = 34,
  headerOffsetPx = 88,
  contentTopVh = 10,
  startThreshold = 0.08,
  endThreshold = 0.96,

  // exact per-word stepping + spacing (your originals)
  minScrollPerWordPx = 120,
  wordGap = "clamp(0.12em, 0.9vw, 0.4em)",
  letterGap = "clamp(0em, 0.04vw, 0.01em)",

  // NEW: debug markers (like your CodePen)
  showMarkers = false,
}) {
  const lines = useMemo(
    () => [copyTopA, copyTopB, copyBottomA, copyBottomB].filter(Boolean),
    [copyTopA, copyTopB, copyBottomA, copyBottomB]
  );

  const wordsByLine = useMemo(() => lines.map((l) => l.trim().split(/\s+/)), [lines]);
  const totalWords  = useMemo(() => wordsByLine.reduce((n, a) => n + a.length, 0), [wordsByLine]);

  const sectionRef = useRef(null);
  const [activeCount, setActiveCount] = useState(-1);

  /* ---------------- per-word stepping (unchanged) ---------------- */
  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;

      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const rect = el.getBoundingClientRect();
      const scrolledPx = Math.min(totalScrollable, Math.max(0, -rect.top));

      const startPx = startThreshold * totalScrollable;
      const endPx = endThreshold * totalScrollable;
      const revealSpanPx = Math.max(1, endPx - startPx);

      const insidePx = Math.min(Math.max(scrolledPx - startPx, 0), revealSpanPx);

      const naturalPerWord = revealSpanPx / Math.max(1, totalWords);
      const perWordStep = Math.max(naturalPerWord, minScrollPerWordPx);

      let idx = insidePx >= revealSpanPx - 1 ? totalWords : Math.floor(insidePx / perWordStep);
      const newCount = Math.max(-1, Math.min(totalWords - 1, idx - 1));
      if (newCount !== activeCount) setActiveCount(newCount);
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [totalWords, startThreshold, endThreshold, minScrollPerWordPx, activeCount]);

  /* ------------- “SplitText lines” style reveal per line ------------- */
  const lineWrapRefs = useRef([]); // one ref per text line wrapper

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // kill old triggers (fresh rebuild on resize)
      ScrollTrigger.getAll().forEach((st) => st.kill());

      lineWrapRefs.current.forEach((el) => {
        if (!el) return;

        // start hidden: clip everything to the left
        gsap.set(el, { clipPath: "inset(0 0 0 100%)" });

        gsap.to(el, {
          clipPath: "inset(0 0 0 0%)",     // wipe L→R
          ease: "none",
          scrollTrigger: {
            trigger: el,
            scrub: 0.5,
            start: "top center",
            end: "bottom center",
            markers: showMarkers,
          },
        });
      });
    }, sectionRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", onResize);
    };
  }, [lines.length, showMarkers]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ backgroundColor: bg, height: `${sectionHeightVh}vh` }}
    >
      {/* subtle background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 20% 12%, rgba(255,255,255,0.06), transparent 35%), radial-gradient(circle at 78% 68%, rgba(0,0,0,0.08), transparent 40%)",
        }}
      />

      <div
        className="relative z-10 sticky"
        style={{ top: headerOffsetPx, height: `calc(100vh - ${headerOffsetPx}px)` }}
      >
        {/* sticker */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-20"
          style={{ top: `${tagTopVh}vh` }}
        >
          <span
            aria-hidden="true"
            className="inline-block select-none rounded-md px-[clamp(0.6rem,1.8vw,1rem)] py-[clamp(0.2rem,0.7vw,0.45rem)] text-[clamp(1rem,3.6vw,3rem)] font-extrabold"
            style={{
              backgroundColor: "#27aae1",
              color: "white",
              boxShadow: "0 5px 0 rgba(0, 0, 0, 0.15)",
              transform: "rotate(-6deg) scale(0.92)",
              borderRadius: "10px",
            }}
          >
            {tagText}
          </span>
        </div>

        <div
          className="mx-auto flex h-full max-w-6xl items-start justify-center px-4"
          style={{ paddingTop: `${contentTopVh}vh` }}
        >
          {/* headline block */}
          <div
            className="text-center font-extrabold leading-[0.9] text-[clamp(2.2rem,7vw,8rem)]"
            style={{ letterSpacing: letterGap, whiteSpace: "normal" }}
          >
            {wordsByLine.map((words, lineIdx) => {
              const before = wordsByLine.slice(0, lineIdx).reduce((s, w) => s + w.length, 0);
              return (
                // line wrapper that gets the wipe animation
                <div
                  key={`line-${lineIdx}`}
                  ref={(el) => (lineWrapRefs.current[lineIdx] = el)}
                  className="mb-[0.075em] last:mb-0"
                  style={{
                    willChange: "clip-path",
                    // important: render as its own stacking context so clip-path stays crisp
                    contain: "paint",
                  }}
                >
                  {words.map((w, i) => {
                    const globalIndex = before + i;
                    const isActive = globalIndex === activeCount + 1;
                    const isDone = globalIndex <= activeCount;
                    return (
                      <span
                        key={globalIndex}
                        className="transition-all duration-200 ease-linear will-change-[opacity,transform]"
                        style={{
                          color: "#F7E7DB",
                          opacity: isDone || isActive ? 1 : 0.22,
                          textShadow: isActive ? "0 4px 0 rgba(0,0,0,0.2)" : "none",
                          transform: isActive ? "scale(1.03)" : "scale(1)",
                          display: "inline-block",
                          marginRight: i < words.length - 1 ? wordGap : 0,
                        }}
                      >
                        {w}
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
