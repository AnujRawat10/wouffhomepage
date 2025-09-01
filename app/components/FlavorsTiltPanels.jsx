"use client"

import {useEffect, useLayoutEffect, useMemo, useRef, useState} from "react"

function clamp(n, min, max) { return Math.max(min, Math.min(n, max)) }
function lerp(a, b, t) { return a + (b - a) * t }

export default function FlavorsHorizontalScroller({
  headerOffsetPx = 88,
  containerHeightPx = 1000,
  pageBg = "#F6E8DC",
  words = "WE HAVE DIFFERENT VARIANTS IN EACH CATEGORY",
  highlightStart = 0.08,
  highlightRange = 0.82,
  smoothing = 0.15,
  pinnedVh = 58,
  colors = {
    headline: "#4C2A22",
    faded: "rgba(76,42,34,0.28)",
    sticker: "#C8873D",
    pageBg: "#F6E8DC",
    panelText: "#F7E7DB",
  },
  products = [
    {
      title: "WOUSH",
      bgColor: "#CB8F63",
      can: {src: "/flavors/f1.png", alt: "Chocolate milk can"},
      garnish: [
        {src: "/images/chocolate-piece.png", alt: "Chocolate piece", className: "left-6 top-6 rotate-[-12deg]"},
        {src: "/images/flavors/wafer-bite.png", alt: "Wafer bite", className: "right-8 top-[30%] rotate-[10deg]"},
      ],
      tilt: "-rotate-6",
    },
    {
      title: "DRY BATH",
      bgColor: "#D24B57",
      can: {src: "/images/flavors/strawberry-can.png", alt: "Strawberry milk can"},
      garnish: [
        {src: "/images/flavors/strawberry.png", alt: "Strawberry", className: "left-8 top-8 rotate-[8deg]"},
        {src: "/images/flavors/strawberry.png", alt: "Strawberry", className: "right-10 top-[36%] rotate-[-12deg]"},
      ],
      tilt: "rotate-6",
    },
    {
      title: "KYRO",
      bgColor: "#E2CFAE",
      can: {src: "/images/flavors/vanilla-can.png", alt: "Vanilla milk can"},
      garnish: [{src: "/images/flavors/vanilla-bean.png", alt: "Vanilla bean", className: "left-8 bottom-10 rotate-[12deg]"}],
      tilt: "-rotate-3",
    },
    {
      title: "HOLY MOLY",
      bgColor: "#E9C457",
      can: {src: "/images/flavors/banana-can.png", alt: "Banana milk can"},
      garnish: [{src: "/images/flavors/banana.png", alt: "Banana", className: "right-8 top-10 rotate-[6deg]"}],
      tilt: "rotate-3",
    },
    {
      title: "ODOUR NEUTRALISER",
      bgColor: "#A9663F",
      can: {src: "/images/flavors/mocha-can.png", alt: "Mocha latte can"},
      garnish: [{src: "/images/flavors/coffee-bean.png", alt: "Coffee bean", className: "left-6 top-[20%] rotate-[-8deg]"}],
      tilt: "-rotate-2",
    },
  ],
}) {
  const wrapperRef = useRef(null)
  const stickyRef  = useRef(null)
  const rightRef   = useRef(null)
  const trackRef   = useRef(null)

  const [metrics, setMetrics] = useState({
    stickyH: 0,
    rightW: 0,
    trackW: 0,
    horizDist: 0,
    vertBudget: 0,
  })

  const wordList = useMemo(() => words.trim().split(/\s+/).filter(Boolean), [words])

  // Measure: make stage tall enough so NO CARD IS CROPPED
  useLayoutEffect(() => {
    function measure() {
      const vh = typeof window !== "undefined" ? window.innerHeight : 0
      const desiredSticky = Math.max(300, Math.round((vh * pinnedVh) / 100) - headerOffsetPx)

      const rightW = rightRef.current ? rightRef.current.clientWidth : 0
      const trackW = trackRef.current ? trackRef.current.scrollWidth : 0

      // tallest card currently rendered
      let tallestCard = 0
      if (trackRef.current) {
        const cards = Array.from(trackRef.current.querySelectorAll(".js-card"))
        tallestCard = cards.reduce((m, el) => Math.max(m, el.getBoundingClientRect().height), 0)
      }

      const stickyFromCards = tallestCard + 24
      const stickyH = Math.min(containerHeightPx, Math.max(desiredSticky, stickyFromCards))
      const horizDist = Math.max(0, trackW - rightW)
      const vertBudget = Math.max(1, containerHeightPx - stickyH)

      setMetrics({ stickyH, rightW, trackW, horizDist, vertBudget })

      if (trackRef.current) trackRef.current.style.transform = "translateX(0px)"
      if (stickyRef.current) stickyRef.current.style.setProperty("--progress", "0")
    }

    measure()
    const ro = new ResizeObserver(() => measure())
    if (stickyRef.current) ro.observe(stickyRef.current)
    if (rightRef.current)  ro.observe(rightRef.current)
    if (trackRef.current)  ro.observe(trackRef.current)
    window.addEventListener("resize", measure)
    window.addEventListener("orientationchange", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
      window.removeEventListener("orientationchange", measure)
    }
  }, [headerOffsetPx, pinnedVh, containerHeightPx])

  // Keep stage fixed during pan; map vertical 0..vertBudget → horizontal 0..horizDist
  useEffect(() => {
    let raf = 0
    let current = 0

    const loop = () => {
      const wrap = wrapperRef.current, track = trackRef.current, sticky = stickyRef.current
      if (!wrap || !track || !sticky) { raf = requestAnimationFrame(loop); return }

      const sectionTopAbs = wrap.getBoundingClientRect().top + window.scrollY
      const stickyStart   = sectionTopAbs - headerOffsetPx
      const stickyEnd     = stickyStart + metrics.vertBudget

      const y = window.scrollY
      const pinned = y >= stickyStart && y <= stickyEnd

      // lock in place while panning horizontally
      if (pinned) {
        if (sticky.style.position !== "fixed") {
          sticky.style.position = "fixed"
          sticky.style.top = `${headerOffsetPx}px`
          sticky.style.left = "0"
          sticky.style.right = "0"
          // IMPORTANT: do NOT force 100vw to avoid horizontal scrollbar
          sticky.style.width = "" // allow width to be computed from left/right
        }
      } else if (sticky.style.position !== "sticky") {
        sticky.style.position = "sticky"
        sticky.style.top = `${headerOffsetPx}px`
        sticky.style.left = ""
        sticky.style.right = ""
        sticky.style.width = ""
      }

      const p = clamp((y - stickyStart) / metrics.vertBudget, 0, 1)
      const target = p * metrics.horizDist
      current = lerp(current, target, smoothing)

      track.style.transform = `translateX(-${current}px) translateZ(0)`
      sticky.style.setProperty("--progress", String(p))

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [metrics.vertBudget, metrics.horizDist, smoothing, headerOffsetPx])

  function getActiveCount() {
    const pStr = stickyRef.current?.style.getPropertyValue("--progress") || "0"
    const p = clamp(parseFloat(pStr) || 0, 0, 1)
    const eased = clamp((p - highlightStart) / Math.max(0.001, highlightRange), 0, 1)
    return clamp(Math.floor(eased * wordList.length), 0, wordList.length)
  }

  return (
    <section
      ref={wrapperRef}
      // NOTE: use w-full and clip any accidental overflow to prevent page break
      className="relative w-full isolate overflow-x-clip"
      style={{
        backgroundColor: pageBg || colors.pageBg,
        height: containerHeightPx,
        contain: "paint",
        overscrollBehavior: "contain",
      }}
    >
      {/* Sticky (fixed during pan) stage */}
      <div
        ref={stickyRef}
        className="sticky left-0 right-0 w-full"
        style={{ top: headerOffsetPx, height: metrics.stickyH }}
      >
        {/* Headline overlay */}
        <div className="pointer-events-none absolute left-4 md:left-10 lg:left-16 top-2 md:top-4 z-10 max-w-[min(60vw,720px)]">
          <h2
            className="text-balance leading-[0.95] font-extrabold"
            style={{ color: colors.headline, fontSize: "clamp(28px,7.2vw,92px)" }}
            aria-label={words}
          >
            {wordList.map((w, i) => {
              const active = i < getActiveCount()
              return (
                <span
                  key={i}
                  className="transition-all duration-200"
                  style={{
                    opacity: active ? 1 : 0.3,
                    color: active ? colors.headline : colors.faded,
                    marginRight: "0.25ch",
                  }}
                >
                  {w.toUpperCase()}
                </span>
              )
            })}
          </h2>
        </div>

        {/* Horizontal rail */}
        <div ref={rightRef} className="relative h-full overflow-hidden px-0">
          <div
            ref={trackRef}
            className="flex h-full items-center gap-7 md:gap-10 will-change-transform"
            style={{ width: "max-content", paddingLeft: 0 }}
          >
            {products.map((p, idx) => (
              <ProductPanel key={idx} data={p} colors={colors} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductPanel({data, colors}) {
  return (
    <div
      className={[
        "js-card",
        "relative h-[48vh] min-h-[300px] w-[60vw] sm:w-[50vw] md:w-[40vw] max-w-[560px]",
        "rounded-[24px] shadow-xl overflow-visible md:overflow-hidden",
        "shrink-0",
        data.tilt || "",
      ].join(" ")}
      style={{ backgroundColor: data.bgColor || "#D08352" }}
    >
      {data?.can?.src && (
        <img
          src={data.can.src}
          alt={data.can.alt || ""}
          className="pointer-events-none absolute -right-4 bottom-[-6%] top-[-6%] m-auto h-[110%] w-auto object-contain drop-shadow-xl"
          draggable={false}
        />
      )}
      {Array.isArray(data.garnish) && data.garnish.map((g, i) => (
        <img
          key={i}
          src={g.src}
          alt={g.alt || ""}
          className={`pointer-events-none absolute h-16 w-16 md:h-20 md:w-20 object-contain ${g.className || ""}`}
          draggable={false}
        />
      ))}

      {data.title && (
        <div className="absolute bottom-4 left-4 pointer-events-none select-none">
          <span
            className="block text-[clamp(18px,4.4vw,40px)] font-extrabold tracking-tight"
            style={{ color: colors.panelText || "#F7E7DB" }}
          >
            {data.title}
          </span>
        </div>
      )}
    </div>
  )
}
