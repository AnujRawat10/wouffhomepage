"use client";

import {useEffect, useLayoutEffect, useRef} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {ScrollToPlugin} from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function FlavorsPanelsGSAP({
  // your existing data can be passed in; defaults below
  products = [
    { id: 1, title: "WOUSH", bgColor: "#000000", img: "/flavors/c1.jpg" },
    { id: 2, title: "DRY BATH", bgColor: "#000000", img: "/flavors/c2.jpg" },
    { id: 3, title: "KYRO", bgColor: "#000000", img: "/flavors/c3.jpg" },
    { id: 4, title: "HOLY MOLY", bgColor: "#000000", img: "/flavors/c4.jpg" },
    { id: 5, title: "ODOUR NEUTRALISER", bgColor: "#000000", img: "/flavors/c5.jpg" },
  ],
  headerOffsetPx = 0, // if you have a fixed header, set its height here
}) {
  const rootRef = useRef(null);
  const panelsSectionRef = useRef(null);
  const panelsContainerRef = useRef(null);
  const tweenRef = useRef(null);
  const panelElsRef = useRef([]); // array of panel <article> refs

  // GSAP horizontal scroller + pin + snap
  useLayoutEffect(() => {
    if (!panelsContainerRef.current) return;

    const ctx = gsap.context(() => {
      const panels = panelElsRef.current.filter(Boolean);
      // horizontal tween
      tweenRef.current = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: panelsContainerRef.current,
          pin: true,
          start: `top+=${headerOffsetPx} top`,
          scrub: 1,
          snap: {
            snapTo: 1 / (panels.length - 1),
            inertia: false,
            duration: {min: 0.1, max: 0.1},
          },
          end: () => "+=" + (panelsContainerRef.current.scrollWidth - window.innerWidth),
        },
      });

      // refresh on image/font loads
      const imgs = panelsContainerRef.current.querySelectorAll("img");
      imgs.forEach((img) => img.addEventListener("load", () => ScrollTrigger.refresh(), {once: true}));
      if (document?.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener("resize", () => ScrollTrigger.refresh());
    }, rootRef);

    return () => ctx.revert();
  }, [products.length, headerOffsetPx]);

  // Anchor click (top nav + in-panel Prev/Next)
  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    // if target lives inside the horizontal container, convert its x offset into a vertical scroll y
    if (panelsContainerRef.current?.contains(target) && tweenRef.current) {
      const st = tweenRef.current.scrollTrigger;
      const totalScroll = st.end - st.start;
      const totalMovement = panelsContainerRef.current.scrollWidth - window.innerWidth;
      const x = target.offsetLeft; // x inside the container
      const y = Math.round(st.start + (x / totalMovement) * totalScroll);

      gsap.to(window, {
        duration: 1,
        scrollTo: { y, autoKill: false },
      });
    } else {
      // normal vertical section (e.g., #intro or #panel-6)
      const y = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - headerOffsetPx);
      gsap.to(window, { duration: 1, scrollTo: { y, autoKill: false }});
    }
  };

  return (
    <div id="page" className="site" ref={rootRef}>
      {/* decorative feather (optional) */}
      <div id="feather" className="feather" />

      {/* Fixed anchor nav */}
      {/* <nav
        className="fixed-nav"
        role="navigation"
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          gap: 12,
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(8px)",
          borderRadius: 999,
          padding: "10px 14px",
          boxShadow: "0 10px 30px rgba(0,0,0,.08)",
        }}
      >
        <a href="#intro" className="anchor" onClick={(e)=>handleAnchorClick(e, "#intro")}>Home</a>
        <a href="#panel-1" className="anchor" onClick={(e)=>handleAnchorClick(e, "#panel-1")}>Panel 1</a>
        <a href="#panel-3" className="anchor" onClick={(e)=>handleAnchorClick(e, "#panel-3")}>Panel 3</a>
        <a href="#panel-5" className="anchor" onClick={(e)=>handleAnchorClick(e, "#panel-5")}>Panel 5</a>
        <a href="#panel-6" className="anchor" onClick={(e)=>handleAnchorClick(e, "#panel-6")}>Panel 6</a>
      </nav> */}

      <main id="content" className="site-content" role="main">
        {/* Intro (normal vertical section) */}
        {/* <section
          id="intro"
          className="description panel"
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            background: "#f6e8dc",
          }}
        > */}
          {/* <div style={{ textAlign: "center" }}>
            <h1 style={{ marginBottom: 8 }}>Anchor navigation + ScrollTrigger</h1>
            <div className="scroll-down">
              Scroll down
              <div className="arrow" />
            </div>
          </div> */}
        {/* </section> */}

        {/* Horizontal Panels (pinned) */}
        <section id="panels" ref={panelsSectionRef}>
          <div
            id="panels-container"
            ref={panelsContainerRef}
            style={{
              display: "flex",
              width: `${products.length * 100}%`, // 5 panels => 500%
              height: "100vh",
            }}
          >
            {products.map((p, i) => (
              <article
                key={p.id || i}
                id={`panel-${i + 1}`}
                ref={(el) => (panelElsRef.current[i] = el)}
                className="panel full-screen"
                style={{
                  flex: "0 0 100vw",
                  height: "100vh",
                  background: p.bgColor || "#ddd",
                  position: "relative",
                }}
              >
                <div
                  className="container"
                  style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    height: "100%",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 24,
                    alignItems: "center",
                    padding: "40px 24px",
                  }}
                >
                  {/* Left: image */}
                  <div>
                    {p.img ? (
                      <img
                        src={p.img}
                        alt={p.title || `Panel ${i + 1}`}
                        style={{ width: "100%", height: "auto", objectFit: "contain" }}
                        onError={(e) => (e.currentTarget.style.display = "none")}
                      />
                    ) : null}
                  </div>

                  {/* Right: content + Prev/Next */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
                    <h2 className="panel__number" style={{ fontSize: 64, lineHeight: 1, margin: 0 }}>
                      {i + 1}
                    </h2>
                    <h3 style={{ margin: 0 }}>{p.title}</h3>

                    <div className="panels-navigation" style={{ display: "flex", gap: 16 }}>
                      {i > 0 && (
                        <div className="nav-panel" data-sign="minus">
                          <a
                            href={`#panel-${i}`}
                            className="anchor"
                            onClick={(e) => handleAnchorClick(e, `#panel-${i}`)}
                          >
                            Prev
                          </a>
                        </div>
                      )}
                      {i < products.length - 1 && (
                        <div className="nav-panel" data-sign="plus">
                          <a
                            href={`#panel-${i + 2}`}
                            className="anchor"
                            onClick={(e) => handleAnchorClick(e, `#panel-${i + 2}`)}
                          >
                            Next
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Final vertical section */}
        {/* <section
          id="panel-6"
          className="panel"
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            background: "#fff",
          }}
        >
          <h2 className="panel__number" style={{ fontSize: 64, margin: 0 }}>
            6
          </h2>
        </section> */}
      </main>
    </div>
  );
}
