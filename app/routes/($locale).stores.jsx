// app/routes/($locale).stores.jsx
import Header from "~/components/Header";
import { Link } from "react-router"; // change to "@remix-run/react" if you’re on Remix
import {
  Store,
  ShoppingCart,
  ShoppingBag,
  Truck,
  Package,
  Building2,
  Boxes,
  CircleDollarSign,
} from "lucide-react";

export const meta = () => [{ title: "Find in Stores" }];

const ACCENT = "#696969";

/* -------------------- Retail pill -------------------- */
function RetailPill({ name, logo, href = "#", newTab = true, Icon = Store }) {
  const className =
    "block rounded-[56px] bg-white/5 ring-1 ring-white/10 " +
    "shadow-[0_18px_80px_rgba(0,0,0,.45)] transition-all " +
    "hover:bg-white/10 hover:ring-[var(--accent)] focus:outline-none " +
    "focus-visible:ring-2 focus-visible:ring-[var(--accent)] " +
    "min-h-[112px] sm:min-h-[128px]";

  const inner = (
    <div className="flex h-full w-full items-center justify-center gap-4 px-10 py-8">
      {logo ? (
        <img
          src={logo}
          alt={name}
          className="h-10 sm:h-12 md:h-14 w-auto object-contain"
          loading="lazy"
        />
      ) : (
        <>
          <Icon className="h-8 w-8 md:h-10 md:w-10 opacity-90" />
          <span className="text-lg md:text-xl font-semibold opacity-90">{name}</span>
        </>
      )}
    </div>
  );

  return href.startsWith("/") ? (
    <Link to={href} className={className} style={{ "--accent": ACCENT }}>
      {inner}
    </Link>
  ) : (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={className}
      style={{ "--accent": ACCENT }}
      aria-label={name}
    >
      {inner}
    </a>
  );
}

/* -------------------- Store Locator (dark, NO top bar) -------------------- */
function StoreLocator({
  // Live Delhi, India map
  src = "https://www.google.com/maps?q=Delhi%2C%20India&output=embed",
  title = "Find a Store Near You",
}) {
  return (
    <section className="relative bg-black text-white py-10 md:py-14">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        {/* No accent bar above the title */}
        <h3 className="text-center text-[34px] md:text-[44px] font-extrabold tracking-tight mb-6">
          {title}
        </h3>

        <div className="rounded-[24px] overflow-hidden ring-1 ring-white/10 shadow-[0_25px_100px_rgba(0,0,0,.55)]">
          <iframe
            title="Store locator – Delhi"
            src={src}
            className="w-full h-[72vh] min-h-[520px] bg-black"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default function StoresPage() {
  // Logos are optional. If a logo file isn't present, a Lucide icon + name is shown.
  const inRealLife = [
    { name: "Albertsons", logo: "/logos/albertsons.svg", href: "https://www.albertsons.com", Icon: Building2 },
    { name: "Kroger",     logo: "/logos/kroger.svg",     href: "https://www.kroger.com",     Icon: ShoppingCart },
    { name: "H-E-B",      logo: "/logos/heb.svg",        href: "https://www.heb.com",        Icon: Store },
    { name: "QuikTrip",   logo: "/logos/quiktrip.svg",   href: "https://www.quiktrip.com",   Icon: Truck },
    { name: "Circle K",   logo: "/logos/circlek.svg",    href: "https://www.circlek.com",    Icon: CircleDollarSign },
    { name: "ExtraMile",  logo: "/logos/extramile.svg",  href: "https://www.extramile.com",  Icon: Package },
  ];

  const deliveredBy = [
    { name: "TikTok Shop", logo: "/logos/tiktokshop.svg", href: "https://www.tiktok.com/shop", Icon: ShoppingBag },
    { name: "Amazon",      logo: "/logos/amazon.svg",     href: "https://www.amazon.com",      Icon: Boxes },
    { name: "Walmart",     logo: "/logos/walmart.svg",    href: "https://www.walmart.com",     Icon: Store },
  ];

  return (
    <main className="bg-black text-white min-h-[100svh]">
      <Header />

      {/* Small accent line (keep or remove; not the locator bar) */}
      {/* <div className="flex justify-center pt-8 md:pt-10">
        <span className="inline-block h-[3px] w-14 rounded-full" style={{ backgroundColor: ACCENT }} />
      </div> */}

      {/* Pills */}
      <section className="mx-auto w-full max-w-[1400px] px-4 md:px-8 py-10 md:py-14">
        <h1 className="text-center text-[42px] md:text-[56px] font-extrabold tracking-tight">
          SPYLT IN <span style={{ color: ACCENT }}>REAL LIFE</span>
        </h1>
        <p className="mt-3 text-center text-white/70">
          Find us at these retail partners. Availability varies by location.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {inRealLife.map((s) => (
            <RetailPill key={s.name} {...s} />
          ))}
        </div>

        {/* Divider */}
        {/* <div className="my-16 md:my-24 flex justify-center">
          <span className="inline-block h-[3px] w-20 rounded-full" style={{ backgroundColor: ACCENT }} />
        </div> */}

        <h2 className="text-center text-[36px] md:text-[48px] font-extrabold tracking-tight">
          SPYLT <span style={{ color: ACCENT }}>DELIVERED BY</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {deliveredBy.map((s) => (
            <RetailPill key={s.name} {...s} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-12 text-center text-sm text-white/60">
          Are we missing your favorite store?{" "}
          <a
            href="mailto:hello@yourbrand.com"
            className="underline decoration-[var(--accent)]"
            style={{ "--accent": ACCENT }}
          >
            Tell us where to go next
          </a>
          .
        </p>
      </section>

      {/* Store Locator (dark, no bar above title) — live Delhi embed */}
      <StoreLocator
        src="https://www.google.com/maps?q=Delhi%2C%20India&output=embed"
        title="Find a Store Near You"
      />
    </main>
  );
}
