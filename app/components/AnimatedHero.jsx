"use client";

import React, {useRef, useLayoutEffect} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function AnimatedHeroHeadingIsolated({
  leftTopSrc = "/flavors/",
  leftBottomSrc = "/flavors/",
  rightTopSrc = "/flavors/",
  rightBottomSrc = "/flavors/",
  cornerLeftSrc = "/flavors/",
  cornerRightSrc = "/flavors/",

  heading = "RIGHT AROUND THE CORNER",
  headingColor = "#000000",       // <- black text
  headingSize = "clamp(36px, 8vw, 128px)",
  headingWeight = 900,
  headingTracking = "-0.02em",
  headingShadow = "0 6px 24px rgba(0,0,0,0.15)",

  copy = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Quisque hendrerit pretium nunc, elementum gravida mi tempus id. 
          Donec eu quam in lorem elementum aliquet quis ac nulla.`,
  copyColor = "#000000",           // <- black text
  copyMaxWidth = 760,

  SQUARES_UP_DURATION = 1.2,
  SQUARES_ANIM_DURATION = 2,
  SCROLL_1_END = 1500,
  TITLE_PIN_SCROLL = 1400,
  COPY_FADE_START_RATIO = 0.005,
  showMarkers = false,
}) {
  const wrapperRef = useRef(null);
  const containerRef = useRef(null);

  const cornerLeftRef = useRef(null);
  const columnLeftRef = useRef(null);
  const columnRightRef = useRef(null);
  const cornerRightRef = useRef(null);

  const titleWrapRef = useRef(null);
  const titleRef = useRef(null);
  const copyRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const triggerEl = containerRef.current;
      if (!triggerEl) return;

      const imgs = triggerEl.querySelectorAll("img");
      const refresh = () => ScrollTrigger.refresh();
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", refresh, {once: true});
          img.addEventListener("error", refresh, {once: true});
        }
      });

      const tlSquares = gsap.timeline({
        defaults: {ease: "none"},
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: `+=${SCROLL_1_END}`,
          scrub: 1,
          markers: showMarkers,
          invalidateOnRefresh: true,
        },
      });

      const cl = cornerLeftRef.current;
      const colL = columnLeftRef.current;
      const colR = columnRightRef.current;
      const cr = cornerRightRef.current;

      if (cl)   tlSquares.to(cl,   { yPercent: -120, duration: SQUARES_UP_DURATION }, 0);
      if (colL) tlSquares.to(colL, { yPercent:  -55, duration: SQUARES_UP_DURATION }, 0);
      if (cr)   tlSquares.to(cr,   { yPercent: -120, duration: SQUARES_UP_DURATION }, 0);
      if (colR) tlSquares.to(colR, { yPercent:  -55, duration: SQUARES_UP_DURATION }, 0);

      if (cl)   tlSquares.to(cl,   { left:  "-60%", duration: SQUARES_ANIM_DURATION }, SQUARES_UP_DURATION);
      if (colL) tlSquares.to(colL, { left:  "-30%", duration: SQUARES_ANIM_DURATION }, SQUARES_UP_DURATION);
      if (colR) tlSquares.to(colR, { right: "-30%", duration: SQUARES_ANIM_DURATION }, SQUARES_UP_DURATION);
      if (cr)   tlSquares.to(cr,   { right: "-60%", duration: SQUARES_ANIM_DURATION }, SQUARES_UP_DURATION);

      if (titleWrapRef.current) {
        ScrollTrigger.create({
          id: "hero-title-pin",
          trigger: triggerEl,
          start: "top top",
          end: `+=${TITLE_PIN_SCROLL}`,
          pin: titleWrapRef.current,
          pinSpacing: false,
          markers: showMarkers,
          anticipatePin: 1,
        });
      }

      const copyStart = Math.round(TITLE_PIN_SCROLL * COPY_FADE_START_RATIO);
      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          {opacity: 0, y: 40},
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              id: "hero-copy-reveal",
              trigger: triggerEl,
              start: `+=${copyStart} top`,
              end: "+=240",
              scrub: 1,
              markers: showMarkers,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [
    SQUARES_UP_DURATION,
    SQUARES_ANIM_DURATION,
    SCROLL_1_END,
    TITLE_PIN_SCROLL,
    COPY_FADE_START_RATIO,
    showMarkers,
  ]);

  // Dark grey for the block pieces
  const blockBg = " #696969";

  return (
    <section
      className="animated-hero-wrapper mt-32"
      ref={wrapperRef}
      style={{ background: "#ffffff", color: "#000000" }}  // <- white bg, black text
    >
      <div
        ref={containerRef}
        className="animated-hero-container"
        style={{ ["--videoInitialTop"]: "0%" }}
      >
        {/* Left corner */}
        <div ref={cornerLeftRef} className="animated-hero-corner-left">
          <div className="animated-hero-corner" style={{ background: blockBg }}>
            {cornerLeftSrc && (
              <img
                src={cornerLeftSrc}
                alt=""
                draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            )}
          </div>
        </div>

        {/* Left column */}
        <div ref={columnLeftRef} className="animated-hero-column-left">
          <div
            className="animated-hero-column animated-hero-column__top"
            style={{ background: blockBg }}
          >
            {leftTopSrc && <img src={leftTopSrc} alt="" draggable={false} />}
          </div>
          <div
            className="animated-hero-column animated-hero-column__bottom"
            style={{ background: blockBg }}
          >
            {leftBottomSrc && <img src={leftBottomSrc} alt="" draggable={false} />}
          </div>
        </div>

        {/* Center overlay (pinned) */}
        <figure className="animated-hero-video" style={{ display: "flex", position: "relative" }}>
          <div
            ref={titleWrapRef}
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              pointerEvents: "none",
              zIndex: 3,
            }}
          >
            <div
              style={{
                maxWidth: "min(92vw, 1200px)",
                paddingInline: "4vw",
                textAlign: "center",
              }}
            >
              <h2
                ref={titleRef}
                style={{
                  margin: 0,
                  color: headingColor,     // <- black via default
                  fontSize: headingSize,
                  fontWeight: headingWeight,
                  letterSpacing: headingTracking,
                  lineHeight: 0.95,
                  textShadow: headingShadow,
                  whiteSpace: "normal",
                  wordBreak: "break-word",
                  hyphens: "auto",
                }}
              >
                {heading}
              </h2>

              {/* Paragraph under the heading */}
              <div
                ref={copyRef}
                style={{
                  marginTop: "8vh",
                  marginInline: "auto",
                  maxWidth: `min(${copyMaxWidth}px, 90vw)`,
                  color: copyColor,        // <- black via default
                  fontSize: "clamp(16px, 2.2vw, 20px)",
                  lineHeight: 1.6,
                  opacity: 0,
                  transform: "translateY(40px)",
                }}
              >
                {copy}
              </div>
            </div>
          </div>
        </figure>

        {/* Right column */}
        <div ref={columnRightRef} className="animated-hero-column-right">
          <div
            className="animated-hero-column animated-hero-column__top"
            style={{ background: blockBg }}
          >
            {rightTopSrc && <img src={rightTopSrc} alt="" draggable={false} />}
          </div>
          <div
            className="animated-hero-column animated-hero-column__bottom"
            style={{ background: blockBg }}
          >
            {rightBottomSrc && <img src={rightBottomSrc} alt="" draggable={false} />}
          </div>
        </div>

        {/* Right corner */}
        <div ref={cornerRightRef} className="animated-hero-corner-right">
          <div className="animated-hero-corner" style={{ background: blockBg }}>
            {cornerRightSrc && (
              <img
                src={cornerRightSrc}
                alt=""
                draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
