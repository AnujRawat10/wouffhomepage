"use client";

import {useEffect, useLayoutEffect, useRef} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {ScrollToPlugin} from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function FlavorsPanelsGSAP({
  products = [
    {
      id: 1,
      title: "WOUSH",
      bgColor: "#ffffff",
      img: "/flavors/c1.jpg",
      desc:
        "Our signature gentle shampoo for everyday shine and easy detangling. Low-foam, skin-kind cleanse in two handy sizes, with scents you’ll love—Oatmeal & Vanilla Extract, Ocean, and Mandarin.",
    },
    {
      id: 2,
      title: "DRY BATH",
      bgColor: "#ffffff",
      img: "/flavors/c2.jpg",
      desc:
        "Waterless refresh between washes. Lifts surface dirt, softens the coat and leaves a clean finish—no rinse needed. Pick your vibe: The Tanglad, The Dark, The Paradise, The Liliac, or The Lush.",
    },
    {
      id: 3,
      title: "KYRO",
      bgColor: "#ffffff",
      img: "/flavors/c3.jpg",
      desc:
        "A refined, everyday freshening spritz—made in dog and cat options. Keeps coats instantly crisp between baths while staying gentle on sensitive noses and fur.",
    },
    {
      id: 4,
      title: "HOLY MOLY",
      bgColor: "#ffffff",
      img: "/flavors/c4.jpg",
      desc:
        "Ultra-nourishing leave-in that boosts softness and natural shine. Lightweight, tangle-taming finish with dog and cat formulas tailored for fuss-free grooming.",
    },
    {
      id: 5,
      title: "ODOUR NEUTRALISER",
      bgColor: "#ffffff",
      img: "/flavors/c5.jpg",
      desc:
        "Targets odours at the source for instant, lasting freshness. A quick spritz and you’re guest-ready. Available in Fantasy Breeze, Illusion, and Illuminati.",
    },
  ],
  headerOffsetPx = 0,
}) {
  const rootRef = useRef(null);
  const panelsSectionRef = useRef(null);
  const panelsContainerRef = useRef(null);
  const tweenRef = useRef(null);
  const panelElsRef = useRef([]);

  useLayoutEffect(() => {
    if (!panelsContainerRef.current) return;

    const ctx = gsap.context(() => {
      const panels = panelElsRef.current.filter(Boolean);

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

      const imgs = panelsContainerRef.current.querySelectorAll("img");
      imgs.forEach((img) =>
        img.addEventListener("load", () => ScrollTrigger.refresh(), {once: true})
      );
      if (document?.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener("resize", () => ScrollTrigger.refresh());
    }, rootRef);

    return () => ctx.revert();
  }, [products.length, headerOffsetPx]);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    if (panelsContainerRef.current?.contains(target) && tweenRef.current) {
      const st = tweenRef.current.scrollTrigger;
      const totalScroll = st.end - st.start;
      const totalMovement = panelsContainerRef.current.scrollWidth - window.innerWidth;
      const x = target.offsetLeft;
      const y = Math.round(st.start + (x / totalMovement) * totalScroll);

      gsap.to(window, { duration: 1, scrollTo: { y, autoKill: false }});
    } else {
      const y = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - headerOffsetPx);
      gsap.to(window, { duration: 1, scrollTo: { y, autoKill: false }});
    }
  };

  return (
    <div id="page" className="site" ref={rootRef}>
      <div id="feather" className="feather" />

      <main id="content" className="site-content" role="main">
        <section id="panels" ref={panelsSectionRef}>
          <div
            id="panels-container"
            ref={panelsContainerRef}
            style={{
              display: "flex",
              width: `${products.length * 100}%`,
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

                  {/* Right: title + paragraph (Prev/Next removed) */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
                    <h2 className="panel__number" style={{ fontSize: 64, lineHeight: 1, margin: 0 }}>
                      {i + 1}
                    </h2>
                    <h3 style={{ margin: 0 }}>{p.title}</h3>
                    {p.desc && (
                      <p style={{ margin: 0, maxWidth: 560, lineHeight: 1.6, color: "#111" }}>
                        {p.desc}
                      </p>
                    )}

                    {/* If you ever need the old navigation, just uncomment below */}
                    {/*
                    <div className="panels-navigation" style={{ display: "flex", gap: 16, marginTop: 12 }}>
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
                    */}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
