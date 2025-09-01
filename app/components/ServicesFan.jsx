import { Link } from 'react-router'; // ⬅️ match your index file

function ServiceCard({ title, headerBg, imgSrc, imgAlt = "", className = "" }) {
  return (
    <div
      className={[
        "group relative select-none w-[240px] h-[340px] md:w-[280px] md:h-[400px] lg:w-[320px] lg:h-[460px]",
        "rounded-3xl bg-white shadow-xl shadow-black/20 border border-black/5 overflow-hidden",
        "transition-transform duration-300 ease-out",
        className,
      ].join(" ")}
    >
      <div
        className="absolute inset-x-0 top-0 h-[120px] md:h-[140px] lg:h-[160px] rounded-t-3xl flex items-start"
        style={{ backgroundColor: headerBg }}
      >
        <h3 className="px-5 pt-6 text-[20px] md:text-[24px] lg:text-[30px] font-extrabold tracking-[-0.015em] text-white drop-shadow-sm">
          {title}
        </h3>
      </div>

      <div className="absolute inset-x-0 bottom-0 top-[96px] md:top-[112px] lg:top-[130px]">
        <img
          src={imgSrc || "/placeholder.svg"}
          alt={imgAlt || title}
          className="h-full w-full object-cover rounded-b-3xl"
          loading="lazy"
          draggable={false}
        />
      </div>

      <div className="absolute inset-0 rounded-3xl ring-0 ring-black/0 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:ring-1 group-hover:ring-black/10 transition-all" />
    </div>
  )
}

export default function ServicesFan({
  items = [
    { title: "Performance\nMarketing", headerBg: "#0E2C4F", imgSrc: "/images/svc-performance.jpg" },
    { title: "Branding", headerBg: "#EDE6D9", imgSrc: "/images/svc-branding.jpg" },
    { title: "Web/App\nDevelopment", headerBg: "#5E341E", imgSrc: "/images/svc-webdev.jpg" },
    { title: "Photography", headerBg: "#B79DA1", imgSrc: "/images/svc-photo.jpg" },
    { title: "Social Media", headerBg: "#7489A8", imgSrc: "/images/svc-social.jpg" },
  ],
  exploreHref = "/services",
  bg = "#ffffff",
}) {
  const layout = [
    { left: "0%", rotate: -12, y: 30, z: 10 },
    { left: "18%", rotate: -3, y: 0, z: 20 },
    { left: "36%", rotate: 7, y: 18, z: 30 },
    { left: "56%", rotate: -6, y: -8, z: 20 },
    { left: "76%", rotate: 8, y: 24, z: 10 },
  ]

  return (
    <section className="relative w-full" style={{ background: bg }}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-14 md:py-20">
        <div className="relative hidden md:block h-[520px] lg:h-[580px]">
          {items.slice(0, 5).map((it, i) => {
            const pos = layout[i] || layout[layout.length - 1]
            return (
              <div
                key={i}
                className="absolute"
                style={{ left: pos.left, top: `${pos.y}px`, zIndex: pos.z, transform: `rotate(${pos.rotate}deg)` }}
              >
                <ServiceCard
                  title={it.title}
                  headerBg={it.headerBg}
                  imgSrc={it.imgSrc}
                  imgAlt={it.title}
                  className="hover:rotate-0"
                />
              </div>
            )
          })}

          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <Link
              to={exploreHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-6 py-3 text-white font-semibold shadow-lg hover:bg-[#1996d1] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Explore <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>

        <div className="md:hidden">
          <div className="relative -mx-4 px-4">
            <div
              className={[
                "flex gap-4 overflow-x-auto pb-8",
                "snap-x snap-mandatory scroll-pl-4",
                "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              ].join(" ")}
            >
              {items.map((it, i) => (
                <div key={i} className="snap-center shrink-0">
                  <ServiceCard
                    title={it.title}
                    headerBg={it.headerBg}
                    imgSrc={it.imgSrc}
                    imgAlt={it.title}
                    className="w-[260px] h-[380px] rotate-0"
                  />
                </div>
              ))}
            </div>

            <div className="mt-2 flex justify-center">
              <Link
                to={exploreHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2.5 text-white font-semibold shadow-lg"
              >
                Explore <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
