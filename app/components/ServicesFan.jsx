"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router" // keep Hydrogen/Remix Link

// Simple clsx helper without external deps
function cx(...args) {
  return args.filter(Boolean).join(" ")
}

function useInView(ref, { rootMargin = "0px 0px -10% 0px", threshold = 0.15 } = {}) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      root: null,
      rootMargin,
      threshold,
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, rootMargin, threshold])
  return inView
}

function VideoCard({
  title,
  headerBg = "#5E341E",
  videoSrc = "",
  poster = "",
  alt = "",
  className = "",
  visible = false,
  index = 0,
}) {
  const videoRef = useRef(null)

  // Hover/focus play, leave/blur pause and reset
  const play = () => {
    const v = videoRef.current
    if (!v) return
    try {
      v.play()
    } catch (_e) {}
  }
  const stop = () => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    try {
      v.currentTime = 0
    } catch (_e) {}
  }

  return (
    <div
      className={cx(
        "group relative select-none w-[220px] h-[340px] md:w-[260px] md:h-[400px] lg:w-[300px] lg:h-[460px]",
        "rounded-[28px] bg-white shadow-xl shadow-black/20 border border-black/5 overflow-hidden",
        "transition-transform duration-300 ease-out will-change-transform",
        className,
      )}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      onTouchStart={play}
      onTouchEnd={stop}
      aria-label={alt || title || "Video card"}
    >
      {/* Header strip */}
      <div
        className="absolute inset-x-0 top-0 h-[88px] md:h-[100px] lg:h-[110px] rounded-t-[28px] flex items-end"
        style={{ backgroundColor: headerBg }}
      >
        {title ? (
          <h3 className="px-5 pb-4 text-[18px] md:text-[22px] lg:text-[26px] font-extrabold tracking-[-0.015em] text-white drop-shadow-sm leading-none">
            {title}
          </h3>
        ) : null}
      </div>

      {/* Video area */}
      <div className="absolute inset-x-0 bottom-0 top-[88px] md:top-[100px] lg:top-[110px]">
        <video
          ref={videoRef}
          className="h-full w-full object-cover rounded-b-[28px]"
          muted
          playsInline
          preload="metadata"
          poster={poster || "/video-placeholder.png"}
        >
          {videoSrc ? <source src={videoSrc} type="video/mp4" /> : null}
          {alt || title || "Video"}
        </video>
      </div>

      {/* Hover depth ring */}
      <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-0 ring-black/0 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:ring-1 group-hover:ring-black/10 transition-all" />
    </div>
  )
}

export default function VideoFanSection({
  items = [
    { title: "EVERY", headerBg: "#8C5A3D", videoSrc: "/video/s1.mp4", poster: "" },
    { title: "WASH", headerBg: "#CCB69E", videoSrc: "/video/s2.mp4", poster: "" },
    { title: "UNLEASHES", headerBg: "#B23A48", videoSrc: "/video/s3.mp4", poster: "" },
    { title: "THEIR", headerBg: "#0E2C4F", videoSrc: "/video/s4.mp4", poster: "" },
    { title: "PUPPY", headerBg: "#7B3F00", videoSrc: "/video/s5.mp4", poster: "" },
    // { title: "PERSONALITY", headerBg: "#B77F6A", videoSrc: "/video/s6.mp4", poster: "" },
  ],
  exploreHref = "/stories",
  bg = "#F6EDE3",
  fan = [
    { left: "0%",  rotate: -10, y: 24, z: 10 },
    { left: "16%", rotate: -3,  y: 0,  z: 20 },
    { left: "34%", rotate: 6,   y: 18, z: 30 },
    { left: "54%", rotate: -5,  y: -6, z: 20 },
    { left: "73%", rotate: 9,   y: 20, z: 10 },
    { left: "88%", rotate: 2,   y: 10, z: 5  },
  ],
  header = { text: "Pet Stories", accent: "#C98C3C" },
}) {
  const wrapRef = useRef(null)
  const inView = useInView(wrapRef, { rootMargin: "0px 0px -20% 0px", threshold: 0.15 })

  // Stagger-in once
  const [visibleIdx, setVisibleIdx] = useState(-1)
  const hasAnimatedRef = useRef(false)
  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return
    hasAnimatedRef.current = true
    let t
    let i = -1
    const step = () => {
      i += 1
      setVisibleIdx((prev) => (i > prev ? i : prev))
      if (i < Math.min(items.length, fan.length) - 1) t = setTimeout(step, 140)
    }
    step()
    return () => t && clearTimeout(t)
  }, [inView, items.length, fan.length])

  // Respect reduced motion
  const prefersReduced = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )

  return (
    <section className="relative w-full" style={{ background: bg }}>
      <div ref={wrapRef} className="mx-auto max-w-[1400px] px-4 md:px-6 py-16 md:py-24">
        {/* Title row */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-[32px] md:text-[44px] lg:text-[56px] font-extrabold tracking-tight text-[#3B2A24] text-pretty">
            {header.text}{" "}
            <span className="inline-block rounded-md px-2 py-1 text-white" style={{ backgroundColor: header.accent }}>
              Reactions
            </span>
          </h2>
          <p className="mt-2 text-sm md:text-base text-[#6B5B53]">
            Hover a card to play the video. Videos pause when not hovered.
          </p>
        </div>

        {/* Desktop fan layout */}
        <div className="relative hidden md:block h-[520px] lg:h-[560px]">
          {items.slice(0, fan.length).map((it, i) => {
            const pos = fan[i] || fan[fan.length - 1]

            // combine rotation + slide via one transform string (avoids Tailwind transform override)
            const isVisible = prefersReduced || i <= visibleIdx
            const translateY = isVisible ? 0 : 64 // px (roughly Tailwind translate-y-16)
            const opacity = isVisible ? 1 : 0

            return (
              <div
                key={i}
                className="absolute will-change-transform"
                style={{
                  left: pos.left,
                  top: `${pos.y}px`,
                  zIndex: pos.z,
                  opacity,
                  transform: `translateY(${translateY}px) rotate(${pos.rotate}deg)`,
                  transition: "transform 700ms ease-out, opacity 700ms ease-out",
                  transitionDelay: isVisible ? `${i * 120}ms` : "0ms",
                }}
              >
                <VideoCard
                  title={it.title}
                  headerBg={it.headerBg}
                  videoSrc={it.videoSrc}
                  poster={it.poster}
                  alt={it.title ? `${it.title} video` : "User video"}
                  index={i}
                  visible={isVisible}
                />
              </div>
            )
          })}

          {/* CTA */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <Link
              to={exploreHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#C98C3C] px-6 py-3 text-white font-semibold shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Explore All <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>

        {/* Mobile: horizontal snap scroller */}
        <div className="md:hidden">
          <div className="relative -mx-4 px-4">
            <div
              className={[
                "flex gap-4 overflow-x-auto pb-8",
                "snap-x snap-mandatory scroll-pl-4",
                "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              ].join(" ")}
            >
              {items.map((it, i) => (
                <div
                  key={i}
                  className={cx(
                    "snap-center shrink-0 transition-opacity duration-700",
                    inView ? "opacity-100" : "opacity-0",
                  )}
                  style={{ transitionDelay: inView ? `${i * 100}ms` : "0ms" }}
                >
                  <VideoCard
                    title={it.title}
                    headerBg={it.headerBg}
                    videoSrc={it.videoSrc}
                    poster={it.poster}
                    alt={it.title ? `${it.title} video` : "User video"}
                    className="w-[240px] h-[360px] rotate-0"
                    index={i}
                    visible={inView}
                  />
                </div>
              ))}
            </div>

            <div className="mt-2 flex justify-center">
              <Link
                to={exploreHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#C98C3C] px-5 py-2.5 text-white font-semibold shadow-lg"
              >
                Explore All <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
