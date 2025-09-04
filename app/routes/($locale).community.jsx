// app/routes/($locale).community.jsx
import Header from "~/components/Header";
import { Link } from "react-router";
import { useEffect, useMemo, useRef, useState } from "react";

export const meta = () => [{ title: "Community" }];

const ACCENT = "#27aae1";

/* ---- reveal when the title hits the viewport center band ---- */
function useCenterReveal(ref, { once = true, rootMargin = "-40% 0px -40% 0px", threshold = 0.01 } = {}) {
  const [inView, setInView] = useState(false);
  const prefersReduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    [],
  );
  useEffect(() => {
    if (prefersReduced) { setInView(true); return; }
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); if (once) obs.disconnect(); } },
      { root: null, rootMargin, threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, once, rootMargin, threshold, prefersReduced]);
  return inView;
}

/* ---- single video tile: hover/touch play, leave pause+reset ---- */
function VideoTile({ src, poster = "", alt = "Community video", heightClass = "" }) {
  const vref = useRef(null);
  const play = () => { const v = vref.current; if (!v) return; try { v.play(); } catch {} };
  const stop = () => { const v = vref.current; if (!v) return; v.pause(); try { v.currentTime = 0; } catch {} };

  return (
    <figure
      className={[
        "overflow-hidden rounded-[28px] bg-white/5 ring-1 ring-white/10",
        "shadow-[0_14px_60px_rgba(0,0,0,.45)]",
        heightClass,
      ].join(" ")}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      onTouchStart={play}
      onTouchEnd={stop}
    >
      <video
        ref={vref}
        className="h-full w-full object-cover"
        muted
        preload="metadata"
        playsInline
        poster={poster || "/video-placeholder.png"}
        aria-label={alt}
      >
        <source src={src} type="video/mp4" />
        {alt}
      </video>
    </figure>
  );
}

export default function CommunityPage() {
  const heroRef = useRef(null);
  const heroIn = useCenterReveal(heroRef);

  /* ---- swap these with your actual /public paths ---- */
  const heroVideos = {
    leftTall:  { src: "/videos/community-01.mp4", poster: "/images/community-01.jpg" },
    rightTall: { src: "/videos/community-02.mp4", poster: "/images/community-02.jpg" },
  };

  /* ===== EXACT CARD COUNT: 2 hero + 15 grid = 17 total ===== */
  const TOTAL_GRID_CARDS = 15;

  // Build grid list (15 items)
  const allGrid = Array.from({ length: TOTAL_GRID_CARDS }).map((_, i) => ({
    src: `/videos/community-${String(i + 6).padStart(2, "0")}.mp4`,
    poster: `/images/community-${((i % 6) + 1).toString().padStart(2, "0")}.jpg`,
  }));

  // Split into 4 columns and vertically stagger for irregular feel
  const colCountLg = 4;
  const columns = Array.from({ length: colCountLg }, () => []);
  allGrid.forEach((item, i) => columns[i % colCountLg].push(item));
  const colOffsets = ["mt-0", "mt-16", "mt-32", "mt-48"];

  return (
    <main className="bg-black text-white">
      <Header />

      {/* ===================== HERO (Full screen, NO small wide row) ===================== */}
      <section className="relative isolate min-h-[100svh] flex items-center">
        <div className="mx-auto w-full max-w-[1920px] px-4 md:px-8">
          {/* small accent */}
          <div className="flex justify-center pb-6">
            <span className="inline-block h-[3px] w-12 rounded-full" style={{ background: ACCENT }} />
          </div>

          <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
            {/* Tall portrait left — BIGGER */}
            <div className="hidden md:block col-span-12 md:col-span-3">
              <VideoTile {...heroVideos.leftTall} heightClass="h-[78vh] lg:h-[86vh]" />
            </div>

            {/* Title */}
            <div ref={heroRef} className="col-span-12 md:col-span-6 text-center">
              <h1 className={`reveal-hero reveal-title ${heroIn ? "is-inview" : ""}`}>
                <span className="reveal-line">TASTY</span>
                <span className="reveal-line delay-2" style={{ color: ACCENT }}>TALKS</span>
              </h1>
              <p className="mt-4 max-w-xl mx-auto text-white/80">
                Real people, real takes. Hover a tile to play the clip.
              </p>
            </div>

            {/* Tall portrait right — BIGGER */}
            <div className="hidden md:block col-span-12 md:col-span-3">
              <VideoTile {...heroVideos.rightTall} heightClass="h-[78vh] lg:h-[86vh]" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== IRREGULAR GRID (cards made BIGGER) ===================== */}
      <section className="py-10 md:py-14">
        <div className="mx-auto w-full max-w-[1920px] px-4 md:px-8">
          {/* Desktop: 4 columns with different top margins */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-8">
            {columns.map((col, cIdx) => (
              <div key={cIdx} className={colOffsets[cIdx]}>
                {col.map((v, i) => (
                  <div key={i} className="mb-8">
                    {/* BIGGER grid card height */}
                    <VideoTile {...v} heightClass="h-[60vh]" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Mobile / tablet: 2 columns, bigger cards too */}
          <div className="grid grid-cols-2 gap-5 lg:hidden">
            {allGrid.map((v, i) => (
              <div key={i} className={i % 2 === 0 ? "mt-0" : "mt-6"}>
                <VideoTile {...v} heightClass="h-[48vh]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back link */}
      <section className="py-12">
        <div className="mx-auto w-full max-w-[1200px] px-6 text-center">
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
