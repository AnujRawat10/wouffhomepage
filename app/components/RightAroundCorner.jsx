"use client";

import {useEffect, useMemo, useRef, useState} from "react";
import gsap from "gsap";
import {Observer} from "gsap/Observer";
gsap.registerPlugin(Observer);

export default function RightAroundCorner({
  // COLOR SCHEME (updated defaults)
  bg = "#000000",                 // black background
  ribbon = "#27aae1",             // blue ribbon
  textLight = "#ffffff",          // white text

  eyebrow = "Buy our PRODUCTS at your local store or get them delivered (to your door).",
  ctaLabel = "FIND IN STORES",
  ctaHref = "/stores",

  // ticker
  scrollWords = ["Woush","Kyro","Holy Moly","Dry Bath","Odour Neutralizer","Skin Shield","Syrups"],
  scrollLineHeight = 50,
  scrollDuration = 0.3,
  scrollStaggerFactor = 10,

  // rolling THE CORNER
  rollingRepeat = 8,
  rollingPlayDuration = 4,
}) {
  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

  /* -------- intro reveal -------- */
  useEffect(() => {
    const reduce = window?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) { setShow(true); return; }
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), {threshold: 0.25});
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* -------- eyebrow split -------- */
  const eyebrowLines = useMemo(() => {
    const t = (eyebrow || "").trim();
    if (!t) return [];
    const orIdx = t.toLowerCase().indexOf(" or ");
    if (orIdx !== -1) return [t.slice(0, orIdx).trim(), t.slice(orIdx + 4).trim()];
    const words = t.split(/\s+/); const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }, [eyebrow]);

  /* ==================== ROLLING “THE CORNER” ==================== */
  const rollingRef = useRef(null);
  useEffect(() => {
    const root = rollingRef.current;
    const reduce = window?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!root || reduce) return;

    let tl;
    let splitDone = false;

    const splitChars = () => {
      if (splitDone) return;
      const text = root.textContent || "";
      root.textContent = "";
      root.style.whiteSpace = "nowrap";
      root.style.lineHeight = "1";

      Array.from(text).forEach((ch, i) => {
        const wrap = document.createElement("span");
        Object.assign(wrap.style, {
          display: "inline-grid",  // perfect overlay
          overflow: "hidden",
          height: "1em",
          verticalAlign: "top",
        });

        const makeLayer = (yStartPct) => {
          const el = document.createElement("span");
          el.textContent = ch === " " ? "\u00A0" : ch;
          Object.assign(el.style, {
            gridArea: "1 / 1",
            willChange: "transform",
            transform: yStartPct != null ? `translateY(${yStartPct}%)` : undefined,
          });
          return el;
        };

        const orig  = makeLayer(0);
        const clone = makeLayer(i % 2 === 0 ? -100 : 100);

        wrap.appendChild(orig);
        wrap.appendChild(clone);
        root.appendChild(wrap);
      });

      splitDone = true;
    };

    const playOnceThenReset = () => {
      splitChars();
      tl?.kill();
      tl = gsap.timeline({paused: true});

      const wraps = root.querySelectorAll("span[style*='inline-grid']");
      wraps.forEach((wrap, i) => {
        const [o, c] = wrap.childNodes;
        gsap.set(o, {yPercent: 0});
        gsap.set(c, {yPercent: i % 2 === 0 ? -100 : 100});
        tl.to([o, c], {
          yPercent: `+=${i % 2 === 0 ? 100 : -100}`,
          ease: "none",
          repeat: rollingRepeat,
        }, 0);
      });

      gsap.to(tl, {
        progress: 1,
        duration: rollingPlayDuration,
        ease: "power4.inOut",
        onComplete: () => tl.progress(0).pause() // reset to visible
      });
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) playOnceThenReset();
    }, {threshold: 0.6});

    io.observe(root);
    return () => { io.disconnect(); tl?.kill(); };
  }, [rollingRepeat, rollingPlayDuration]);

  /* ==================== SCROLL-STEPPED TICKER ==================== */
  const vListRef = useRef(null);
  const itemRefs = useRef([]);
  const charRefs = useRef([]);
  const isAnimatingRef = useRef(false);
  const indexRef = useRef(0);
  const inViewRef = useRef(false);

  useEffect(() => {
    const root = sectionRef.current;
    const reduce = window?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!root || reduce) return;

    const visIO = new IntersectionObserver(([e]) => { inViewRef.current = e.isIntersecting; }, {threshold: 0.2});
    visIO.observe(root);

    // split letters per <li>
    charRefs.current = [];
    itemRefs.current.forEach((li, i) => {
      if (!li) return;
      const original = li.dataset.raw || li.textContent;
      li.dataset.raw = original;
      li.textContent = "";
      const spans = [];
      for (const ch of original) {
        const s = document.createElement("span");
        s.style.display = "inline-block";
        s.style.willChange = "transform";
        s.textContent = ch === " " ? "\u00A0" : ch;
        li.appendChild(s);
        spans.push(s);
      }
      charRefs.current[i] = spans;
    });

    gsap.set(vListRef.current, { y: 0 });
    charRefs.current.forEach((chars, i) => gsap.set(chars, { y: i === 0 ? 0 : scrollLineHeight }));

    const step = (dir = 1) => {
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      const count = scrollWords.length;
      const prev = indexRef.current;
      const next = (prev + dir + count) % count;

      const targetY = -next * scrollLineHeight;
      const incoming = charRefs.current[next] || [];
      const dur = scrollDuration;
      const stagger = dur / Math.max(1, scrollStaggerFactor);

      gsap.set(incoming, { y: scrollLineHeight });
      const tl = gsap.timeline({
        onComplete: () => { indexRef.current = next; isAnimatingRef.current = false; }
      });
      tl.to(vListRef.current, { y: targetY, duration: dur, ease: "power2.out" }, 0)
        .to(incoming, { y: 0, duration: dur, stagger, ease: "power2.out" }, 0);
    };

    const obs = Observer.create({
      target: window,
      type: "wheel,touch,pointer",
      wheelSpeed: 1,
      tolerance: 8,
      preventDefault: false,
      onChangeY(self) {
        if (!inViewRef.current) return;
        if (self.deltaY > 0) step(+1);
        else if (self.deltaY < 0) step(-1);
      },
    });

    return () => { visIO.disconnect(); obs?.kill(); };
  }, [scrollWords, scrollDuration, scrollLineHeight, scrollStaggerFactor]);

  /* ==================== RENDER ==================== */
  return (
    <section
      ref={sectionRef}
      className="relative w-screen overflow-hidden left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
      style={{backgroundColor: bg}}
    >
      <div className="mx-auto  px-6 md:px-10 lg:px-16 py-16 md:py-24 lg:py-28">
        {/* Headline */}
        <div className="relative">
          <h2
            className={[
              "font-extrabold uppercase tracking-tight leading-[0.86]",
              "text-[clamp(42px,9vw,168px)]",
              "transition-transform transition-opacity duration-700 ease-out will-change-transform",
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
            ].join(" ")}
            style={{color: textLight}}
          >
            RIGHT AROUND
          </h2>

          {/* Ribbon + rolling text */}
          <div
            className={[
              "inline-block mt-2 md:mt-4 -ml-2",
              "transition-transform transition-opacity duration-700 ease-out will-change-transform",
              show ? "opacity-100 translate-y-0 rotate-[-2.5deg]" : "opacity-0 translate-y-6 rotate-[-6deg]",
            ].join(" ")}
            aria-hidden="true"
          >
            <span
              className="inline-block px-4 md:px-6 lg:px-8 py-1.5 md:py-2 lg:py-3 rounded-sm"
              style={{backgroundColor: ribbon}}
            >
              <span
                ref={rollingRef}
                className="block font-extrabold uppercase tracking-tight"
                style={{
                  color: "#ffffff",                     // white text on blue ribbon
                  fontSize: "clamp(36px,10vw,132px)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.01em",
                }}
              >
                THE CORNER
              </span>
            </span>
          </div>
        </div>

        {/* Ticker */}
        <div className="mt-8" style={{color: textLight}}>
          <div
            className="relative overflow-hidden"
            style={{ height: scrollLineHeight, lineHeight: `${scrollLineHeight}px` }}
          >
            <ul
              ref={vListRef}
              className="m-0 p-0"
              style={{ listStyle: "none", margin: 0, padding: 0, willChange: "transform" }}
            >
              {scrollWords.map((w, i) => (
                <li
                  key={`${w}-${i}`}
                  ref={(el) => (itemRefs.current[i] = el)}
                  style={{
                    height: scrollLineHeight,
                    lineHeight: `${scrollLineHeight}px`,
                    whiteSpace: "nowrap",
                    fontWeight: 800,
                    fontSize: "clamp(18px,5vw,36px)",
                  }}
                >
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-2 text-sm opacity-70">Scroll to cycle words</p>
        </div>

        {/* Eyebrow */}
        <div
          className="mt-6 max-w-xl text-sm md:text-base lg:text-lg leading-[1.55] md:leading-[1.6] space-y-1.5"
          style={{color: textLight}}
          role="text"
          aria-label={eyebrow}
        >
          {eyebrowLines.map((line, i) => (
            <p
              key={i}
              className={[
                "transition-transform transition-opacity duration-700 ease-out will-change-transform",
                show ? "opacity-90 translate-y-0" : "opacity-0 translate-y-2",
              ].join(" ")}
              style={{transitionDelay: show ? `${80 + i * 120}ms` : "0ms"}}
            >
              {line}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div
          className={[
            "mt-6 md:mt-8",
            "transition-transform transition-opacity duration-700 ease-out will-change-transform",
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          ].join(" ")}
          style={{transitionDelay: show ? `${80 + eyebrowLines.length * 120}ms` : "0ms"}}
        >
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full px-7 md:px-8 py-3 md:py-3.5 text-[13px] md:text-sm font-semibold tracking-wide shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 hover:brightness-110 transition"
            style={{backgroundColor: "#27aae1", color: "#ffffff"}}  // blue button, white text
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
