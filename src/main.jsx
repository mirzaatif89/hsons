import React, { useState } from "react";
import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function Icon({ name, ...props }) {
  const paths = {
    ArrowRight: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    BadgeCheck: <><path d="M12 3 14.7 5l3.4.3.3 3.4L20.5 12l-2.1 3.3-.3 3.4-3.4.3L12 21l-3.3-2-3.4-.3-.3-3.4L3 12l2-3.3.3-3.4L8.7 5 12 3Z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/></>,
    CalendarDays: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
    Clock3: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    Factory: <><path d="M3 21V9l6 3V8l6 4V5h6v16Z"/><path d="M7 17h1m3 0h1m3 0h1m3 0h1"/></>,
    FlaskConical: <><path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3"/><path d="M8 15h8"/></>,
    Globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    Layers3: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    Mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    MapPin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    Menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    MessageCircle: <><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.7A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></>,
    Monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
    Palette: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 2 2 0 0 1 1.7-3.1H18a3 3 0 0 0 3-3C21 6.9 16.9 3 12 3Z"/><path d="M7.5 10h.01M10 7.5h.01M14 7.5h.01M16.5 10h.01"/></>,
    Phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L8 11a16 16 0 0 0 5 5l1.8-1.9a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z"/></>,
    Play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>,
    Scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.2 8.2 12.3 12.3M14 14l-5.8-5.8M8.2 15.8 12 12m2-2 6.5-6.5"/></>,
    Shirt: <><path d="m16 4 5 3-3 5-3-2v10H9V10l-3 2-3-5 5-3a5 5 0 0 0 8 0Z"/></>,
    Sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7L5 3Z"/></>,
    Truck: <><path d="M3 6h12v11H3zM15 10h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="2"/><circle cx="18.5" cy="19" r="2"/></>,
  };
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
}
const ArrowRight = (props) => <Icon name="ArrowRight" {...props}/>;
const BadgeCheck = (props) => <Icon name="BadgeCheck" {...props}/>;
const CalendarDays = (props) => <Icon name="CalendarDays" {...props}/>;
const Clock3 = (props) => <Icon name="Clock3" {...props}/>;
const Factory = (props) => <Icon name="Factory" {...props}/>;
const FlaskConical = (props) => <Icon name="FlaskConical" {...props}/>;
const Globe = (props) => <Icon name="Globe" {...props}/>;
const Layers3 = (props) => <Icon name="Layers3" {...props}/>;
const Mail = (props) => <Icon name="Mail" {...props}/>;
const MapPin = (props) => <Icon name="MapPin" {...props}/>;
const Menu = (props) => <Icon name="Menu" {...props}/>;
const MessageCircle = (props) => <Icon name="MessageCircle" {...props}/>;
const Monitor = (props) => <Icon name="Monitor" {...props}/>;
const Palette = (props) => <Icon name="Palette" {...props}/>;
const Phone = (props) => <Icon name="Phone" {...props}/>;
const Play = (props) => <Icon name="Play" {...props}/>;
const Scissors = (props) => <Icon name="Scissors" {...props}/>;
const Shirt = (props) => <Icon name="Shirt" {...props}/>;
const Sparkles = (props) => <Icon name="Sparkles" {...props}/>;
const Truck = (props) => <Icon name="Truck" {...props}/>;

function Button({ asChild, className = "", children, size, variant, ...props }) {
  if (asChild) return React.cloneElement(children, { ...props, className: [children.props.className, className].filter(Boolean).join(" ") });
  return <button className={className} {...props}>{children}</button>;
}
const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Labels", href: "#labels" },
  { label: "Quality", href: "#quality" },
  { label: "Certifications", href: "#certifications" },
  { label: "Brands", href: "#brands" },
  { label: "Machinery", href: "#machinery" },
  { label: "Contact", href: "#enquiry" },
];

const milestones = [
  { number: "01", title: "The first thread", date: "(1985)" },
  { number: "02", title: "Swiss precision", date: "(Müller jacquard looms)" },
  { number: "03", title: "Brands come", date: "calling" },
  { number: "04", title: "Still weaving identity", date: "(2026)" },
];

const machines = [
  { label: "Müller loom", crop: "loom", image: "/images/loom.webp" },
  { label: "Cut & fold machine", crop: "cut", image: "/images/cut-fold-machine.webp" },
  { label: "Laser cutter", crop: "laser", image: "/images/laser-cutter.webp" },
  { label: "Warping machine", crop: "warp", image: "/images/warping-machine.webp" },
  { label: "Roll form machine", crop: "roll", image: "/images/roll-form-machine.webp" },
];

const labelSamples = [
  "01_woven_little_minnow",
  "02_woven_kanji_white_silver",
  "03_woven_red_never_let_the_world",
  "04_woven_red_shield",
  "05_woven_the_gathering",
  "06_woven_best_pocket_square",
  "07_woven_jamstylz",
  "08_woven_zzix",
  "09_satin_vverx",
  "10_satin_ajblack",
  "11_satin_made_with_love",
  "12_satin_patent_pending",
  "13_satin_voz",
  "14_satin_thoroughbred",
  "15_print_mettie",
  "16_print_guilla_gear",
  "17_print_hummingbird_mill",
  "18_print_dragon_qi_bags",
  "19_badge_racing",
  "20_badge_migali",
  "21_badge_asheville",
  "22_badge_born_raised_outdoors",
  "23_badge_infinite_vision",
  "24_badge_wellness",
].map((name) => ({
  image: `/images/lables-optimized/${name}.webp`,
}));

const products = [
  {
    title: "Damask woven labels",
    description:
      "Jacquard woven polyester, reversible vibrant pattern, up to 12 thread colours, gold/silver metallic thread.",
    style: "damask",
  },
  {
    title: "Woven satin labels",
    description: "Black or white satin, light sheen, raised design.",
    style: "satin",
  },
  {
    title: "HD print labels",
    description:
      "Full-colour dye-sublimation on soft woven material, ultrasonic soft sealed edges.",
    style: "print",
  },
  {
    title: "Woven badges & patches",
    description:
      "Fine detail, laser-cut or merrowed border, up to 8 thread colours, sew-on/iron-on/peel & stick.",
    style: "badge",
  },
];

const processSteps = [
  { label: "Design", Icon: Monitor },
  { label: "Sampling", Icon: FlaskConical },
  { label: "Yarn & dyeing", Icon: Sparkles },
  { label: "Weaving", Icon: Layers3 },
  { label: "Cut & fold", Icon: Scissors },
  { label: "Quality & dispatch", Icon: Truck },
];

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [heroTitleChars, setHeroTitleChars] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const heroVideoRef = useRef(null);
  const activeSectionLockRef = useRef(null);

  useEffect(() => {
    const targets = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);
    if (!targets.length) return undefined;

    let frame = 0;
    const updateActiveSection = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (activeSectionLockRef.current) return;
        const navOffset = document.querySelector(".site-header").getBoundingClientRect().height;
        let current = targets[0];
        targets.forEach((target) => {
          if (target.getBoundingClientRect().top <= navOffset + 12) current = target;
        });
        const atPageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (atPageBottom) current = targets[targets.length - 1];
        setActiveSection(current.id);
      });
    };

    const resumeScrollTracking = () => {
      activeSectionLockRef.current = null;
      updateActiveSection();
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("wheel", resumeScrollTracking, { passive: true });
    window.addEventListener("touchstart", resumeScrollTracking, { passive: true });
    window.addEventListener("pointerdown", resumeScrollTracking, { passive: true });
    window.addEventListener("keydown", resumeScrollTracking);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("wheel", resumeScrollTracking);
      window.removeEventListener("touchstart", resumeScrollTracking);
      window.removeEventListener("pointerdown", resumeScrollTracking);
      window.removeEventListener("keydown", resumeScrollTracking);
    };
  }, []);

  function handleNavigationClick(event, item) {
    activeSectionLockRef.current = item.href.slice(1);
    setActiveSection(item.href.slice(1));
    const mobileMenu = event.currentTarget.closest(".mobile-menu");
    if (mobileMenu) mobileMenu.open = false;
  }

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.play().then(() => setHeroVideoFailed(false)).catch(() => setHeroVideoFailed(true));
  }, [prefersReducedMotion]);

  useEffect(() => {
    const titleLength = "Add value toyour brand".length;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHeroTitleChars(titleLength);
      return undefined;
    }

    let count = 0;
    let typingTimer;
    const startTimer = window.setTimeout(() => {
      typingTimer = window.setInterval(() => {
        count += 1;
        setHeroTitleChars(count);
        if (count >= titleLength) window.clearInterval(typingTimer);
      }, 130);
    }, 1700);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(typingTimer);
    };
  }, []);

  function handleEnquiry(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = [
      `Name: ${String(formData.get("name") ?? "")}`,
      `Email: ${String(formData.get("email") ?? "")}`,
      `Phone: ${String(formData.get("phone") ?? "")}`,
      `Label type: ${String(formData.get("labelType") ?? "")}`,
      `Quantity: ${String(formData.get("quantity") ?? "")}`,
      `Message: ${String(formData.get("message") ?? "")}`,
    ].join("\n");

    window.location.href = `mailto:info@hsonslabel.com?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(details)}`;
    setSubmitted(true);
  }

  return (
    <div className="hs-site">
      <div className="hero-shell">
      <div className="hero-image-stack" aria-hidden="true">
        <video
          ref={heroVideoRef}
          className="hero-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hsons_presenter_poster.jpg"
          hidden={prefersReducedMotion || heroVideoFailed}
          onError={() => setHeroVideoFailed(true)}
          onPlaying={() => setHeroVideoFailed(false)}
        >
          <source src="/videos/hsons_presenter_landscape.webm" type="video/webm" />
          <source src="/videos/hsons_presenter_landscape.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-shade" />
      <div className="hero-premium-badge" aria-label="Premium Quality">
        <span>Premium</span>
        <span>Quality</span>
        <svg viewBox="0 0 160 32" aria-hidden="true">
          <path className="hero-premium-swoosh" d="M5 20C42 29 91 27 129 10" />
          <path className="hero-premium-leaf" d="M132 9c7-7 15-6 20-5-1 7-5 14-13 15-5 0-8-4-7-10Zm1 11 8-9" />
        </svg>
      </div>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="H&Sons home">
          <img src="/images/hsons-logo-original.png" alt="H&Sons Label & Printing Industries" />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeSection === item.href.slice(1) ? "active" : undefined}
              aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
              onClick={(event) => handleNavigationClick(event, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <details className="mobile-menu">
          <summary className="mobile-menu-toggle" aria-label="Open menu">
            <Menu aria-hidden="true" />
          </summary>
          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={activeSection === item.href.slice(1) ? "active" : undefined}
                aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
                onClick={(event) => handleNavigationClick(event, item)}
              >
                {item.label}
              </a>
            ))}
            <a className="mobile-menu-cta" href="#enquiry" onClick={(event) => handleNavigationClick(event, { href: "#enquiry" })}>
              Request a Sample <ArrowRight aria-hidden="true" />
            </a>
          </nav>
        </details>

        <Button asChild size="sm" className="sample-button header-sample">
          <a href="#enquiry" aria-label="Request a sample" onClick={(event) => handleNavigationClick(event, { href: "#enquiry" })}>
            <span className="header-sample-text">Request a Sample</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </header>

        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-content">
            <h1 id="hero-title" aria-label="Add value to your brand">
              <span className="hero-title-line-wrap" aria-hidden="true">
                <span className="hero-title-line">
                  {"Add value to".slice(0, heroTitleChars)}
                  {heroTitleChars < 12 && <span className="hero-title-caret" />}
                </span>
              </span>
              <span className="hero-title-line-wrap hero-title-line-wrap--second" aria-hidden="true">
                <span className="hero-title-line hero-title-line--second">
                  {heroTitleChars > 12 && "your brand".slice(0, heroTitleChars - 12)}
                  {heroTitleChars >= 12 && heroTitleChars < 22 && <span className="hero-title-caret" />}
                </span>
              </span>
            </h1>
            <p className="hero-intro">
              Since 1985, Hsons Label &amp; Printing Industries is one of the most recognized
              companies by leading brands in the art of woven labels and woven tapes.
            </p>
            <div className="hero-actions hero-primary-actions">
              <Button asChild size="sm" className="button-lime">
                <a href="#products">Explore Our Products <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Button asChild size="sm" variant="outline" className="button-outline-light">
                <a href="#industries"><Play aria-hidden="true" /> Watch Our Story</a>
              </Button>
            </div>
            <p className="hero-story">Every label carries a story. This is ours.</p>
            <ol className="milestone-list">
              {milestones.map((milestone) => (
                <li key={milestone.number}>
                  <span className="milestone-number">{milestone.number}</span>
                  <span className="milestone-title">{milestone.title}</span>
                  <span className="milestone-date">{milestone.date}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <main>

        <section className="label-ribbon" aria-label="Label samples">
          <div className="label-ribbon-track">
            {[...labelSamples, ...labelSamples].map((sample, index) => (
              <div
                className="label-ribbon-item"
                key={`${sample.image}-${index}`}
                aria-hidden={index >= labelSamples.length}
              >
                <img
                  src={sample.image}
                  alt=""
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="labels-feature" id="industries" aria-labelledby="labels-title">
          <img
            className="labels-feature-photo"
            src="/images/weaving-floor.webp"
            alt="Swiss jacquard looms weaving green and cream textile"
          />
          <div className="labels-feature-shade" />
          <div className="labels-feature-content">
            <h2 id="labels-title">
              Labels that
              <br />
              carry <span>your name.</span>
            </h2>
            <p>
              Woven on Swiss looms in Faisalabad. Damask, satin, printed labels and badges for
              leading brands since 1985.
            </p>
            <div className="hero-actions">
              <Button asChild size="sm" className="button-lime">
                <a href="#enquiry">
                  Request a sample <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="button-outline-light">
                <a href="#products">
                  See the labels <Shirt aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          <div className="stats-row" aria-label="Production highlights">
            <div className="stat-item">
              <CalendarDays aria-hidden="true" />
              <span><strong>1985</strong><small>established</small></span>
            </div>
            <div className="stat-item">
              <Palette aria-hidden="true" />
              <span><strong>12 colours</strong><small>per woven label</small></span>
            </div>
            <div className="stat-item">
              <Truck aria-hidden="true" />
              <span><strong>3 days</strong><small>rush delivery</small></span>
            </div>
            <div className="stat-item">
              <Clock3 aria-hidden="true" />
              <span><strong>10 days</strong><small>standard delivery</small></span>
            </div>
          </div>
        </section>

        <section className="weaving-section" aria-labelledby="about-title">
          <div className="weaving-intro" id="about">
            <h2 id="about-title">
              Weaving labels
              <br />
              since 1985.
            </h2>
            <span className="section-rule" />
            <p>
              Hsons is a recognized woven labels and woven tapes maker, with a commitment to
              quality, innovation and sustainability. We have continuously upgraded our design and
              production and finishing equipment, including the latest Swiss label weaving and
              design software. Our experienced sales team supports you from first idea to final
              label.
            </p>
          </div>
          <img
            className="textile-gallery-photo"
            src="/images/textile-gallery.webp"
            alt="Woven label texture, colorful thread spools, weaving loom and finished garment"
          />
          <div className="product-heading" id="labels">
            <span />
            <h2>OUR LABELS</h2>
            <span />
          </div>
          <div className="product-grid" id="products">
            {products.map((product) => (
              <article className="product-card" key={product.title}>
                <div className={`product-art product-art--${product.style}`}>
                  <span className={`woven-tag woven-tag--${product.style}`}>H&amp;Sons</span>
                </div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </article>
            ))}
          </div>
          <p className="product-note">
            <BadgeCheck aria-hidden="true" />
            Straight cut, centre fold, end fold, mitre/hanger fold or roll&nbsp; | &nbsp;Imported
            100% polyester yarn, Pantone matching, AZO-free and colour-fastness standards.
          </p>
        </section>

        <section className="quality-section" id="quality" aria-labelledby="quality-title">
          <img
            className="quality-photo"
            src="/images/quality-inspection.webp"
            alt="Quality inspector carefully checking a woven label"
          />
          <h2 id="quality-title">
            Quality control,
            <br />
            our most important key.
          </h2>
          <ol className="process-list">
            {processSteps.map(({ label, Icon }, index) => (
              <li key={label}>
                <span className="process-icon"><Icon aria-hidden="true" /></span>
                <span className="process-label">{label}</span>
                {index < processSteps.length - 1 && <ArrowRight className="process-arrow" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </section>

        <section className="trust-section" id="certifications" aria-label="Certifications and partners">
          <div className="certifications-block">
            <div className="cert-title">
              <h2>Certifications</h2>
              <span className="section-rule" />
            </div>
            <div className="certification-list">
              <span className="certification-item"><img src="/images/oeko-tex-logo.png" alt="OEKO-TEX" /><small>Standard 100 · Product Class 1</small></span>
              <span className="certification-item"><img src="/images/bureau-veritas-logo.png" alt="Bureau Veritas" /><small>ISO 9001:2015</small></span>
              <span>Product Class 1<small>Baby articles</small></span>
              <span>AZO-free dyes<small>Colour-fast standards</small></span>
            </div>
          </div>
          <div className="brand-partners" id="brands">
            <img src="/images/hsons-logo-original.png" alt="H&Sons Label & Printing Industries" />
            <div><h2>Trusted since 1985</h2><small>Woven labels · tapes · textile branding</small></div>
          </div>
        </section>

        <section className="machinery-section" id="machinery" aria-labelledby="machinery-title">
          <img
            className="machinery-photo"
            src="/images/weaving-floor.webp"
            alt="Modern Müller-style jacquard weaving machine"
          />
          <div className="machinery-shade" />
          <div className="machinery-copy">
            <p className="machinery-kicker">OUR MACHINERY</p>
            <h2 id="machinery-title">World-class technology for superior quality.</h2>
            <Button asChild size="sm" className="button-lime machinery-button">
              <a href="#enquiry">
                Explore Our Machinery <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="machinery-detail">
            <h3>Müller MUGRIP MBJ-8</h3>
            <p>Swiss Jacquard Loom</p>
            <div className="machine-gallery">
              {machines.map((machine) => (
                <div className="machine-gallery-item" key={machine.label}>
                  <img
                    className={`machine-ribbon-photo--${machine.crop}`}
                    src={machine.image}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>{machine.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="machine-360" aria-label="360 degree machinery view">
            <Factory aria-hidden="true" />
            <span>360°</span>
          </div>
        </section>

        <section className="enquiry-section" id="enquiry" aria-labelledby="enquiry-title">
          <div className="enquiry-intro">
            <h2 id="enquiry-title">Enquiry &amp; Order</h2>
            <p>Get in touch for samples or custom requirements.</p>
          </div>
          <form className="enquiry-form" onSubmit={handleEnquiry}>
            <label className="sr-only" htmlFor="enquiry-name">Your name</label>
            <input id="enquiry-name" name="name" placeholder="Your Name *" autoComplete="name" required />
            <label className="sr-only" htmlFor="enquiry-email">Your email</label>
            <input id="enquiry-email" name="email" type="email" placeholder="Your Email *" autoComplete="email" required />
            <label className="sr-only" htmlFor="enquiry-phone">Your phone</label>
            <input id="enquiry-phone" name="phone" type="tel" placeholder="Your Phone *" autoComplete="tel" required />
            <label className="sr-only" htmlFor="enquiry-label-type">Label type</label>
            <select id="enquiry-label-type" name="labelType" defaultValue="">
              <option value="" disabled>Label Type</option>
              <option>Damask woven labels</option>
              <option>Woven satin labels</option>
              <option>HD print labels</option>
              <option>Woven badges &amp; patches</option>
            </select>
            <label className="quantity-field" htmlFor="enquiry-quantity">
              <span>Quantity</span>
              <input id="enquiry-quantity" name="quantity" type="range" min="100" max="10000" step="100" defaultValue="3000" />
            </label>
            <label className="sr-only" htmlFor="enquiry-message">Your message</label>
            <input id="enquiry-message" name="message" placeholder="Your Message *" required />
            <Button type="submit" size="sm" className="sample-button submit-button">
              Send Enquiry <ArrowRight aria-hidden="true" />
            </Button>
            {submitted && (
              <p className="enquiry-status" role="status">
                Your email app is opening with your enquiry details.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#home" aria-label="H&Sons home">
            <img src="/images/hsons-logo-original.png" alt="H&Sons Label & Printing Industries" />
          </a>
          <div className="footer-contact-person">
            <span>Contact Person</span>
            <strong>Usman Hameed</strong>
          </div>
          <div className="footer-location">
            <MapPin aria-hidden="true" />
            <p><strong>Factory:</strong><br />Plot# 4003, Ashrafabad, near Millat Chowk,<br />Sheikhupura Road, Faisalabad<br /><br /><strong>Karachi Office:</strong><br />C-175 Block A, North Nazimabad, Karachi</p>
          </div>
          <div className="footer-phones">
            <a href="tel:+923007226681"><Phone aria-hidden="true" /> +92-300-7226681</a>
            <a href="tel:+92418787278"><Phone aria-hidden="true" /> 041-8787278</a>
            <a href="tel:+92418787378"><Phone aria-hidden="true" /> 041-8787378</a>
          </div>
          <div className="footer-online">
            <a href="mailto:info@hsonslabel.com"><Mail aria-hidden="true" /> info@hsonslabel.com</a>
            <a href="mailto:hsonslabel@gmail.com"><Mail aria-hidden="true" /> hsonslabel@gmail.com</a>
            <a href="https://www.hsonslabel.com" target="_blank" rel="noreferrer"><Globe aria-hidden="true" /> www.hsonslabel.com</a>
          </div>
          <a className="whatsapp-link" href="https://wa.me/923007226681" target="_blank" rel="noreferrer" aria-label="Chat with H&Sons on WhatsApp">
            <MessageCircle aria-hidden="true" />
          </a>
          <nav className="footer-quick-links" aria-label="Quick links">
            <strong>Quick Links</strong>
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => handleNavigationClick(event, item)}
              >{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-copyright">&copy; 2026 Hsons Label &amp; Printing Industries</div>
      </footer>
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);




