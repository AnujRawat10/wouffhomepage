"use client";

import {useEffect, useLayoutEffect, useRef} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function once(el, event, fn, opts) {
  const onceFn = (e) => {
    el.removeEventListener(event, onceFn, opts);
    fn(e);
  };
  el.addEventListener(event, onceFn, opts);
  return onceFn;
}

export default function VideoScrollScrubber({
  src = "/video/design.mp4",   // make sure this exists under /public/video/
  heightVh = 300,
  useBlobFallback = true,
  poster = "",
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const ctxRef = useRef(null);
  const blobUrlRef = useRef(null);

  // iOS activation (programmatic currentTime works after a user gesture)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const activate = () => {
      try { v.play().then(() => v.pause()).catch(() => {}); } catch {}
    };
    once(document.documentElement, "touchstart", activate, {passive: true});
    once(document.documentElement, "pointerdown", activate, {passive: true});
  }, []);

  // Force-draw first frame when metadata/data arrives
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const draw = () => {
      try {
        // nudge the decoder to paint a frame immediately
        v.currentTime = Math.min(0.001, (v.duration || 1) - 0.001);
      } catch {}
    };
    v.addEventListener("loadeddata", draw, {once: true});
    v.addEventListener("loadedmetadata", draw, {once: true});
    return () => {
      v.removeEventListener("loadeddata", draw);
      v.removeEventListener("loadedmetadata", draw);
    };
  }, [src]);

  // GSAP wiring
  useLayoutEffect(() => {
    const v = videoRef.current;
    const container = containerRef.current;
    if (!v || !container) return;

    ctxRef.current?.revert?.();
    const ctx = gsap.context(() => {
      let tl;

      const build = () => {
        // kill previous scrubber if hot-reloading
        ScrollTrigger.getAll().forEach((st) => st?.vars?.id === "videoScrubST" && st.kill());
        tl?.kill();

        tl = gsap.timeline({
          defaults: {duration: 1},
          scrollTrigger: {
            id: "videoScrubST",
            trigger: container,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            // markers: true,
          },
        });

        const dur = Math.max(0.001, v.duration || 1);
        tl.fromTo(v, {currentTime: 0}, {currentTime: dur, ease: "none"});
      };

      if (v.readyState >= 1) build();
      else once(v, "loadedmetadata", build);

      // Optional blob fallback (helps Safari keep segments)
      if (useBlobFallback && window.fetch) {
        const t = setTimeout(async () => {
          try {
            const res = await fetch(src);
            if (!res.ok) return; // path wrong => don't swap
            const blob = await res.blob();
            const blobURL = URL.createObjectURL(blob);
            blobUrlRef.current = blobURL;
            const tNow = v.currentTime || 0;
            once(document.documentElement, "touchstart", () => { try { v.play(); v.pause(); } catch {} }, {passive: true});
            v.setAttribute("src", blobURL);
            v.currentTime = tNow + 0.01;
          } catch {}
        }, 600);
        return () => clearTimeout(t);
      }
    });
    ctxRef.current = ctx;

    return () => {
      ctx.revert();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [src, heightVh, useBlobFallback]);

  return (
    <section className="relative w-full">
      {/* Background video ABOVE the page background */}
      <video
        ref={videoRef}
        src={src}
        playsInline
        muted
        preload="auto"
        className="fixed inset-0 w-[100vw] h-[100vh] object-cover z-0"  // <-- z-0 (NOT negative)
        poster={poster || undefined}
        controls={false}
        disablePictureInPicture
        controlsList="noplaybackrate nodownload noremoteplayback nofullscreen"
      />

      {/* Scroll container sits ABOVE the video */}
      <div
        id="container"
        ref={containerRef}
        style={{height: `${heightVh}vh`}}
        className="relative z-10"   // <-- keep content over the video
      >
        <div className="h-[15vh]" />
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight">
            Scroll to scrub
          </h1>
          <p className="mt-3 max-w-xl text-white/80">
            Scroll down/up to move the video forward/backward.
          </p>
        </div>
        <div className="h-[65vh]" />
      </div>
    </section>
  );
}
