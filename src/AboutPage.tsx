import React, { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import "./about-page-utilities.css";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import "./about-original.css";

const logo = { url: "/images/hsons-green-printing-logo-transparent.png" };
const loomFloor = { url: "/images/factory-6839.jpg" };
const gate = { url: "/images/factory-6830.jpg" };
const ethics = { url: "/images/factory-6834.jpg" };
const safety = { url: "/images/factory-6838.jpg" };

const ThreadScene = lazy(() => import("./ThreadScene.tsx"));

/* ---------------- Hero ---------------- */
function Hero() {
  const progress = useRef(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  useEffect(() => scrollYProgress.on("change", (v) => (progress.current = v)), [scrollYProgress]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--glow)_22%,transparent),transparent_65%)]" />
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <ThreadScene progress={progress} />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/30 via-transparent to-background" />
      <motion.div
        style={{ y, opacity }}
        className="pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 rounded-full border border-border bg-background/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.3em] text-gold backdrop-blur-md"
        >
          About Hsons · Since 1985
        </motion.p>
        <h1 className="text-5xl font-light leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          {["Every", "label", "carries", "a", "story."].map((w, i) => (
            <motion.span
              key={w + i}
              initial={{ opacity: 0, y: 60, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, delay: 0.2 + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
              className="mr-[0.22em] inline-block [transform-origin:bottom]"
            >
              {w}
            </motion.span>
          ))}
          <br />
          <motion.em
            initial={{ opacity: 0, filter: "blur(12px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="text-shimmer inline-block font-normal italic"
          >
            This is ours.
          </motion.em>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-8 max-w-xl text-base text-muted-foreground sm:text-lg"
        >
          Woven on Swiss looms in Faisalabad — damask, satin, printed labels and badges for
          leading brands for four decades.
        </motion.p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span className="flex flex-col items-center gap-3">
          Scroll
          <span className="h-10 w-px overflow-hidden bg-border">
            <motion.span
              className="block h-1/2 w-px bg-primary"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            />
          </span>
        </span>
      </motion.div>
    </section>
  );
}

/* ---------------- Scroll word reveal ---------------- */
function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const text =
    "Since 1985, Hsons Label & Printing Industries is one of the most recognized companies by leading brands in the art of woven labels and woven tapes.";
  const words = text.split(" ");
  return (
    <section className="mx-auto max-w-5xl px-6 py-32 sm:py-44">
      <p className="mb-8 text-xs font-medium uppercase tracking-[0.3em] text-primary">Add value to your brand</p>
      <div ref={ref} className="font-display text-3xl leading-snug sm:text-5xl">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Chapters ---------------- */
const chapters = [
  { n: "01", title: "The first thread", year: "1985", body: "A small weaving unit in Faisalabad begins with one promise: every label should carry the brand with pride." },
  { n: "02", title: "Swiss precision", year: "Müller", body: "Müller jacquard looms from Switzerland arrive, bringing up to 12 thread colours and razor-fine detail to every label." },
  { n: "03", title: "Brands come calling", year: "Growth", body: "Towels, bed sheets, garments, denim and uniforms — leading brands trust Hsons to weave their identity." },
  { n: "04", title: "Still weaving identity", year: "2026", body: "Four decades on, the design team, production and finishing are continuously upgraded — and the story keeps going." },
];

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  return (
    <motion.div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Chapters() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">Our story</p>
          <h2 className="text-4xl font-light leading-tight sm:text-6xl">
            Four chapters, <em className="text-gold">one thread.</em>
          </h2>
          <p className="mt-6 max-w-sm text-muted-foreground">
            From a single loom to one of Pakistan’s most trusted label makers — woven patiently,
            pick by pick.
          </p>
        </div>
        <div className="space-y-6 [perspective:1200px]">
          {chapters.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, rotateX: 35, y: 80 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <TiltCard className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100" />
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-6xl font-light text-primary/80">{c.n}</span>
                  <span className="text-xs uppercase tracking-[0.25em] text-gold">{c.year}</span>
                </div>
                <h3 className="mt-6 text-2xl sm:text-3xl">{c.title}</h3>
                <p className="mt-3 text-muted-foreground">{c.body}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Immersive scroll-zoom ---------------- */
const scenes = [
  { src: loomFloor.url, line: "Rows of Swiss Müller jacquard looms, weaving day and night.", alt: "Müller jacquard looms on the Hsons weaving floor" },
  { src: gate.url, line: "Plot 4003, Ashrafabad, Faisalabad — where it all happens.", alt: "Entrance gate of the Hsons factory in Faisalabad" },
  { src: ethics.url, line: "Fair work, clearly posted — the ETI Base Code on our walls.", alt: "ETI Base Code and worker rights notices in the factory corridor" },
  { src: safety.url, line: "Safety marked, exits lit, every shift.", alt: "Fire safety station and marked walkways inside the factory" },
];

function Scene({ i, progress, src, alt, line }: { i: number; progress: MotionValue<number>; src: string; alt: string; line: string }) {
  const n = scenes.length;
  const start = i / n;
  const end = (i + 1) / n;
  const c = (v: number) => Math.min(1, Math.max(0, v));
  const fadeIn = i === 0 ? [0, 0.0001] : [c(start - 0.06), c(start)];
  const fadeOut = i === n - 1 ? [0.9998, 1] : [c(end - 0.03), c(end + 0.03)];
  const opacity = useTransform(
    progress,
    [fadeIn[0] ?? 0, fadeIn[1] ?? 0, fadeOut[0] ?? 1, fadeOut[1] ?? 1],
    [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0],
  );
  const scale = useTransform(progress, [c(start - 0.1), c(end + 0.05)], [1.35, 1]);
  const x = useTransform(progress, [c(start - 0.1), c(end)], [i % 2 ? "6%" : "-6%", "0%"]);
  const ty = useTransform(progress, [start, start + 0.06, end - 0.05, end], [40, 0, 0, -40]);
  const to = useTransform(progress, [start, start + 0.05, end - 0.05, end], [0, 1, 1, 0]);
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.img
        src={src}
        alt={alt}
        loading={i === 0 ? "eager" : "lazy"}
        decoding="async"
        style={{ scale, x }}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-background/40" />
      <motion.div style={{ y: ty, opacity: to }} className="absolute inset-x-0 bottom-20 mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-gold">0{i + 1} / 0{n}</span>
        <p className="mt-4 font-display text-3xl leading-tight sm:text-5xl">{line}</p>
      </motion.div>
    </motion.div>
  );
}

function Immersive() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  if (reduce) {
    return (
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 sm:grid-cols-2">
        {scenes.map((s) => (
          <figure key={s.src} className="overflow-hidden rounded-3xl border border-border">
            <img src={s.src} alt={s.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="p-5 text-muted-foreground">{s.line}</figcaption>
          </figure>
        ))}
      </section>
    );
  }
  return (
    <section ref={ref} aria-label="Inside the Hsons factory" className="relative h-[420vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {scenes.map((s, i) => (
          <Scene key={s.src} i={i} progress={scrollYProgress} {...s} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 1985, label: "Established in Faisalabad" },
  { to: 12, label: "Colours per woven label" },
  { to: 3, label: "Days rush delivery" },
  { to: 10, label: "Days standard delivery" },
];

function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-background p-8 sm:p-10">
            <div className="font-display text-5xl font-light text-primary sm:text-6xl">
              <Counter to={s.to} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Craft ---------------- */
const crafts = [
  { t: "Damask woven labels", d: "Reversible jacquard weave in polyester yarn — strong, vibrant patterns.", s: "Up to 12 colours · gold & silver thread" },
  { t: "Woven satin labels", d: "A classic sheen in black or white with a raised, embroidered look.", s: "Black or white satin base" },
  { t: "HD print labels", d: "Full-colour dye-sublimation on soft woven material, ultrasonically cut.", s: "Edges that never itch or fray" },
  { t: "Woven badges & patches", d: "Fine-detail patches, laser cut or with a merrowed border.", s: "Sew-on · iron-on · peel & stick · hook & loop" },
];

function Craft() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-32">
      <div className="mb-14 max-w-2xl">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">What we weave</p>
        <h2 className="text-4xl font-light leading-tight sm:text-6xl">
          Made to be <em className="text-gold">felt</em>, not just seen.
        </h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 [perspective:1200px]">
        {crafts.map((c, i) => (
          <motion.div
            key={c.t}
            initial={{ opacity: 0, y: 60, rotateY: i % 2 ? -20 : 20 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <TiltCard className="h-full rounded-3xl border border-border bg-linear-to-br from-card to-secondary p-8">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 font-display text-xl text-primary">
                {i + 1}
              </div>
              <h3 className="text-2xl">{c.t}</h3>
              <p className="mt-3 text-muted-foreground">{c.d}</p>
              <p className="mt-6 border-t border-border pt-4 text-sm text-gold">{c.s}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Quality + certifications ---------------- */
const certs = [
  { t: "OEKO-TEX® Standard 100", d: "Yarn independently tested and certified free of harmful substances." },
  { t: "OEKO-TEX® Made in Green", d: "Traceable products made in environmentally friendly facilities." },
  { t: "Global Recycled Standard", d: "Verified recycled content across the supply chain." },
  { t: "ISO 9001 · Bureau Veritas", d: "Certified quality management at every step." },
  { t: "OEKO-TEX® Product Class 1", d: "Safe enough for baby and toddler clothes." },
];

function Quality() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-card py-32">
      <div className="grain absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">Quality</p>
          <h2 className="text-4xl font-light leading-tight sm:text-6xl">
            Quality control, our most <em className="text-gold">important key.</em>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Careful inspection at every process and accurate packing guarantee excellent quality.
            A dedicated Sample Department with technical staff develops every new design — and a
            technical sample is made before production begins.
          </p>
        </div>
        <ul className="space-y-3">
          {certs.map((c, i) => (
            <motion.li
              key={c.t}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-background/60 p-5 backdrop-blur"
            >
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--glow)]" />
              <div className="min-w-0">
                <p className="font-medium">{c.t}</p>
                <p className="text-sm text-muted-foreground">{c.d}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Marquee + footer ---------------- */
function Marquee() {
  const items = ["Towels", "Bed sheets", "Garments", "Denim", "Judo", "Karate", "Uniforms"];
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden py-16">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-5xl font-light italic text-muted-foreground/40 sm:text-7xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            {t} <span className="text-primary not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="max-w-3xl text-4xl font-light leading-tight sm:text-6xl">
          Let’s weave your <em className="text-shimmer">story</em> next.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="mailto:info@hsonslabel.com" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform hover:scale-105">
            info@hsonslabel.com
          </a>
          <a href="https://wa.me/923007226681" target="_blank" rel="noreferrer" className="rounded-full border border-border px-6 py-3 font-medium transition-colors hover:bg-secondary">
            WhatsApp Usman Hameed
          </a>
        </div>
        <div className="mt-20 grid gap-10 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src={logo.url} alt="Hsons Label & Printing Industries" className="h-12 w-auto rounded-lg bg-foreground p-1.5" />
            <p className="mt-4">Label & Printing Industries. Since 1985.</p>
          </div>
          <div>
            <p className="mb-2 text-foreground">Factory</p>
            <p>Plot# 4003, Ashrafabad, near Millat Chowk, Sheikhupura Road, Faisalabad.</p>
          </div>
          <div>
            <p className="mb-2 text-foreground">Karachi office</p>
            <p>C-175 Block A, North Nazimabad, Karachi.</p>
          </div>
          <div>
            <p className="mb-2 text-foreground">Contact</p>
            <p>Usman Hameed</p>
            <p>+92-300-7226681</p>
            <p>041-8787278 · 041-8787378</p>
            <p>hsonslabel@gmail.com</p>
          </div>
        </div>
        <p className="mt-16 border-t border-border pt-8 text-xs text-muted-foreground">© 2026 Hsons Label & Printing Industries</p>
      </div>
    </footer>
  );
}

function Nav() {
  const items = [
    ["Home", "/#home"],
    ["About Us", "/about"],
    ["Our Labels", "/labels"],
    ["Quality", "/quality"],
    ["Certifications", "/certifications"],
    ["Brands", "/brands"],
    ["Machinery", "/#machinery"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="site-header about-site-header">
      <a className="brand-mark" href="/#home" aria-label="H&Sons home">
        <img src={logo.url} alt="H&Sons Label & Printing Industries" />
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {items.map(([label, href]) => (
          <a key={label} href={href} className={label === "About Us" ? "active" : undefined} aria-current={label === "About Us" ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>

      <details className="mobile-menu">
        <summary className="mobile-menu-toggle" aria-label="Open menu">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </summary>
        <nav className="mobile-menu-panel" aria-label="Mobile navigation">
          {items.map(([label, href]) => (
            <a key={label} href={href} className={label === "About Us" ? "active" : undefined} aria-current={label === "About Us" ? "page" : undefined}>
              {label}
            </a>
          ))}
          <a className="mobile-menu-cta" href="/contact#enquiry">Request a Sample <span aria-hidden="true">→</span></a>
        </nav>
      </details>

      <a className="sample-button header-sample about-header-cta" href="/contact#enquiry">
        <span className="header-sample-text">Request a Sample</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
      </a>
    </header>
  );
}

export default function AboutPage() {
  return (
    <main className="about-experience overflow-x-clip bg-background text-foreground">
      <Nav />
      <Hero />
      <Manifesto />
      <Chapters />
      <Immersive />
      <Stats />
      <Craft />
      <Quality />
      <Marquee />
      <Footer />
    </main>
  );
}
