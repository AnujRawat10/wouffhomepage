// app/routes/($locale).community.jsx
import Header from "~/components/Header";
import { Link } from "react-router";
import { useEffect, useMemo, useRef, useState } from "react";

export const meta = () => [{ title: "Community" }];

const ACCENT = "#27aae1";

/* Reveal the title only when it hits the middle band of the viewport */
function useCenterReveal(
  ref,
  { once = true, rootMargin = "-40% 0px -40% 0px", threshold = 0.01 } = {},
) {
  const [inView, setInView] = useState(false);
  const prefersReduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    [],
  );

  useEffect(() => {
    if (prefersReduced) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        }
      },
      { root: null, rootMargin, threshold },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, once, rootMargin, threshold, prefersReduced]);

  return inView;
}

/* Single video tile: hover/touch play, leave pause+reset — no posters */
function VideoTile({ src, alt = "Community video", heightClass = "" }) {
  const vref = useRef(null);

  const play = () => {
    const v = vref.current;
    if (!v) return;
    try {
      v.play();
    } catch {}
  };

  const stop = () => {
    const v = vref.current;
    if (!v) return;
    v.pause();
    try {
      v.currentTime = 0;
    } catch {}
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const v = vref.current;
      if (!v) return;
      if (v.paused) play();
      else stop();
    }
  };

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
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label={alt}
      role="button"
    >
      {/* Neutral backdrop so there’s no flash of black before first frame */}
      <div className="h-full w-full bg-black/10">
        <video
          ref={vref}
          className="h-full w-full object-cover opacity-0 transition-opacity duration-300"
          muted
          preload="auto"   // fetch first frame ASAP (no poster)
          playsInline
          onLoadedData={(e) => e.currentTarget.classList.remove("opacity-0")}
          aria-label={alt}
        >
          <source src={src} type="video/mp4" />
          {alt}
        </video>
      </div>
    </figure>
  );
}

export default function CommunityPage() {
  const heroRef = useRef(null);
  const heroIn = useCenterReveal(heroRef);

  /* Hero uses your s1 & s2 in /public/video */
  const heroVideos = {
    leftTall: { src: "/video/s1.mp4" },
    rightTall: { src: "/video/s2.mp4" },
  };

  /* ===== EXACT CARD COUNT: 2 hero + 15 grid = 17 total ===== */
  const TOTAL_GRID_CARDS = 15;

  // Grid videos use /video/s3.mp4 ... /video/s17.mp4 (no posters)
  const allGrid = Array.from({ length: TOTAL_GRID_CARDS }).map((_, i) => {
    const n = i + 3; // 3..17
    return { src: `/video/s${n}.mp4` };
  });

  // Split into 4 columns and vertically stagger for irregular feel
  const colCountLg = 4;
  const columns = Array.from({ length: colCountLg }, () => []);
  allGrid.forEach((item, i) => columns[i % colCountLg].push(item));
  const colOffsets = ["mt-0", "mt-16", "mt-32", "mt-48"];

  return (
    <main className="bg-black text-white">
      <Header />

      {/* HERO */}
      <section className="relative isolate min-h-[100svh] flex items-center">
        <div className="mx-auto w-full max-w-[1920px] px-4 md:px-8">
          <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
            {/* Tall left */}
            <div className="hidden md:block col-span-12 md:col-span-3">
              <VideoTile {...heroVideos.leftTall} heightClass="h-[78vh] lg:h-[86vh]" />
            </div>

            {/* Title */}
            <div ref={heroRef} className="col-span-12 md:col-span-6 text-center">
              <h1 className={`reveal-hero reveal-title ${heroIn ? "is-inview" : ""}`}>
                <span className="reveal-line">OUR</span>
                <span className="reveal-line delay-2" style={{ color: ACCENT }}>
                  COMMUNITY
                </span>
              </h1>
              <p className="mt-4 max-w-xl mx-auto text-white/80">
                EVERYTHING REAL. HOVER A TILE TO PLAY THE REEL.
              </p>
            </div>

            {/* Tall right */}
            <div className="hidden md:block col-span-12 md:col-span-3">
              <VideoTile {...heroVideos.rightTall} heightClass="h-[78vh] lg:h-[86vh]" />
            </div>
          </div>
        </div>
      </section>

      {/* IRREGULAR GRID */}
      <section className="py-10 md:py-14">
        <div className="mx-auto w-full max-w-[1920px] px-4 md:px-8">
          {/* Desktop: 4 columns with different top margins */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-8">
            {columns.map((col, cIdx) => (
              <div key={cIdx} className={colOffsets[cIdx]}>
                {col.map((v, i) => (
                  <div key={i} className="mb-8">
                    <VideoTile {...v} heightClass="h-[60vh]" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Mobile / tablet: SINGLE CARD PER ROW */}
          <div className="grid grid-cols-1 gap-5 lg:hidden">
            {allGrid.map((v, i) => (
              <div key={i} className="mt-0">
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
