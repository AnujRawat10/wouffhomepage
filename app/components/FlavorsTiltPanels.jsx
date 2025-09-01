"use client"

/**
 * FlavorsHorizontalScroller.jsx (JSX only)
 *
 * Behavior:
 * - Vertical scroll reaches this section -> sticky "stage" locks under header.
 * - While sticky, the product track scrolls horizontally; left headline stays fixed.
 * - Words in the headline highlight one-by-one (cumulative); first word starts faded.
 * - After the last product, sticky releases and page returns to normal vertical scroll.
 *
 * Images:
 * - Put your images in: /public/images/flavors/
 *   Example files the data below expects (you can rename/update in the products array):
 *   - chocolate-can.png, chocolate-piece.png, wafer-bite.png
 *   - strawberry-can.png, strawberry.png
 *   - vanilla-can.png, vanilla-bean.png
 *   - banana-can.png, banana.png
 *   - mocha-can.png, coffee-bean.png
 *
 * Accessibility:
 * - All images include alt text. Decorative garnish can use empty alt if purely decorative.
 */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"

function clamp(n, min, max) {
  return Math.max(min, Math.min(n, max))
}
function lerp(a, b, t) {
  return a + (b - a) * t
}

export default function FlavorsHorizontalScroller({
  headerOffsetPx = 88, // keep below your site header
  pageBg = "#F6E8DC", // light cream
  words = "WE HAVE 6 FREAKING DELICIOUS FLAVORS",
  // Adjust pacing: smaller = slower highlight
  highlightStart = 0.08, // progress before first highlight (keeps first word faded at first)
  highlightRange = 0.82, // portion of the sticky window used for word reveals
  smoothing = 0.15, // rAF lerp smoothing for buttery transforms
  pinnedVh = 72, // percentage of viewport height the sticky stage occupies
  // 3-5 color system: brand brown, caramel accent, off-white, deep brown
  colors = {
    headline: "#4C2A22", // deep brown text
    faded: "rgba(76,42,34,0.28)", // faded deep brown
    sticker: "#C8873D", // caramel accent (if you add sticker later)
    pageBg: "#F6E8DC", // off-white paper
    panelText: "#F7E7DB", // light heading on colored cards
  },
  // Product panels (add as many as you want)
  products = [
    {
      title: "CHOCOLATE MILK",
      bgColor: "#CB8F63",
      can: { src: "/images/flavors/chocolate-can.png", alt: "Chocolate milk can" },
      garnish: [
        {
          src: "/images/flavors/chocolate-piece.png",
          alt: "Chocolate piece",
          className: "left-6 top-6 rotate-[-12deg]",
        },
        { src: "/images/flavors/wafer-bite.png", alt: "Wafer bite", className: "right-8 top-[30%] rotate-[10deg]" },
      ],
      tilt: "-rotate-6",
    },
    {
      title: "STRAWBERRY MILK",
      bgColor: "#D24B57",
      can: { src: "/images/flavors/strawberry-can.png", alt: "Strawberry milk can" },
      garnish: [
        { src: "/images/flavors/strawberry.png", alt: "Strawberry", className: "left-8 top-8 rotate-[8deg]" },
        { src: "/images/flavors/strawberry.png", alt: "Strawberry", className: "right-10 top-[36%] rotate-[-12deg]" },
      ],
      tilt: "rotate-6",
    },
    {
      title: "VANILLA MILK",
      bgColor: "#E2CFAE",
      can: { src: "/images/flavors/vanilla-can.png", alt: "Vanilla milk can" },
      garnish: [
        { src: "/images/flavors/vanilla-bean.png", alt: "Vanilla bean", className: "left-8 bottom-10 rotate-[12deg]" },
      ],
      tilt: "-rotate-3",
    },
    {
      title: "BANANA MILK",
      bgColor: "#E9C457",
      can: { src: "/images/flavors/banana-can.png", alt: "Banana milk can" },
      garnish: [{ src: "/images/flavors/banana.png", alt: "Banana", className: "right-8 top-10 rotate-[6deg]" }],
      tilt: "rotate-3",
    },
    {
      title: "MOCHA LATTE",
      bgColor: "#A9663F",
      can: { src: "/images/flavors/mocha-can.png", alt: "Mocha latte can" },
      garnish: [
        { src: "/images/flavors/coffee-bean.png", alt: "Coffee bean", className: "left-6 top-[20%] rotate-[-8deg]" },
      ],
      tilt: "-rotate-2",
    },
  ],
}) {
  const wrapperRef = useRef(null)
  const stickyRef = useRef(null)
  const rightRef = useRef(null)
  const trackRef = useRef(null)

  const [metrics, setMetrics] = useState({
    stickyH: 0,
    rightW: 0,
    trackW: 0,
    scrollLen: 0,
    offsets: [], // centers-to-viewport offsets for each card
    targets: [], // step targets including left-aligned start, then center of each card
    initialOffset: 0, // left-aligned start (0)
  })

  const wordList = useMemo(() => {
    return words.trim().split(/\s+/).filter(Boolean)
  }, [words])

  // Measure sizes to compute the vertical scroll length needed for horizontal pan
  useLayoutEffect(() => {
    function measure() {
      const vh = typeof window !== "undefined" ? window.innerHeight : 0
      const stickyH = Math.max(360, Math.round((vh * pinnedVh) / 100) - headerOffsetPx)
      const rightW = rightRef.current ? rightRef.current.clientWidth : 0

      // compute card center offsets -> amounts we must translate the track
      let offsets = []
      let trackW = 0

      if (trackRef.current) {
        const cards = Array.from(trackRef.current.querySelectorAll(".js-card"))
        trackW = trackRef.current.scrollWidth

        offsets = cards.map((card) => {
          const rect = card.getBoundingClientRect()
          // left of card relative to track
          const leftInTrack = card.offsetLeft
          const centerInTrack = leftInTrack + card.clientWidth / 2
          // how much to translateX so that card center == right column center
          const needed = Math.max(0, centerInTrack - rightW / 2)
          return needed
        })
      }

      if (!offsets.length) offsets = [0]

      const targets = [0, ...offsets]
      // total distance from left start to last card centered
      const totalDist = targets.length > 1 ? Math.max(0, targets[targets.length - 1] - targets[0]) : 0

      setMetrics({
        stickyH,
        rightW,
        trackW,
        scrollLen: totalDist,
        offsets,
        targets,
        initialOffset: 0, // left-aligned start
      })

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(0px)`
      }
    }

    measure()
    const ro = new ResizeObserver(() => measure())
    if (stickyRef.current) ro.observe(stickyRef.current)
    if (trackRef.current) ro.observe(trackRef.current)
    if (rightRef.current) ro.observe(rightRef.current)
    window.addEventListener("orientationchange", measure)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("orientationchange", measure)
      window.removeEventListener("resize", measure)
    }
  }, [headerOffsetPx, pinnedVh])

  // rAF loop to map vertical scroll to horizontal translate
  useEffect(() => {
    let rafId = 0
    let current = metrics.initialOffset || 0

    function loop() {
      if (!wrapperRef.current || !trackRef.current) {
        rafId = requestAnimationFrame(loop)
        return
      }

      const rect = wrapperRef.current.getBoundingClientRect()
      const start = rect.top + window.scrollY
      const y = window.scrollY

      // While sticky, progress 0..1 over the entire horizontal journey
      const stickyStart = start
      const p = metrics.scrollLen > 0 ? clamp((y - stickyStart) / metrics.scrollLen, 0, 1) : 0

      const N = Math.max(1, (metrics.targets?.length || 1) - 1) // segments
      const s = p * N
      const i = Math.floor(s)
      const t = clamp(s - i, 0, 1)

      const startOff = metrics.targets?.[i] ?? 0
      const endOff = metrics.targets?.[Math.min(i + 1, (metrics.targets?.length || 1) - 1)] ?? startOff

      const target = lerp(startOff, endOff, t)
      current = lerp(current, target, smoothing)

      trackRef.current.style.transform = `translateX(-${current}px)`
      stickyRef.current?.style.setProperty("--progress", String(p))

      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [metrics.scrollLen, metrics.targets, metrics.initialOffset, smoothing])

  // Compute active word count from progress (cumulative; first word faded initially)
  const activeCountStyle = {
    // CSS var --progress is set in the rAF loop above
    // We'll use it in inline style calculations in render for simplicity
  }

  // Total vertical height = sticky height + horizontal scroll length
  const sectionStyle = {
    backgroundColor: pageBg || colors.pageBg,
    height: metrics.stickyH + metrics.scrollLen || undefined,
    contain: "paint",
  }

  // Helper to map --progress to active count deterministically in render
  function getActiveCount() {
    // read progress from style; fallback to 0
    const pStr = stickyRef.current?.style.getPropertyValue("--progress") || "0"
    const p = clamp(Number.parseFloat(pStr) || 0, 0, 1)
    const eased = clamp((p - highlightStart) / Math.max(0.001, highlightRange), 0, 1)
    const count = Math.floor(eased * wordList.length)
    return clamp(count, 0, wordList.length)
  }

  const leftColumn = "flex-1 min-w-[40%] flex items-start justify-start px-6 md:px-10 lg:px-16 pt-2 md:pt-4"

  const rightColumn = "relative flex-1 min-w-0 overflow-hidden px-6 md:px-10 lg:px-12"

  return (
    <section
      ref={wrapperRef}
      className="relative w-screen isolate overflow-x-hidden left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
      style={{
        backgroundColor: pageBg || colors.pageBg,
        height: metrics.stickyH + metrics.scrollLen,
        contain: "paint",
      }}
    >
      {/* Sticky stage that locks under the header */}
      <div
        ref={stickyRef}
        className="sticky left-0 right-0 flex w-full items-stretch gap-4 md:gap-8"
        style={{ top: headerOffsetPx, height: metrics.stickyH }}
      >
        {/* Left: fixed headline with word-by-word cumulative highlight */}
        <div className={leftColumn}>
          <h2
            className="text-balance select-none leading-[0.95] font-extrabold"
            style={{ color: colors.headline, fontSize: "clamp(32px,8vw,104px)" }}
            aria-label={words}
          >
            {wordList.map((w, i) => {
              const activeCount = getActiveCount()
              const isActive = i < activeCount
              return (
                <span
                  key={i}
                  className={["transition-all duration-200 will-change-transform", isActive ? "opacity-100" : ""].join(
                    " ",
                  )}
                  style={{
                    opacity: isActive ? 1 : 0.3,
                    color: isActive ? colors.headline : colors.faded,
                    marginRight: "0.25ch",
                  }}
                >
                  {w.toUpperCase()}
                </span>
              )
            })}
          </h2>
        </div>

        {/* Right: horizontal product track that pans while sticky */}
        <div ref={rightRef} className={rightColumn} aria-hidden="false">
          <div
            ref={trackRef}
            className="flex h-full items-center gap-8 md:gap-12 will-change-transform"
            style={{ width: "max-content" }}
          >
            {products.map((p, idx) => (
              <ProductPanel key={idx} data={p} colors={colors} cardClass="js-card" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductPanel({ data, colors, cardClass = "" }) {
  return (
    <div
      className={[
        "relative h-[56vh] min-h-[340px] w-[62vw] sm:w-[52vw] md:w-[42vw] max-w-[640px]",
        "rounded-[28px] shadow-xl overflow-visible md:overflow-hidden",
        "shrink-0",
        data.tilt || "",
        cardClass, // class hook for measurement
      ].join(" ")}
      style={{ backgroundColor: data.bgColor || "#D08352" }}
    >
      {/* Can image */}
      {data?.can?.src && (
        <img
          src={data.can.src || "/placeholder.svg"}
          alt={data.can.alt || ""}
          className="pointer-events-none absolute -right-6 bottom-[-6%] top-[-6%] m-auto h-[112%] w-auto object-contain drop-shadow-xl"
          draggable={false}
        />
      )}

      {/* Garnish items */}
      {Array.isArray(data.garnish) &&
        data.garnish.map((g, i) => (
          <img
            key={i}
            src={g.src || "/placeholder.svg"}
            alt={g.alt || ""}
            className={`pointer-events-none absolute h-20 w-20 md:h-24 md:w-24 object-contain ${g.className || ""}`}
            draggable={false}
          />
        ))}

      {/* Title label */}
      {data.title && (
        <div className="absolute bottom-5 left-5 pointer-events-none select-none">
          <span
            className="block text-[clamp(20px,5vw,46px)] font-extrabold tracking-tight"
            style={{ color: colors.panelText || "#F7E7DB" }}
          >
            {data.title}
          </span>
        </div>
      )}
    </div>
  )
}
