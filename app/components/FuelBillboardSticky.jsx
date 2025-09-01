"use client"

import { useEffect, useMemo, useRef, useState } from "react"

export default function FuelBillboardSticky({
  bg = "#7B3A2E", // warm cocoa background
  copyTopA = "UNLEASH",
  copyTopB = "THEIR INNER PUPPY",
  tagText = "WOUFF",
  copyBottomA = "GET READY FOR",
  copyBottomB = "A DAY OF ADVENTURE",
  sectionHeightVh = 120, // shorter total height for tighter scroll
  tagTopVh = 34, // vertical position of the static sticker so it doesn't hide text
  headerOffsetPx = 88,
  contentTopVh = 10,
  startThreshold = 0.08,
  endThreshold = 0.96,
}) {
  const lines = useMemo(
    () => [copyTopA, copyTopB, copyBottomA, copyBottomB].filter(Boolean),
    [copyTopA, copyTopB, copyBottomA, copyBottomB],
  )

  const wordsByLine = useMemo(() => lines.map((l) => l.trim().split(/\s+/)), [lines])
  const flatWords = useMemo(() => wordsByLine.flat(), [wordsByLine])
  const totalWords = flatWords.length

  const sectionRef = useRef(null)
  const smoothPRef = useRef(0) // smoothed progress 0..1
  const [activeCount, setActiveCount] = useState(-1) // cumulative reveal count

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current
      if (!el) return
      const total = Math.max(1, el.offsetHeight - window.innerHeight)
      const rect = el.getBoundingClientRect()
      // progress: 0 when section top hits viewport top, 1 when section bottom reaches viewport bottom
      const raw = Math.min(1, Math.max(0, -rect.top / total))

      const prev = smoothPRef.current
      const next = prev + (raw - prev) * 0.1 // smaller factor = smoother/less jitter
      smoothPRef.current = next

      // map progress through a reveal window so it starts later and ends near the bottom
      const t =
        next <= startThreshold
          ? 0
          : next >= endThreshold
            ? 1
            : (next - startThreshold) / Math.max(0.0001, endThreshold - startThreshold)

      const idx = Math.floor(t * totalWords) - 1
      setActiveCount(Math.max(-1, Math.min(totalWords - 1, idx)))
    }

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        update()
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    // initialize
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [totalWords, startThreshold, endThreshold])

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ backgroundColor: bg, height: `${sectionHeightVh}vh` }} // shorter height, single page scrollbar
    >
      {/* Soft accents; keep subtle for legibility */}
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
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-20" style={{ top: `${tagTopVh}vh` }}>
          <span
            aria-hidden="true"
            className="inline-block select-none rounded-md px-[clamp(0.6rem,1.8vw,1rem)] py-[clamp(0.2rem,0.7vw,0.45rem)] text-[clamp(1rem,3.6vw,3rem)] font-extrabold"
            style={{
              backgroundColor: "#E1A65E", // golden accent
              color: "#5b2f25", // deep brown text on sticker
              boxShadow: "0 5px 0 rgba(0,0,0,0.15)",
              transform: "rotate(-6deg) scale(0.92)", // smaller to avoid hiding text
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
          <div className="text-center font-extrabold leading-[0.9] tracking-tight text-[clamp(2.2rem,7vw,8rem)]">
            {wordsByLine.map((words, lineIdx) => {
              const beforeCount = wordsByLine.slice(0, lineIdx).reduce((acc, w) => acc + w.length, 0)
              return (
                <div key={lineIdx} className="mb-[0.075em] last:mb-0">
                  {words.map((w, i) => {
                    const globalIndex = beforeCount + i
                    const state =
                      globalIndex <= activeCount ? "done" : globalIndex === activeCount + 1 ? "active" : "upcoming"

                    const isDone = state === "done"
                    const isActive = state === "active"

                    return (
                      <span
                        key={globalIndex}
                        className="transition-all duration-200 ease-out will-change-[opacity,transform]"
                        style={{
                          color: "#F7E7DB", // off-white foreground
                          opacity: isDone || isActive ? 1 : 0.22, // cumulative reveal
                          textShadow: isActive ? "0 4px 0 rgba(0,0,0,0.2)" : "none",
                          transform: isActive ? "scale(1.03)" : "scale(1)",
                          display: "inline-block",
                        }}
                      >
                        {w}
                        {i < words.length - 1 ? " " : ""}
                      </span>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
