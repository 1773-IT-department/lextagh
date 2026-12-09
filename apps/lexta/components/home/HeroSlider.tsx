"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import s from "./home.module.css";

type Cta = { label: string; href: string; ghost?: boolean };
type Slide = {
  eyebrow: string;
  title: string;
  highlight: string;
  titleSize: number;
  titleLeading: number;
  body: string;
  bodyMax: number;
  img: string;
  /** Smaller copy for screens up to about 1440 px wide. */
  small?: string;
  /** Upright version for phones (1080 x 1830), when Lexta supplied one. */
  portrait?: string;
  w: number;
  h: number;
  alt: string;
  focus: string;
  shade?: string;
  ctas: Cta[];
};

const SHADE = "linear-gradient(100deg,rgba(6,32,42,.9) 0%,rgba(6,32,42,.62) 45%,rgba(6,32,42,.16) 78%)";
const SLIDE_TRANSITION = "transform .85s cubic-bezier(.3,.7,.2,1)";
const INTERVAL = 6500; // prototype heroInterval default

const A = "/assets/lexta-supplied";
/** Lexta's own banner photos (Drive, BRAND ASSETS / BANNERS / HOMEPAGE, 3 December 2026). Copy only from Lexta's sources. */
const slides: Slide[] = [
  {
    eyebrow: "Lexta Ghana Limited", title: "Caring for you ", highlight: "every\u00a0day", titleSize: 58, titleLeading: 1.05,
    body: "Quality, affordability and everyday care, proudly from Ghana. Discover the Lexta family of brands serving personal care, feminine care, oral care, home and tissue needs, baby care and food.", bodyMax: 460,
    img: `${A}/home-slide-2-2400.webp`, small: `${A}/home-slide-2-1440.webp`, portrait: `${A}/home-slide-2-portrait.webp`, w: 2400, h: 1100,
    alt: "A Ghanaian family sharing a meal at home, with a Yazz kitchen towel on the table", focus: "62% center",
    ctas: [{ label: "Explore Our Brands", href: "/our-brands" }, { label: "Partner with Us", href: "/partner-with-us", ghost: true }],
  },
  {
    eyebrow: "Hooch", title: "Fuelled by ", highlight: "integrity", titleSize: 56, titleLeading: 1.06,
    body: "Hooch is a food brand within the Lexta Ghana Limited family, created to make breakfast and snack moments enjoyable, practical and accessible.", bodyMax: 470,
    img: `${A}/home-slide-1-2400.webp`, small: `${A}/home-slide-1-1440.webp`, portrait: `${A}/home-slide-1-portrait.webp`, w: 2400, h: 1100,
    alt: "Hooch Corn Flakes and Frosted Flakes boxes beside a bowl of cereal in a sunny kitchen", focus: "75% center",
    ctas: [{ label: "Explore Hooch", href: "/our-brands#hooch" }],
  },
  {
    eyebrow: "Linzzy", title: "Sophisticated ", highlight: "protection", titleSize: 56, titleLeading: 1.06,
    body: "Linzzy is a feminine, maternal and baby care brand created to support the personal care needs of women, mothers and growing families.", bodyMax: 470,
    img: `${A}/home-slide-3-2400.webp`, small: `${A}/home-slide-3-1440.webp`, w: 2400, h: 1100,
    alt: "A woman training at the gym with Linzzy sanitary towel packs", focus: "70% center",
    ctas: [{ label: "Explore Linzzy", href: "/our-brands#linzzy" }],
  },
  {
    eyebrow: "Yazz", title: "The champion of the ", highlight: "everyday", titleSize: 56, titleLeading: 1.06,
    body: "Trusted quality made for everyday living. From feminine care and baby essentials to oral care, home care and tissues, Yazz brings practical care into the moments that matter.", bodyMax: 480,
    img: `${A}/home-slide-4-2400.webp`, small: `${A}/home-slide-4-1440.webp`, w: 2400, h: 1100,
    alt: "A young woman dancing beside Yazz sanitary pad packs", focus: "70% center",
    ctas: [{ label: "Explore Yazz", href: "/our-brands#yazz" }],
  },
  {
    eyebrow: "Yazz oral care", title: "Clean and ", highlight: "healthy teeth", titleSize: 56, titleLeading: 1.06,
    body: "For natural fresh breath, clean and healthy teeth. Protection against unpleasant sensations from hot and cold foods and drinks.", bodyMax: 470,
    img: `${A}/home-slide-5-2400.webp`, small: `${A}/home-slide-5-1440.webp`, w: 2400, h: 1100,
    alt: "A family brushing their teeth together with Yazz toothpaste and toothbrushes", focus: "65% center",
    ctas: [{ label: "Explore Yazz", href: "/our-brands#yazz" }],
  },
  {
    eyebrow: "Yazz baby care", title: "Cottony soft, ", highlight: "super absorbent", titleSize: 56, titleLeading: 1.06,
    body: "Elastic waist. Up to 12 hours leakage protection. Cottony soft. Super absorbent.", bodyMax: 440,
    img: `${A}/home-slide-6-2400.webp`, small: `${A}/home-slide-6-1440.webp`, w: 2400, h: 1100,
    alt: "A baby playing on a blanket surrounded by Yazz diapers, pull up pants and baby wipes", focus: "60% center",
    ctas: [{ label: "Explore Yazz", href: "/our-brands#yazz" }],
  },
  {
    eyebrow: "CSR / Community Impact", title: "Our care extends beyond ", highlight: "our products", titleSize: 56, titleLeading: 1.06,
    body: "Through education, hygiene awareness, environmental responsibility and community partnerships, Lexta seeks to help create healthier, more informed and more sustainable communities.", bodyMax: 490,
    img: `${A}/home-slide-7-2400.webp`, small: `${A}/home-slide-7-1440.webp`, w: 2400, h: 1100,
    alt: "Lexta cervical cancer outreach: health workers screening women at a community event", focus: "70% center",
    ctas: [{ label: "Our CSR work", href: "/corporate-social-responsibility" }],
  },
];

const fill: CSSProperties = { position: "absolute", inset: 0 };
const ctaSolid: CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 14, background: "#12a3c4", color: "#fff", fontSize: 14, fontWeight: 600,
  padding: "13px 13px 13px 24px", borderRadius: 8, boxShadow: "0 12px 26px rgba(4,30,40,.35)",
};
const ctaGhost: CSSProperties = {
  display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.45)",
  color: "#fff", fontSize: 14, fontWeight: 600, padding: "13px 22px", borderRadius: 8,
};
const ctaArrow: CSSProperties = {
  width: 26, height: 26, borderRadius: "50%", background: "rgba(255,255,255,.25)", display: "flex",
  alignItems: "center", justifyContent: "center", fontSize: 13,
};
const arrowBtn: CSSProperties = {
  position: "absolute", top: "50%", transform: "translateY(-50%)", width: 42, height: 42, borderRadius: "50%",
  border: "1px solid rgba(255,255,255,.4)", background: "rgba(8,42,55,.35)", color: "#fff", fontSize: 16, cursor: "pointer",
  display: "flex", alignItems: "center", justifyContent: "center", zIndex: 8,
};
const dotStyle: CSSProperties = { width: 26, height: 5, borderRadius: 3, border: 0, cursor: "pointer", padding: 0 };

/** Home hero: auto-advancing slides (only those whose copy comes from Lexta's sources), arrows and dots. Behaviour ported 1:1 from the prototype script. */
export default function HeroSlider() {
  const root = useRef<HTMLElement>(null);
  const api = useRef<{ go: (n: number, dir?: number) => void; reset: () => void; index: () => number } | null>(null);

  useEffect(() => {
    const hero = root.current;
    if (!hero) return;
    const els = Array.from(hero.querySelectorAll<HTMLElement>("[data-slide]"));
    const dots = Array.from(hero.querySelectorAll<HTMLElement>("[data-dot]"));
    let i = 0;
    const go = (n: number, dir?: number) => {
      const from = i;
      i = (n + els.length) % els.length;
      const d = dir === undefined ? (i === (from + 1) % els.length ? 1 : -1) : dir;
      els.forEach((el, k) => {
        // Only the visible slide is reachable by keyboard and screen readers.
        el.inert = k !== i;
        if (k === i) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true");
        if (k === i) {
          if (k !== from) {
            el.style.transition = "none";
            el.style.transform = `translateX(${d > 0 ? "100%" : "-100%"})`;
            void el.offsetWidth;
            el.style.transition = SLIDE_TRANSITION;
          }
          el.style.transform = "translateX(0)";
          el.style.pointerEvents = "";
          el.style.zIndex = "3";
          const t = el.querySelector<HTMLElement>("[data-slide-text]");
          if (t) { t.style.animation = "none"; void t.offsetWidth; t.style.animation = "lxrise .8s cubic-bezier(.2,.7,.2,1) both"; }
        } else if (k === from) {
          el.style.transition = SLIDE_TRANSITION;
          el.style.transform = `translateX(${d > 0 ? "-100%" : "100%"})`;
          el.style.pointerEvents = "none";
          el.style.zIndex = "2";
        } else {
          el.style.transition = "none";
          el.style.transform = "translateX(100%)";
          el.style.pointerEvents = "none";
          el.style.zIndex = "1";
        }
      });
      dots.forEach((dot, k) => { dot.style.background = k === i ? "#12a3c4" : "rgba(255,255,255,.4)"; });
    };
    let timer = window.setInterval(() => go(i + 1, 1), INTERVAL);
    const reset = () => { window.clearInterval(timer); timer = window.setInterval(() => go(i + 1, 1), INTERVAL); };
    api.current = { go, reset, index: () => i };
    go(0);
    return () => { window.clearInterval(timer); api.current = null; };
  }, []);

  const step = (delta: number) => { const a = api.current; if (a) { a.go(a.index() + delta, delta); a.reset(); } };
  const jump = (k: number) => { const a = api.current; if (a) { a.go(k, k > a.index() ? 1 : -1); a.reset(); } };

  return (
    <section ref={root} data-screen-label="Hero" data-hero="1" style={{ position: "relative", background: "#0c303e", overflow: "hidden" }}>
      <div className={s.heroSpacer} />

      {slides.map((sl, k) => {
        const Title = k === 0 ? "h1" : "h2";
        return (
          <div key={k} data-slide={k} inert={k !== 0} aria-hidden={k !== 0 || undefined} style={{ ...fill, transform: k === 0 ? "translateX(0)" : "translateX(100%)", transition: SLIDE_TRANSITION }}>
            <picture>
              {sl.portrait && <source media="(max-width: 700px)" srcSet={sl.portrait} />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sl.img}
                srcSet={sl.small ? `${sl.small} 1440w, ${sl.img} 2400w` : undefined}
                sizes="100vw"
                alt={sl.alt}
                width={sl.w}
                height={sl.h}
                fetchPriority={k === 0 ? "high" : undefined}
                style={{ ...fill, width: "100%", height: "100%", objectFit: "cover", objectPosition: sl.focus, display: "block" }}
              />
            </picture>
            <div style={{ ...fill, background: sl.shade ?? SHADE, pointerEvents: "none" }} />
            <div style={{ ...fill, display: "flex", alignItems: "center", pointerEvents: "none" }}>
              <div className={s.heroInner}>
                <div data-slide-text="1" style={{ maxWidth: 620 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "#3fc0dd" }}>{sl.eyebrow}</div>
                  <div style={{ width: 46, height: 4, background: "#12a3c4", borderRadius: 2, marginTop: 18 }} />
                  <Title
                    className={s.heroTitle}
                    style={{ margin: "20px 0 0", fontSize: sl.titleSize, lineHeight: sl.titleLeading, fontWeight: 800, letterSpacing: "-.03em", color: "#fff", textWrap: "pretty" }}
                  >
                    {sl.title}<span style={{ color: "#3fc0dd" }}>{sl.highlight}</span>
                  </Title>
                  <p style={{ margin: "20px 0 0", fontSize: 15, lineHeight: 1.75, color: "rgba(255,255,255,.9)", maxWidth: sl.bodyMax }}>{sl.body}</p>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 28, pointerEvents: "auto" }}>
                    {sl.ctas.map((c) =>
                      c.ghost ? (
                        <Link key={c.label} href={c.href} style={ctaGhost}>{c.label}</Link>
                      ) : (
                        <Link key={c.label} href={c.href} style={ctaSolid}>
                          {c.label}
                          <span aria-hidden="true" style={ctaArrow}>→</span>
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button type="button" data-hero-prev="1" aria-label="Previous slide" onClick={() => step(-1)} style={{ ...arrowBtn, left: 18 }}>‹</button>
      <button type="button" data-hero-next="1" aria-label="Next slide" onClick={() => step(1)} style={{ ...arrowBtn, right: 18 }}>›</button>

      <div data-hero-dots="1" style={{ position: "absolute", left: 0, right: 0, bottom: 132, display: "flex", justifyContent: "center", gap: 9, zIndex: 8 }}>
        {slides.map((_, k) => (
          <button
            key={k}
            type="button"
            data-dot={k}
            aria-label={`Slide ${k + 1}`}
            onClick={() => jump(k)}
            style={{ ...dotStyle, background: k === 0 ? "#12a3c4" : "rgba(255,255,255,.4)" }}
          />
        ))}
      </div>
    </section>
  );
}
