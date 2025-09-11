"use client";

import {useEffect, useState, useRef} from "react";
import {useNavigation, useLocation} from "react-router";
import {gsap} from "gsap";

export default function LoadingOverlay({
  // pass your own logo if you like; default is your Shopify CDN asset
  logoSrc = "/logowhite.webp",
  minDisplayMs = 5000,          // minimum time to keep the overlay on first load
  fadeMs = 600,                  // fade-out duration
  bg = "#0b0b0b",                // overlay background
  logoAlt = "WOUFF",
}) {
  const navigation = useNavigation();
  const location = useLocation();

  const [show, setShow] = useState(true);     // visible state
  const [fading, setFading] = useState(false);

  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const pulseTl = useRef(null);

  // Pulse animation (respects prefers-reduced-motion)
  useEffect(() => {
    if (!logoRef.current) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reduce) return; // skip animations for reduced motion users

    pulseTl.current = gsap.timeline({ repeat: -1, yoyo: true })
      .to(logoRef.current, { opacity: 0.65, scale: 0.96, duration: 0.45, ease: "power2.inOut" })
      .to(logoRef.current, { opacity: 1,    scale: 1.00, duration: 0.45, ease: "power2.inOut" });

    return () => { pulseTl.current?.kill(); };
  }, []);

  // Prevent scroll while overlay visible (non-invasive)
  useEffect(() => {
    if (show && !fading) {
      const prev = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      return () => { document.documentElement.style.overflow = prev; };
    }
  }, [show, fading]);

  // Initial page load: keep for at least `minDisplayMs`
  useEffect(() => {
    const t = setTimeout(() => beginFade(), minDisplayMs);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Route transitions: show while navigation is "loading", then fade out
  useEffect(() => {
    if (navigation.state === "loading") {
      setShow(true);
      setFading(false);
      return;
    }
    // idle completed (not a form submit)
    if (navigation.state === "idle" && navigation.formData === undefined) {
      const t = setTimeout(beginFade, 200);
      return () => clearTimeout(t);
    }
  }, [navigation.state, navigation.formData, location.pathname]);

  function beginFade() {
    if (!containerRef.current) {
      setShow(false);
      return;
    }
    setFading(true);
    gsap.to(containerRef.current, { opacity: 0, duration: fadeMs / 1000, ease: "power2.out",
      onComplete: () => setShow(false),
    });
  }

  // Nothing to render
  if (!show) return null;

  return (
    <div
      ref={containerRef}
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: bg,
        opacity: 1,
        transition: `opacity ${fadeMs}ms ease`,
        pointerEvents: "auto"
      }}
    >
      <img
        ref={logoRef}
        src={logoSrc}
        alt={logoAlt}
        // use inline sizes to avoid relying on Tailwind custom classes
        style={{ width: "120px", height: "120px", objectFit: "contain", filter: "drop-shadow(0 4px 20px rgba(0,0,0,.35))" }}
        onError={(e) => { e.currentTarget.style.opacity = "0.85"; }}
      />
    </div>
  );
}
