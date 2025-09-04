"use client"
import React from "react"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const loadingRef = useRef(null)
  const progressBarRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Animate logo entrance
    tl.fromTo(logoRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15
        if (newProgress >= 100) {
          clearInterval(progressInterval)

          // Animate progress bar completion
          gsap.to(progressBarRef.current, {
            width: "100%",
            duration: 0.5,
            ease: "power2.out",
            onComplete: () => {
              // Fade out loading screen
              gsap.to(loadingRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",
                onComplete: onComplete,
              })
            },
          })

          return 100
        }

        // Update progress bar width
        gsap.to(progressBarRef.current, {
          width: `${newProgress}%`,
          duration: 0.3,
          ease: "power2.out",
        })

        return newProgress
      })
    }, 100)

    return () => clearInterval(progressInterval)
  }, [onComplete])

  return (
    <div
      ref={loadingRef}
      className="fixed inset-0 bg-gradient-to-br bg-[#523122] flex flex-col items-center justify-center z-50"
    >
      <div ref={logoRef} className="mb-16">
        <h1 className="spylt-logo text-6xl md:text-8xl text-amber-100">Wouff</h1>
      </div>

      <div className="w-80 max-w-sm mt-52" >
        <div className="mb-4 text-center">
          <span className="loading-text text-3xl text-amber-100 font-CustomFont ">{Math.round(progress)}%</span>
        </div>

        <div className="w-full bg-amber-800 rounded-full h-2 overflow-hidden shadow-inner">
          <div
            ref={progressBarRef}
            className="h-full bg-amber-100 transition-all duration-300 ease-out shadow-sm"
            style={{ width: "0%" }}
          />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
