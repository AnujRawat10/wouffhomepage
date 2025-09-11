import React, {useEffect, useRef} from "react";
import { gsap } from "gsap";

/** Minimal SplitText-like helper (chars only) */
function splitIntoChars(el) {
  if (!el) return [];
  // keep original for cleanup (optional)
  if (!el.dataset.originalText) el.dataset.originalText = el.textContent || "";
  const text = el.dataset.originalText;
  const frag = document.createDocumentFragment();
  const spans = [];
  for (const ch of text) {
    const span = document.createElement("span");
    span.textContent = ch;
    span.style.display = "inline-block";
    span.className = "char";
    frag.appendChild(span);
    spans.push(span);
  }
  el.innerHTML = "";
  el.appendChild(frag);
  return spans;
}

const Hero = () => {
  const titleRef = useRef(null);
  const bannerTextRef = useRef(null);

  useEffect(() => {
    const titleChars = splitIntoChars(titleRef.current);
    const bannerChars = splitIntoChars(bannerTextRef.current);

    gsap.set([...titleChars, ...bannerChars], { perspective: 500, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ defaults: { duration: 0.5, ease: "back.out(1.6)" } });
    tl.from(titleChars, {
      scale: 3,
      autoAlpha: 0,
      stagger: 0.02,
    })
      .from(
        bannerChars,
        {
          yPercent: 80,
          rotation: -8,
          autoAlpha: 0,
          stagger: 0.02,
        },
        "-=0.15",
      );

    return () => {
      // optional cleanup (restore original text)
      if (titleRef.current?.dataset.originalText) {
        titleRef.current.textContent = titleRef.current.dataset.originalText;
      }
      if (bannerTextRef.current?.dataset.originalText) {
        bannerTextRef.current.textContent = bannerTextRef.current.dataset.originalText;
      }
    };
  }, []);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://cdn.shopify.com/videos/c/o/v/7bd82c92f0154c04b717834053c3a3a2.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Contrast overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* ===== BIG HEADLINE OVERLAY (non-interactive) ===== */}
      <div
        aria-hidden
        className="
          pointer-events-none
          absolute inset-x-0
          top-[10vh] sm:top-[12vh] lg:top-[14vh]
          z-20
          flex flex-col items-center
          px-4
          select-none
        "
      >
        {/* Title — now white */}
        <h1
          ref={titleRef}
          className="
            text-center font-extrabold tracking-tight
            leading-[0.9]
            text-[clamp(40px,10vw,160px)]
            text-white
            drop-shadow-[0_2px_0_rgba(0,0,0,.45)]
          "
          style={{ letterSpacing: "-0.02em" }}
        >
          Freakin' Fluffy
        </h1>

        {/* Subtitle banner: dark grey bg, white text, square corners, tighter gap */}
        <div
          className="
            mt-1 rotate-[-4deg]
            inline-flex items-center
            bg-neutral-900
            px-5 py-3 sm:px-10 sm:py-5
            shadow-[0_16px_50px_rgba(0,0,0,.28)]
          "
        >
          <span
            ref={bannerTextRef}
            className="
              text-[clamp(28px,7vw,96px)]
              font-extrabold leading-none
              tracking-[.01em]
              text-white
              whitespace-nowrap
            "
          >
            NATURAL <span className="mx-3">+</span> CLEAN
          </span>
        </div>
      </div>

      {/* Content (kept intact, with tighter spacing to title) */}
      <div className="relative z-10 text-center px-8 max-w-4xl mt-[38vh] sm:mt-[40vh]">
        <p className="text-lg md:text-xl text-white mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
          Is your pup's coat looking a bit "ruff"? THE WOUFF is here to transform bath time into a joyful spa day.
          Our line of premium grooming products will leave your best friend's fur clean, soft, and smelling absolutely amazing.
        </p>

        <button
          className="
            menu-text bg-[#696969] text-white px-12 py-4 rounded-full
            hover:bg-[#696969]/90 transition-all duration-300 text-lg tracking-wider
            transform hover:scale-105 font-black shadow-xl
          "
        >
          Explore
        </button>
      </div>
    </section>
  );
};

export default Hero;
