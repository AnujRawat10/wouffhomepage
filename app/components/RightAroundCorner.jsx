"use client"

import {useEffect, useMemo, useRef, useState} from "react"
import {Link} from "react-router" // Remix/Hydrogen

export default function RightAroundCorner({
  bg = "#4B2A1F",               // solid brown background
  ribbon = "#DA9C4D",           // caramel ribbon
  textLight = "#F2E3D7",        // cream text
  eyebrow = "Buy our PRODUCTS at your local store or get them delivered (to your door).",
  ctaLabel = "FIND IN STORES",
  ctaHref = "/stores",
}) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  // Split eyebrow into 2 lines nicely (first try “ or ”; otherwise balance words)
  const eyebrowLines = useMemo(() => {
    const t = (eyebrow || "").trim()
    if (!t) return []
    const lower = t.toLowerCase()
    const orIdx = lower.indexOf(" or ")
    if (orIdx !== -1) {
      return [t.slice(0, orIdx).trim(), t.slice(orIdx + 4).trim()]
    }
    const words = t.split(/\s+/)
    const mid = Math.ceil(words.length / 2)
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")]
  }, [eyebrow])

  // Respect reduced motion + IO reveal
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      setShow(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShow(true),
      {root: null, threshold: 0.25}
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    // FULL-BLEED WRAP (no side gaps)
    <section
      ref={ref}
      className="relative w-screen overflow-hidden left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
      style={{backgroundColor: bg}}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16 py-16 md:py-24 lg:py-28">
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

          {/* Ribbon */}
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
                className="block font-extrabold uppercase tracking-tight"
                style={{
                  color: "#4A2A1E",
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

        {/* Eyebrow: line-by-line reveal with comfy spacing */}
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
              // Stagger each line slightly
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
          <Link
            to={ctaHref}
            className="inline-flex items-center justify-center rounded-full px-7 md:px-8 py-3 md:py-3.5 text-[13px] md:text-sm font-semibold tracking-wide shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            style={{backgroundColor: "#0F0A08", color: textLight}}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
