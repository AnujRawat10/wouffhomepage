// app/routes/($locale).about.jsx
import Header from "~/components/Header";
import { Link } from "react-router";
import { useEffect, useMemo, useRef, useState } from "react";

export const meta = () => [{ title: "About" }];

const ACCENT = "#27aae1";

/** Observe when an element crosses the viewport center band */
function useCenterReveal(ref, { once = true, rootMargin = "-40% 0px -40% 0px", threshold = 0.01 } = {}) {
  const [inView, setInView] = useState(false);

  const prefersReduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    []
  );

  useEffect(() => {
    if (prefersReduced) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { root: null, rootMargin, threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, once, rootMargin, threshold, prefersReduced]);

  return inView;
}

export default function AboutPage() {
  // refs for each animated block
  const heroRef = useRef(null);
  const big1Ref = useRef(null);
  const big2Ref = useRef(null);
  const ethosRef = useRef(null);

  const heroIn = useCenterReveal(heroRef);
  const big1In = useCenterReveal(big1Ref);
  const big2In = useCenterReveal(big2Ref);
  const ethosIn = useCenterReveal(ethosRef);

  return (
    <main className="bg-black text-white">
      {/* ===== HERO (image optional) ===== */}
      <section className="relative min-h-screen isolate overflow-hidden">
        <Header />

        {/* Base black, optional image, then a legibility wash */}
        <div className="absolute inset-0 -z-30 bg-black" />
        <div
          className="absolute inset-0 -z-20 bg-center bg-cover"
          style={{ backgroundImage: "url(/images/about-hero.jpg)" }} // safe if file missing
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-black/45" aria-hidden />

        {/* Centered animated title */}
        <div ref={heroRef} className="relative z-10 grid min-h-[80svh] place-items-center px-6 text-center">
          <h1 className={`reveal-hero reveal-title ${heroIn ? "is-inview" : ""}`}>
            <span className="reveal-line">ABOUT</span>
            <span className="reveal-line delay-2" style={{ color: ACCENT }}>
              US
            </span>
          </h1>
        </div>
      </section>

      {/* ===== BIG STATEMENTS (animated on scroll) ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 ref={big1Ref} className={`reveal-heading reveal ${big1In ? "is-inview" : ""}`}>
            <span className="reveal-line">WE’RE OBSESSED WITH BUILDING</span>
            <span className="reveal-line delay-2">
              <span style={{ color: ACCENT }}>WORLD-CLASS</span> EXPERIENCES.
            </span>
          </h2>

          <h3 ref={big2Ref} className={`mt-12 reveal-subheading reveal ${big2In ? "is-inview" : ""}`}>
            <span className="reveal-line">STILL A LITTLE WILD—JUST</span>
            <span className="reveal-line delay-2">
              <span style={{ color: ACCENT }}>SMARTER</span> ABOUT IT.
            </span>
          </h3>
        </div>
      </section>

      {/* ===== BRAND ETHOS (animated on scroll) ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 ref={ethosRef} className={`reveal-heading reveal ${ethosIn ? "is-inview" : ""}`}>
            <span className="reveal-line">BRAND</span>
            <span className="reveal-line delay-2">
              <span style={{ color: ACCENT }}>ETHOS</span>
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-white/85">
            We celebrate curiosity, craft and momentum. We chase the playful edge, ship with intent,
            and keep things human. While the world gets louder, we focus on clarity, quality, and
            experiences that actually make people feel something.
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-white/60">
            TL;DR: push limits, keep standards high, and have fun while doing it.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto max-w-[1200px] px-6 pt-12">
          {/* Mobile stack */}
          <div className="grid gap-6 md:hidden">
            <EthosCard index="01" title="Recapture Your Youth" />
            <EthosCard index="02" title="Break Some Rules" elevate />
            <EthosCard index="03" title="Rediscover What You’re Capable Of" />
          </div>

          {/* Desktop tilted trio */}
          <div className="relative hidden md:block" style={{ height: 460 }}>
            <div className="absolute left-0 bottom-8 w-[40%] -rotate-6">
              <EthosCard index="01" title="Recapture Your Youth" />
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[46%] rotate-6">
              <EthosCard index="02" title="Break Some Rules" elevate />
            </div>
            <div className="absolute right-0 bottom-0 w-[42%] rotate-3">
              <EthosCard index="03" title="Rediscover What You’re Capable Of" />
            </div>
          </div>
        </div>
      </section>

      {/* Back link */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5
                       backdrop-blur-md px-6 py-3 text-sm hover:bg-white/10 transition"
          >
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

/* ---- Card used above ---- */
function EthosCard({ index = "01", title, elevate = false }) {
  return (
    <div
      className={[
        "rounded-[28px] bg-white/10 border border-white/15 backdrop-blur-xl",
        "px-6 md:px-8 py-10 md:py-12 shadow-[0_18px_60px_rgba(0,0,0,.35)]",
        elevate ? "shadow-[0_30px_100px_rgba(0,0,0,.55)]" : "",
      ].join(" ")}
    >
      <div className="flex items-center justify-between text-white/60 text-sm">
        <span>{index}</span>
        <span className="inline-block h-[3px] w-10 rounded-full" style={{ background: ACCENT }} />
      </div>
      <h4 className="mt-6 text-2xl md:text-3xl font-extrabold tracking-tight">{title}</h4>
    </div>
  );
}
