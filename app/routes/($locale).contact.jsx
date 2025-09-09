// app/routes/($locale).contact.jsx
import {Form, useActionData, useNavigation, Link} from "react-router";
import {useState} from "react";
import Header from '~/components/Header';

export const meta = () => [{title: "Contact Us"}];

export async function action({request}) {
  const data = Object.fromEntries(await request.formData());
  return { ok: true, message: `Thanks, ${data.name || "friend"} — we got your message.` };
}

/* ------------------------- FAQ data & helpers ------------------------- */
/** Your color scheme */
const FAQ_COLORS = {
  bg: "#000000",                 // section background
  card: "rgba(255,255,255,0.06)",// tile background
  cardHover: "rgba(255,255,255,0.09)",
  text: "#ffffff",               // base text
  accent: "#27aae1",             // brand accent
  line: "rgba(255,255,255,0.18)" // subtle borders
};

const ORDERS_FAQ = [
  { q: "Where do you deliver?", a: "We ship to most of the continental US. Availability can vary by product or promotion." },
  { q: "Does SPYLT need to ship cold?", a: "Nope—products ship shelf-stable. Chill before drinking and refrigerate after opening." },
  { q: "How long will my order take to ship?", a: "Processing typically takes 1–3 business days. Transit times depend on your location and selected speed." },
  { q: "Can I change or cancel my order?", a: "If it hasn’t shipped, contact us ASAP with your order number and we’ll do our best." },
  { q: "Can I order SPYLT in Canada?", a: "We’re working on it. Follow our socials or join the newsletter for launch updates." },
  { q: "I need SPYLT and I'm not in the US", a: "International options are on our roadmap. Tell us where you are—we use that feedback to prioritize." },
];

const PRODUCT_FAQ = [
  { q: "What allergens are present?", a: "Always check the label on each product page. We clearly list allergens and cross-contact info if applicable." },
  { q: "How much caffeine is in a can?", a: "60mg per 11oz can—about the same as a small coffee." },
  { q: "Is SPYLT gluten-free?", a: "Yes, SPYLT does not contain gluten ingredients. Always review the label for the most current information." },
  { q: "What’s the shelf life?", a: "Unopened cans are shelf-stable. Check the best-by date on the bottom for exact timing." },
  { q: "Is it lactose free?", a: "Yep—ZERO lactose. See the nutrition panel for full details." },
  { q: "How should I store it?", a: "Room temp is fine. Best served chilled. Refrigerate after opening and consume promptly." },
];

/* A single FAQ item with expand/collapse */
function FAQItem({q, a}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-[36px] px-6 md:px-8 py-6 transition-colors cursor-pointer ring-1"
      style={{background: FAQ_COLORS.card, color: FAQ_COLORS.text, ringColor: FAQ_COLORS.line}}
      onClick={() => setOpen((v) => !v)}
      role="button"
      aria-expanded={open}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-lg md:text-2xl font-semibold">{q}</p>
        <span
          className="shrink-0 inline-flex items-center justify-center rounded-full w-8 h-8 md:w-9 md:h-9 text-base md:text-lg ring-1"
          style={{ ringColor: FAQ_COLORS.line }}
          aria-hidden
        >
          {open ? "–" : "+"}
        </span>
      </div>
      {open && (
        <div className="mt-3 md:mt-4 text-sm md:text-base opacity-90 leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
}

export default function ContactPage() {
  const res = useActionData();
  const pending = useNavigation().state === "submitting";

  const [tab, setTab] = useState("orders"); // "orders" | "product"
  const faqs = tab === "orders" ? ORDERS_FAQ : PRODUCT_FAQ;

  return (
    <>
      {/* -------------------------- Contact (unchanged) -------------------------- */}
      <section className="relative min-h-[100svh] bg-black text-white isolate overflow-hidden">
        <Header/>
        {/* Background image */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/images/contacthero.jpg)",  // put your img in /public/images/
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* So the image shows but content stays readable */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content frame */}
        <div className="relative mx-auto  px-4 md:px-8 py-14 md:py-20">
          {/* 12-col layout so the card can sit on the right like the reference */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* LEFT: big headline + copy */}
            <div className="lg:col-span-5">
              <h1 className="text-12xl md:text-7xl font-extrabold leading-[0.95] tracking-tight mt-24">
                GET IN <br className="hidden md:block" /> TOUCH
              </h1>

              <p className="mt-6 max-w-xl text-white/85">
                We love to hear from you. Send comments, questions, or feedback—
                our team replies quickly.
              </p>

              <p className="mt-4 text-white/70">
                Prefer email?{" "}
                <a
                  href="mailto:hello@yourbrand.com"
                  className="underline decoration-[#27aae1] underline-offset-4"
                >
                  hello@yourbrand.com
                </a>
              </p>

              <div className="mt-8">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5
                           backdrop-blur-md px-5 py-2.5 text-sm hover:bg-white/10 transition"
                >
                  ← Back to Home
                </Link>
              </div>
            </div>

            {/* RIGHT: glass card pinned to the right */}
            <div className="lg:col-span-7 lg:col-start-7">
              <div
                className="
                relative ml-auto max-w-[640px]
                rounded-[32px] border border-white/12 bg-white/[.08]
                backdrop-blur-2xl p-6 sm:p-8
                shadow-[0_20px_80px_rgba(0,0,0,.55)] ring-1 ring-white/10
              "
              >
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Don’t be shy.</h2>
                <p className="mt-2 mb-6 text-white/80">Hit us up and we’ll get back to you!</p>

                {res?.ok && (
                  <div className="mb-6 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-emerald-200">
                    {res.message}
                  </div>
                )}

                <Form method="post" replace>
                  {/* row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      name="name" type="text" required placeholder="Full name"
                      className="w-full rounded-[24px] bg-white/[.10] border border-white/20
                               px-4 py-3 text-white placeholder-white/60
                               outline-none focus:ring-2 focus:ring-[#27aae1]"
                    />
                    <input
                      name="email" type="email" required placeholder="Email address"
                      className="w-full rounded-[24px] bg-white/[.10] border border-white/20
                               px-4 py-3 text-white placeholder-white/60
                               outline-none focus:ring-2 focus:ring-[#27aae1]"
                    />
                  </div>

                  {/* row 2 */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      name="subject" type="text" placeholder="Subject"
                      className="w-full rounded-[24px] bg-white/[.10] border border-white/20
                               px-4 py-3 text-white placeholder-white/60
                               outline-none focus:ring-2 focus:ring-[#27aae1]"
                    />
                    <input
                      name="order" type="text" placeholder="Order number (optional)"
                      className="w-full rounded-[24px] bg-white/[.10] border border-white/20
                               px-4 py-3 text-white placeholder-white/60
                               outline-none focus:ring-2 focus:ring-[#27aae1]"
                    />
                  </div>

                  {/* message */}
                  <div className="mt-4">
                    <textarea
                      name="message" rows={6} required placeholder="Message"
                      className="w-full rounded-[28px] bg-white/[.10] border border-white/20
                               px-4 py-4 text-white placeholder-white/60
                               outline-none focus:ring-2 focus:ring-[#27aae1] resize-y"
                    />
                  </div>

                  {/* CTA */}
                  <div className="mt-6">
                    <button
                      type="submit"
                      disabled={pending}
                      className="
                      inline-flex items-center justify-center w-full sm:w-auto
                      rounded-full px-8 py-3.5 font-semibold text-black
                      bg-[#27aae1]/90 hover:bg-[#27aae1]
                      shadow-[0_12px_36px_rgba(39,170,225,.35)]
                      ring-1 ring-white/20 backdrop-blur-md transition
                      disabled:opacity-60 disabled:cursor-not-allowed
                    "
                    >
                      {pending ? "Submitting…" : "Submit"}
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-white/60">
                    By submitting, you agree to our{" "}
                    <a href="/privacy" className="underline decoration-[#27aae1]">Privacy Policy</a>.
                  </p>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ FAQ block (full viewport) ------------------------------ */}
      <section
        className="py-16 md:py-20 min-h-[100svh] flex items-center"
        style={{background: FAQ_COLORS.bg, color: FAQ_COLORS.text}}
      >
        <div className="mx-auto w-full  px-4 md:px-6">
          {/* Heading with accent banner */}
          <div className="text-center">
            <h2 className="text-[44px] md:text-[74px] leading-[0.9] font-extrabold tracking-tight uppercase">
              Frequently Asked
            </h2>
            <div
              className="relative inline-block mt-3 rotate-[-4deg] px-4 md:px-5 py-2 rounded-md"
              style={{background: FAQ_COLORS.accent}}
            >
              <span className="text-[42px] md:text-[68px] font-extrabold uppercase tracking-tight text-black">
                Questions
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-10 md:mt-12 flex items-center justify-center gap-4">
            <button
              onClick={() => setTab("orders")}
              className={[
                "rounded-full px-6 md:px-8 py-3 md:py-3.5 text-base md:text-lg font-semibold transition-all",
                tab === "orders"
                  ? "shadow-[0_8px_30px_rgba(39,170,225,.25)]"
                  : "",
              ].join(" ")}
              style={{
                color: FAQ_COLORS.text,
                border: `2px solid ${FAQ_COLORS.accent}`,
                background: tab === "orders" ? "rgba(39,170,225,.16)" : "transparent",
              }}
            >
              Orders
            </button>
            <button
              onClick={() => setTab("product")}
              className={[
                "rounded-full px-6 md:px-8 py-3 md:py-3.5 text-base md:text-lg font-semibold transition-all",
                tab === "product"
                  ? "shadow-[0_8px_30px_rgba(39,170,225,.25)]"
                  : "",
              ].join(" ")}
              style={{
                color: FAQ_COLORS.text,
                border: `2px solid ${FAQ_COLORS.accent}`,
                background: tab === "product" ? "rgba(39,170,225,.16)" : "transparent",
              }}
            >
              Product Questions
            </button>
          </div>

          {/* FAQ tiles */}
          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {faqs.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
