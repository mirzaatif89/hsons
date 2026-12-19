import React, { useState } from "react";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import LabelScene from "./LabelScene.jsx";
import AboutPage from "./AboutPage.tsx";
import QualityPage from "./pages/QualityPage.jsx";
import CertificationsPage from "./pages/CertificationsPage.jsx";
import BrandsPage from "./pages/BrandsPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import MachineryPage from "./pages/MachineryPage.jsx";
import GreenEnergiesPage from "./pages/GreenEnergiesPage.jsx";
import Intro, { INTRO_ONCE_PER_SESSION } from "./components/Intro.jsx";
import { AudioProvider, useAudio } from "./audio/AudioProvider.jsx";
import "./styles.css";
import "./styles/intro.css";

let introStartedThisDocument = false;
const INTRO_SESSION_KEY = "hsons-home-intro-played";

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
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/labels" },
  { label: "Quality", href: "/quality" },
  { label: "Certifications", href: "/certifications" },
  { label: "Brands", href: "/brands" },
  { label: "Machinery", href: "/machinery" },
  { label: "Green Energies", href: "/green-energies" },
  { label: "Contact", href: "/contact" },
];

const milestones = [
  { number: "01", title: "The first thread", date: "(1985)" },
  { number: "02", title: "Swiss precision", date: "(Müller jacquard looms)" },
  { number: "03", title: "Brands come", date: "calling" },
  { number: "04", title: "Still weaving identity", date: "(2026)" },
];

const machines = [
  { label: "Müller loom", crop: "loom", image: "/images/loom.webp", alt: "Müller jacquard loom at the Hsons factory" },
  { label: "Cut & fold machine", crop: "cut", image: "/images/cut-fold-machine.webp", alt: "Cut and fold machine at the Hsons factory" },
  { label: "Laser cutter", crop: "laser", image: "/images/laser-cutter.webp", alt: "Laser cutting machine at the Hsons factory" },
  { label: "Warping machine", crop: "warp", image: "/images/warping-machine.webp", alt: "Warping machine at the Hsons factory" },
  { label: "Roll form machine", crop: "roll", image: "/images/roll-form-machine.webp", alt: "Roll form machine at the Hsons factory" },
];
const heroHangingBrands = [
  { id: "woven-labels", label: "WOVEN LABELS", chime: 523.25, length: 46, angle: 1 },
  { id: "woven-tapes-laces", label: "WOVEN TAPES/LACES", chime: 587.33, length: 30, angle: -2, longLabel: true },
  { id: "satin-label", label: "SATIN LABEL", chime: 659.25, length: 47, angle: 3 },
  { id: "toffin-care-label", label: "TOFFIN CARE LABEL", chime: 698.46, length: 30, angle: -1, longLabel: true },
  { id: "tyvek-label", label: "TYVEK LABEL", chime: 783.99, length: 47, angle: 0 },
  { id: "canvas-label", label: "CANVAS LABEL", chime: 880, length: 45, angle: 3 },
  { id: "twill-label", label: "TWILL LABEL", chime: 987.77, length: 46, angle: -2 },
  { id: "hang-tags", label: "HANG TAGS", chime: 1046.5, length: 50, angle: 2 },
];

function BrandTag({ brand, active, onActivate, onDeactivate }) {
  const lastActivationAt = useRef(0);
  const activate = useCallback((options = {}) => {
    const now = performance.now();
    if (now - lastActivationAt.current < 150) {
      if (options.gesture) onActivate(brand, options);
      return;
    }
    lastActivationAt.current = now;
    onActivate(brand, options);
  }, [brand, onActivate]);
  const deactivate = useCallback((event) => {
    if (event?.pointerType === "touch") return;
    onDeactivate(brand.id);
  }, [brand.id, onDeactivate]);

  return (
    <div className="hero-hanging-position" style={{ "--tag-length": `${brand.length}px`, "--tag-angle": `${brand.angle}deg` }}>
      <div className={`hero-hanging-pendulum${active ? " is-active" : ""}`}>
        <span className="hero-hanging-thread" aria-hidden="true" />
        <button
          className={`hero-hanging-label${brand.longLabel ? " is-long-label" : ""}${active ? " is-active" : ""}`}
          type="button"
          aria-label={`${brand.label} hanging tag`}
          aria-pressed={active}
          onPointerEnter={(event) => { if (event.pointerType !== "touch") activate(); }}
          onPointerDown={() => activate({ gesture: true })}
          onPointerLeave={deactivate}
          onFocus={() => activate({ gesture: true })}
          onBlur={() => onDeactivate(brand.id)}
        >
          <span>{brand.label}</span>
        </button>
      </div>
    </div>
  );
}

function AudioToggle({ unlocked, muted, onMuteToggle, onUnlock }) {
  const label = muted ? "Sound off" : "Sound on";
  return (
    <button
      className="hero-sound-toggle"
      type="button"
      aria-pressed={!muted}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      title={label}
      onClick={!unlocked && !muted ? () => void onUnlock() : onMuteToggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/>{!muted && <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>}{muted && <path d="m16 9 5 6m0-6-5 6"/>}</svg>
      <span>{label}</span>
    </button>
  );
}
const products = [
  {
    title: "WOVEN LABELS",
    description:
      "Woven on a jacquard loom from polyester yarn. A reversible weave whose back mirrors the front, with strong, vibrant patterns.",
    style: "woven",
    features: ["Up to 12 colours", "Gold or silver thread"],
    image: { src: "/images/label-category-assets/Woven%20Labels/woven-damask-label-22.jpg", alt: "Woven damask label" },
  },
  {
    title: "WOVEN TAPES/LACES",
    description:
      "Custom woven tapes and laces for garment trims, branding and finishing details, made to complement your designs.",
    style: "tapes",
    features: ["Custom widths", "Made to match"],
    image: { src: "/images/label-category-assets/Woven%20Labels/Centre-fold-e1791200257220.jpg", alt: "Centre-fold woven label representing tapes and laces" },
  },
  {
    title: "SATIN LABEL",
    description:
      "A classic, timeless look. Thicker satin with a light sheen in black or white, with a raised embroidered design.",
    style: "satin",
    features: ["Black or white base", "Raised design"],
    image: { src: "/images/label-category-assets/Satin%20Label/Satin-Woven-Labels1.jpg", alt: "Satin woven garment labels" },
  },
  {
    title: "TOFFIN CARE LABEL",
    description:
      "Add care instructions and garment details on a neat, durable label designed to stay clear through regular wear.",
    style: "care",
    features: ["Clear instructions", "Comfortable finish"],
    image: { src: "/images/label-category-assets/Toffin%20Care%20Label/Wash-Care-Labels.jpg", alt: "Garment wash-care label" },
  },
  {
    title: "TYVEK LABEL",
    description:
      "Lightweight, durable labels for crisp branding and product information across garment and textile applications.",
    style: "tyvek",
    features: ["Lightweight feel", "Crisp details"],
    image: { src: "/images/print.jpg", alt: "Printed label representing the Tyvek label category" },
  },
  {
    title: "CANVAS LABEL",
    description:
      "A textured label option with a sturdy, natural look that brings character to apparel and home textile products.",
    style: "canvas",
    features: ["Textured surface", "Distinctive look"],
    image: { src: "/images/label-category-assets/Canvas%20Label/Canvas-printed-labels1.jpg", alt: "Printed canvas label" },
  },
  {
    title: "TWILL LABEL",
    description:
      "A refined diagonal weave gives twill labels a smooth hand, clear details and a premium finish for your brand.",
    style: "twill",
    features: ["Diagonal weave", "Smooth finish"],
    image: { src: "/images/label-category-assets/Twill%20Label/Sustainable-Cotton-Clothing-Labels.jpg", alt: "Sustainable cotton twill-style label" },
  },
  {
    title: "HANG TAGS",
    description:
      "Complete your presentation with branded hang tags that share product details and make every first impression count.",
    style: "hang-tags",
    features: ["Custom branding", "Retail ready"],
    image: { src: "/images/label-category-assets/Hang%20Tags/Hangtag-31.jpg", alt: "Custom branded hang tags" },
  },
];

const labelSamples = [
  ["01_woven_little_minnow.webp", "Little Minnow woven labels"],
  ["02_woven_kanji_white_silver.webp", "Kanji woven labels"],
  ["03_woven_red_never_let_the_world.webp", "Red Never Let the World woven labels"],
  ["04_woven_red_shield.webp", "Red shield woven labels"],
  ["05_woven_the_gathering.webp", "The Gathering woven labels"],
  ["06_woven_best_pocket_square.webp", "Best Pocket Square woven label"],
  ["07_woven_jamstylz.webp", "Jamstylz woven labels"],
  ["08_woven_zzix.webp", "ZZIX woven label"],
  ["09_satin_vverx.webp", "VVERX satin labels"],
  ["10_satin_ajblack.webp", "AJ Black satin label"],
  ["11_satin_made_with_love.webp", "Made with Love satin label"],
  ["12_satin_patent_pending.webp", "Patent Pending satin labels"],
  ["13_satin_voz.webp", "VOZ satin labels"],
  ["14_satin_thoroughbred.webp", "Thoroughbred satin label"],
  ["15_print_mettie.webp", "Mettie Whipple printed label"],
  ["16_print_guilla_gear.webp", "Guilla Gear printed label"],
  ["17_print_hummingbird_mill.webp", "Hummingbird Mill printed label"],
  ["18_print_dragon_qi_bags.webp", "Dragon Qi Bags printed label"],
  ["19_badge_racing.webp", "Racing embroidered badge"],
  ["20_badge_migali.webp", "Migali Industries woven patches"],
  ["21_badge_asheville.webp", "Asheville embroidered patch"],
  ["22_badge_born_raised_outdoors.webp", "Born and Raised Outdoors patch"],
  ["23_badge_infinite_vision.webp", "Infinite Vision woven badges"],
  ["24_badge_wellness.webp", "Wellness woven patch"],
];

const categoryLabelSamples = [
  ["/images/label-category-assets/Woven%20Labels/Centre-fold-e1791200257220.jpg", "Centre-fold woven label"],
  ["/images/label-category-assets/Woven%20Labels/heat-cut-e1791200601168.jpg", "Heat-cut woven label"],
  ["/images/label-category-assets/Woven%20Labels/Laser-cut-e1791200706598.jpg", "Laser-cut woven label"],
  ["/images/label-category-assets/Woven%20Labels/woven-damask-label-22.jpg", "Woven damask label sample"],
  ["/images/label-category-assets/Woven%20Labels/woven-damask-label-31.jpg", "Woven damask label detail"],
  ["/images/label-category-assets/Woven%20Labels/damask-flower1.jpg", "Floral damask woven label"],
  ["/images/label-category-assets/Satin%20Label/Satin-Woven-Labels1.jpg", "Satin woven label samples"],
  ["/images/label-category-assets/Satin%20Label/woven-black-satin-label-3.jpg", "Black satin woven label"],
  ["/images/label-category-assets/Satin%20Label/woven-satin-white-32.jpg", "White satin woven label"],
  ["/images/label-category-assets/Satin%20Label/woven-satin-black-white.jpg", "Black and white satin labels"],
  ["/images/label-category-assets/Satin%20Label/woven-satin-black-label2.jpg", "Black satin label detail"],
  ["/images/label-category-assets/Satin%20Label/Satin-woven-label-fine-yarns.jpg", "Fine-yarn satin woven label"],
  ["/images/label-category-assets/Satin%20Label/Satin-quality-for-woven-garment-labels.jpg", "Satin quality garment labels"],
  ["/images/label-category-assets/Toffin%20Care%20Label/Wash-Care-Labels.jpg", "Wash-care label"],
  ["/images/label-category-assets/Toffin%20Care%20Label/Care-Labels.jpg", "Garment care labels"],
  ["/images/label-category-assets/Toffin%20Care%20Label/Care-Label-Symbols.jpg", "Care label symbols"],
  ["/images/label-category-assets/Toffin%20Care%20Label/Woven-white-cotton-labels-e1398014478108.jpg", "White cotton care labels"],
  ["/images/label-category-assets/Toffin%20Care%20Label/Size-main-taffeta-label1.jpg", "Taffeta size label"],
  ["/images/label-category-assets/Toffin%20Care%20Label/Cream-ground-taffeta-label1.jpg", "Cream taffeta care label"],
  ["/images/label-category-assets/Canvas%20Label/Canvas-printed-labels1.jpg", "Printed canvas label"],
  ["/images/label-category-assets/Canvas%20Label/Cotton-Canvas-Tags.jpg", "Cotton canvas tags"],
  ["/images/label-category-assets/Twill%20Label/Sustainable-Cotton-Clothing-Labels.jpg", "Sustainable cotton clothing labels"],
  ["/images/label-category-assets/Twill%20Label/Branding-Clothing-Labels.jpg", "Twill clothing brand labels"],
  ["/images/label-category-assets/Twill%20Label/Cotton-Designer-Labels1.jpg", "Cotton designer labels"],
  ["/images/label-category-assets/Hang%20Tags/Hangtag-31.jpg", "Custom garment hang tags"],
];
const allLabelSamples = [
  ...labelSamples.map(([image, alt], index) => ({
    src: `/images/lables-optimized/${image}`,
    alt,
    category: index < 8 ? "Woven" : index < 14 ? "Satin" : index < 18 ? "Care" : "Woven",
  })),
  ...categoryLabelSamples.map(([src, alt]) => ({
    src,
    alt,
    category: src.includes("Centre-fold") ? "Tapes/Laces"
      : src.includes("Woven%20Labels") ? "Woven"
        : src.includes("Satin%20Label") ? "Satin"
          : src.includes("Toffin%20Care%20Label") ? "Care"
            : src.includes("Canvas%20Label") ? "Canvas"
              : src.includes("Twill%20Label") ? "Twill" : "Hang Tags",
  })),
  { src: "/images/print.jpg", alt: "Printed label sample for the Tyvek category", category: "Tyvek" },
];
const labelSampleCategories = ["All", "Woven", "Tapes/Laces", "Satin", "Care", "Tyvek", "Canvas", "Twill", "Hang Tags"];

const categoryArchiveSamples = allLabelSamples.slice(labelSamples.length);
const labelCategories = [
  { id: "woven", sampleCategory: "Woven", title: "Woven Labels", intro: "Durable Swiss jacquard weaves with rich detail and colour." },
  { id: "tapes-laces", sampleCategory: "Tapes/Laces", title: "Woven Tapes/Laces", intro: "Woven trims and tapes for distinctive garment details." },
  { id: "satin", sampleCategory: "Satin", title: "Satin Label", intro: "Soft, smooth satin with a clean, refined finish." },
  { id: "care", sampleCategory: "Care", title: "Toffin Care Label", intro: "Clear care and garment information, made to last." },
  { id: "tyvek", sampleCategory: "Tyvek", title: "Tyvek Label", intro: "Lightweight, durable labels for product details." },
  { id: "canvas", sampleCategory: "Canvas", title: "Canvas Label", intro: "Textured labels with a sturdy, natural look." },
  { id: "twill", sampleCategory: "Twill", title: "Twill Label", intro: "A diagonal weave with a smooth, premium finish." },
  { id: "hang-tags", sampleCategory: "Hang Tags", title: "Hang Tags", intro: "Branded tags that complete your product presentation." },
].map((category) => ({
  ...category,
  items: categoryArchiveSamples
    .filter((sample) => sample.category === category.sampleCategory)
    .map(({ src, alt }) => [src, alt]),
}));
const sceneLabels = labelCategories.flatMap((category) => category.items.map(([src, alt]) => ({ src, name: alt })));

const processSteps = [
  { label: "Design", Icon: Monitor },
  { label: "Sampling", Icon: FlaskConical },
  { label: "Yarn & dyeing", Icon: Sparkles },
  { label: "Weaving", Icon: Layers3 },
  { label: "Cut & fold", Icon: Scissors },
  { label: "Quality & dispatch", Icon: Truck },
];

function SiteNavigation({ navigation, onNavigate, isNavigationActive }) {
  return (
    <header className="site-header labels-page-header">
      <a className="brand-mark" href="/" aria-label="Hsons home" onClick={(event) => onNavigate(event, { href: "/" })}>
        <img src="/images/hsons-green-printing-logo-transparent.png" alt="Hsons Label & Printing Industries" />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => <a key={item.label} href={item.href.startsWith("/") ? item.href : `/${item.href}`} className={isNavigationActive(item) ? "active" : undefined} aria-current={isNavigationActive(item) ? "page" : undefined} onClick={(event) => onNavigate(event, item)}>{item.label}</a>)}
      </nav>
      <details className="mobile-menu">
        <summary className="mobile-menu-toggle" aria-label="Open menu"><Menu aria-hidden="true" /></summary>
        <nav className="mobile-menu-panel" aria-label="Mobile navigation">
          {navigation.map((item) => <a key={item.label} href={item.href.startsWith("/") ? item.href : `/${item.href}`} className={isNavigationActive(item) ? "active" : undefined} aria-current={isNavigationActive(item) ? "page" : undefined} onClick={(event) => onNavigate(event, item)}>{item.label}</a>)}
          <a className="mobile-menu-cta" href="/contact#enquiry" onClick={(event) => onNavigate(event, { href: "/contact#enquiry" })}>Request a Sample <ArrowRight aria-hidden="true" /></a>
        </nav>
      </details>
      <Button asChild size="sm" className="sample-button header-sample">
        <a href="/contact#enquiry" aria-label="Request a sample" onClick={(event) => onNavigate(event, { href: "/contact#enquiry" })}><span className="header-sample-text">Request a Sample</span><ArrowRight aria-hidden="true" /></a>
      </Button>
    </header>
  );
}

function SiteFooter({ onNavigate }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-main">
          <section className="footer-brand-column" aria-label="Hsons">
            <a className="footer-brand" href="/" aria-label="Hsons home" onClick={(event) => onNavigate(event, { href: "/" })}>
              <img src="/images/hsons-green-printing-logo-transparent.png" alt="Hsons Label & Printing Industries" />
            </a>
            <p className="footer-tagline">Premium garment and home textile<br />accessories <span>since 1985.</span></p>
            <div className="footer-certifications"><span>OEKO-TEX</span><span>GRS</span><span>ISO 9001</span></div>
          </section>

          <nav className="footer-quick-links" aria-label="Quick links">
            <h3>Quick links</h3>
            {navigation.map((item) => <a key={item.label} href={item.href} onClick={(event) => onNavigate(event, item)}>{item.label}</a>)}
          </nav>

          <section className="footer-visit-column">
            <h3>Visit us</h3>
            <div className="footer-address"><span className="footer-address-icon"><MapPin aria-hidden="true" /></span><p><strong>Factory</strong><br />Plot# 4003, Ashrafabad, near Millat Chowk, Sheikhupura Road, Faisalabad</p></div>
            <div className="footer-address"><span className="footer-address-icon"><Factory aria-hidden="true" /></span><p><strong>Karachi office</strong><br />C-175 Block A, North Nazimabad, Karachi</p></div>
          </section>

          <section className="footer-talk-column">
            <h3>Talk to us</h3>
            <div className="footer-contact-person"><span>Contact person</span><strong>Usman Hameed</strong><a href="tel:+923007226681">+92-300-7226681</a></div>
            <div className="footer-contact-list">
              <a href="tel:+92418787278">041-8787278</a><span>/</span><a href="tel:+92418787378">041-8787378</a>
              <a href="mailto:info@hsonslabel.com">info@hsonslabel.com</a>
              <a href="mailto:hsonslabel@gmail.com">hsonslabel@gmail.com</a>
              <a href="https://www.hsonslabel.com" target="_blank" rel="noreferrer">www.hsonslabel.com</a>
            </div>
          </section>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">&copy; 2026 Hsons Label &amp; Printing Industries</div>
          <p className="footer-bottom-tagline">Labels that carry your name.</p>
          <div className="footer-socials" aria-label="Contact shortcuts">
            <a href="mailto:info@hsonslabel.com" aria-label="Email Hsons"><Mail aria-hidden="true" /></a>
            <a href="tel:+923007226681" aria-label="Call Hsons"><Phone aria-hidden="true" /></a>
            <a href="https://wa.me/923007226681" target="_blank" rel="noreferrer" aria-label="Chat with Hsons on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 3.2a12.7 12.7 0 0 0-10.9 19.2L3.5 28.5l6.3-1.6A12.8 12.8 0 1 0 16 3.2Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M12.1 9.7c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.3s1.4 3.8 1.6 4.1c.2.3 2.7 4.3 6.6 5.8 3.3 1.3 4 .9 4.7.8.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5s-2.2-1.1-2.6-1.2c-.3-.1-.6-.2-.8.2-.2.3-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.8-2.2-2-2.5-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.6.1-.3 0-.5 0-.7-.1-.2-.8-2-1.1-2.7Z" fill="currentColor"/></svg></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SiteGate({ children, introPlaying, introRevealed, onIntroDone, pageLoading = false }) {
  const siteClass = [
    "hsi-site-content",
    introPlaying ? "hsi-site-content--hidden" : "",
    introRevealed ? "hsi-site-content--revealed" : "",
  ].filter(Boolean).join(" ");

  return (
    <>
      <div className={siteClass} inert={introPlaying ? true : undefined} aria-hidden={introPlaying ? "true" : undefined}>
        {children}
      </div>
      {introPlaying && <Intro onDone={onIntroDone} />}
      {pageLoading && <div className="page-transition-loader" role="status" aria-live="polite" aria-label="Loading page">
        <span className="page-transition-loader__ring"><img src="/images/hsons-green-printing-logo-transparent.png" alt="HSONS" /></span>
        <span className="page-transition-loader__text">Loading</span>
      </div>}
    </>
  );
}

function App() {
  const { unlocked, muted, toggleMute, unlock, play, playFromGesture } = useAudio();
  const getRouteSection = (path) => path === "/labels" ? "labels-page" : path === "/about" ? "about-page" : path === "/quality" ? "quality-page" : path === "/certifications" ? "certifications-page" : path === "/brands" ? "brands-page" : path === "/contact" ? "contact-page" : path === "/machinery" ? "machinery-page" : path === "/green-energies" ? "green-energies-page" : "home";
  const initialPathRef = useRef(window.location.pathname);
  const pageLoadingTimerRef = useRef(null);
  const [activeSection, setActiveSection] = useState(() => getRouteSection(window.location.pathname));
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [pageLoading, setPageLoading] = useState(false);
  const [labelsLoading, setLabelsLoading] = useState(false);
  const [heroTitleChars, setHeroTitleChars] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [introPlaying, setIntroPlaying] = useState(() => {
    if (window.location.pathname !== "/" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (!INTRO_ONCE_PER_SESSION) return true;
    try { return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== "1"; } catch { return true; }
  });
  const [introRevealed, setIntroRevealed] = useState(false);
  const [labelsFeatureVisible, setLabelsFeatureVisible] = useState(false);
  const [qualityProcessVisible, setQualityProcessVisible] = useState(false);
  const [weavingVisible, setWeavingVisible] = useState(false);
  const [productCardsVisible, setProductCardsVisible] = useState(false);
  const [labelSamplesVisible, setLabelSamplesVisible] = useState(false);
  const [labelBenefitsVisible, setLabelBenefitsVisible] = useState(false);
  const [trustSectionVisible, setTrustSectionVisible] = useState(false);
  const [labelsStatValues, setLabelsStatValues] = useState([0, 0, 0, 0]);
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const [activeBrandTagId, setActiveBrandTagId] = useState(null);
  const [selectedLabelCategory, setSelectedLabelCategory] = useState("All");
  const [selectedLabelSample, setSelectedLabelSample] = useState(null);
  const heroVideoRef = useRef(null);
  const activeBrandTimerRef = useRef(null);
  const lastBrandChimeAtRef = useRef(new Map());
  const labelsFeatureRef = useRef(null);
  const activeSectionLockRef = useRef(null);

  const showPageLoader = (duration = 700) => {
    if (pageLoadingTimerRef.current) window.clearTimeout(pageLoadingTimerRef.current);
    setPageLoading(true);
    pageLoadingTimerRef.current = window.setTimeout(() => {
      setPageLoading(false);
      pageLoadingTimerRef.current = null;
    }, duration);
  };
  const labelSampleCloseRef = useRef(null);
  const labelSampleTriggerRef = useRef(null);
  const displayedLabelSamples = selectedLabelCategory === "All"
    ? allLabelSamples
    : allLabelSamples.filter((sample) => sample.category === selectedLabelCategory);

  const finishIntro = useCallback(() => {
    setIntroPlaying(false);
    setIntroRevealed(true);
  }, []);

  useEffect(() => () => {
    if (activeBrandTimerRef.current) window.clearTimeout(activeBrandTimerRef.current);
  }, []);

  useEffect(() => {
    if (!selectedLabelSample) return undefined;
    const previousOverflow = document.body.style.overflow;
    const returnFocusTo = labelSampleTriggerRef.current ?? document.activeElement;
    document.body.style.overflow = "hidden";
    labelSampleCloseRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedLabelSample(null);
      } else if (event.key === "Tab") {
        event.preventDefault();
        labelSampleCloseRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (returnFocusTo instanceof HTMLElement) returnFocusTo.focus();
      labelSampleTriggerRef.current = null;
    };
  }, [selectedLabelSample]);

  const playTagChime = useCallback((brand, fromGesture = false) => {
    if (muted) return false;
    const now = performance.now();
    const lastPlayedAt = lastBrandChimeAtRef.current.get(brand.id);
    if (lastPlayedAt !== undefined && now - lastPlayedAt < 150) return false;
    const started = (fromGesture ? playFromGesture : play)("brand-chime", { frequency: brand.chime });
    if (started) lastBrandChimeAtRef.current.set(brand.id, now);
    return started;
  }, [muted, play, playFromGesture]);

  const activateBrandTag = useCallback((brand, { gesture = false } = {}) => {
    setActiveBrandTagId(brand.id);
    if (activeBrandTimerRef.current) window.clearTimeout(activeBrandTimerRef.current);
    activeBrandTimerRef.current = window.setTimeout(() => {
      setActiveBrandTagId((activeId) => activeId === brand.id ? null : activeId);
    }, 1200);
    if (gesture && !muted) playTagChime(brand, true);
    else if (unlocked) playTagChime(brand);
  }, [muted, playTagChime, unlocked]);

  const deactivateBrandTag = useCallback((id) => {
    setActiveBrandTagId((activeId) => activeId === id ? null : activeId);
    if (activeBrandTimerRef.current) window.clearTimeout(activeBrandTimerRef.current);
    activeBrandTimerRef.current = null;
  }, []);

  useLayoutEffect(() => {
    if (introPlaying) return;
    document.documentElement.classList.remove("hsi-intro-pending");
    document.getElementById("hsi-prepaint")?.remove();
  }, [introPlaying]);

  useEffect(() => {
    if (introStartedThisDocument) return;
    introStartedThisDocument = true;
    if (initialPathRef.current === "/" && introPlaying && INTRO_ONCE_PER_SESSION) {
      try { window.sessionStorage.setItem(INTRO_SESSION_KEY, "1"); } catch { /* Storage is optional. */ }
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion && introPlaying) finishIntro();
  }, [finishIntro, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (!introRevealed) return undefined;
    const timer = window.setTimeout(() => setIntroRevealed(false), 500);
    return () => window.clearTimeout(timer);
  }, [introRevealed]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying || !window.location.hash) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    const updatePath = () => {
      showPageLoader(700);
      setCurrentPath(window.location.pathname);
      setActiveSection(getRouteSection(window.location.pathname));
    };
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  useEffect(() => () => {
    if (pageLoadingTimerRef.current) window.clearTimeout(pageLoadingTimerRef.current);
  }, []);

  useEffect(() => {
    if (currentPath !== "/labels" && currentPath !== "/quality" && currentPath !== "/certifications") return undefined;
    const selector = currentPath === "/labels" ? ".label-reveal" : currentPath === "/quality" ? ".quality-reveal" : ".cert-reveal";
    const cards = [...document.querySelectorAll(selector)];
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [currentPath, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying) return undefined;
    const section = document.querySelector(".quality-section");
    if (!section) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setQualityProcessVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setQualityProcessVisible(true);
      observer.disconnect();
    }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying) return undefined;
    const section = document.querySelector(".weaving-section");
    if (!section) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setWeavingVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setWeavingVisible(true);
      observer.disconnect();
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying) return undefined;
    const grid = document.querySelector(".product-grid");
    if (!grid) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setProductCardsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setProductCardsVisible(true);
      observer.disconnect();
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    observer.observe(grid);
    return () => observer.disconnect();
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying) return undefined;
    const gallery = document.querySelector(".label-samples");
    if (!gallery) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setLabelSamplesVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLabelSamplesVisible(true);
      observer.disconnect();
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying) return undefined;
    const benefits = document.querySelector(".label-benefits");
    if (!benefits) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setLabelBenefitsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLabelBenefitsVisible(true);
      observer.disconnect();
    }, { threshold: 0.2, rootMargin: "0px 0px -5% 0px" });
    observer.observe(benefits);
    return () => observer.disconnect();
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/" || introPlaying) return undefined;
    const section = document.querySelector(".trust-section");
    if (!section) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setTrustSectionVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setTrustSectionVisible(true);
      observer.disconnect();
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, [currentPath, introPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (currentPath !== "/") {
      setActiveSection(getRouteSection(currentPath));
      return undefined;
    }
    const targets = navigation
      .filter(({ href }) => href.startsWith("#"))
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
  }, [currentPath]);

  function handleNavigationClick(event, item) {
    const mobileMenu = event.currentTarget.closest(".mobile-menu");
    if (mobileMenu) mobileMenu.open = false;

    if (item.href.startsWith("/")) {
      event.preventDefault();
      const destination = new URL(item.href, window.location.origin);
      const destinationPath = destination.pathname;
      if (currentPath === destinationPath) {
        if (destination.hash) document.querySelector(destination.hash)?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        else {
          if (window.location.hash) window.history.replaceState({}, "", destinationPath);
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
        return;
      }
      showPageLoader(destinationPath === "/labels" && !prefersReducedMotion ? 1100 : prefersReducedMotion ? 350 : 700);
      if (destinationPath === "/labels") {
        setActiveSection("labels-page");
        const finishNavigation = () => {
          window.history.pushState({}, "", `${destinationPath}${destination.hash}`);
          setCurrentPath(destinationPath);
          setLabelsLoading(false);
          window.scrollTo(0, 0);
        };
        if (prefersReducedMotion) {
          finishNavigation();
        } else {
          setLabelsLoading(true);
          window.setTimeout(finishNavigation, 900);
        }
      } else {
        window.history.pushState({}, "", `${destinationPath}${destination.hash}`);
        setCurrentPath(destinationPath);
        setActiveSection(getRouteSection(destinationPath));
        window.scrollTo(0, 0);
        if (destination.hash) window.setTimeout(() => document.querySelector(destination.hash)?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" }), 0);
      }
      return;
    }

    if (currentPath !== "/" && item.href.startsWith("#")) {
      event.preventDefault();
      window.location.href = `/${item.href}`;
      return;
    }

    activeSectionLockRef.current = item.href.slice(1);
    setActiveSection(item.href.slice(1));
  }

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (currentPath === "/labels") return undefined;
    const section = labelsFeatureRef.current;
    if (!section) return undefined;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setLabelsFeatureVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLabelsFeatureVisible(true);
      observer.disconnect();
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion, currentPath]);

  useEffect(() => {
    if (!labelsFeatureVisible) return undefined;
    const targets = [1985, 12, 3, 10];
    if (prefersReducedMotion) {
      setLabelsStatValues(targets);
      return undefined;
    }

    const duration = 1600;
    const startedAt = performance.now();
    let frameId;
    const countUp = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - ((1 - progress) ** 3);
      setLabelsStatValues(targets.map((target) => Math.round(target * easedProgress)));
      if (progress < 1) frameId = window.requestAnimationFrame(countUp);
    };

    frameId = window.requestAnimationFrame(countUp);
    return () => window.cancelAnimationFrame(frameId);
  }, [labelsFeatureVisible, prefersReducedMotion]);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (introPlaying || prefersReducedMotion) {
      video.pause();
      return;
    }

    video.play().then(() => setHeroVideoFailed(false)).catch(() => setHeroVideoFailed(true));
  }, [introPlaying, prefersReducedMotion, currentPath]);

  useEffect(() => {
    const titleLength = "Add value toyour brand".length;
    if (currentPath !== "/" || introPlaying) return undefined;
    if (prefersReducedMotion) {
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
  }, [currentPath, introPlaying, prefersReducedMotion]);

  const isNavigationActive = (item) => activeSection === (item.href === "/" ? "home" : item.href === "/labels" ? "labels-page" : item.href === "/about" ? "about-page" : item.href === "/quality" ? "quality-page" : item.href === "/certifications" ? "certifications-page" : item.href === "/brands" ? "brands-page" : item.href === "/contact" ? "contact-page" : item.href === "/machinery" ? "machinery-page" : item.href === "/green-energies" ? "green-energies-page" : item.href.slice(1));

  if (currentPath === "/about") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site about-page-shell"><AboutPage /></div>
      </SiteGate>
    );
  }

  if (currentPath === "/quality") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site quality-page-shell">
          <SiteNavigation navigation={navigation} onNavigate={handleNavigationClick} isNavigationActive={isNavigationActive} />
          <QualityPage />
          <SiteFooter onNavigate={handleNavigationClick} />
        </div>
      </SiteGate>
    );
  }

  if (currentPath === "/certifications") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site certifications-page-shell">
          <SiteNavigation navigation={navigation} onNavigate={handleNavigationClick} isNavigationActive={isNavigationActive} />
          <CertificationsPage />
          <SiteFooter onNavigate={handleNavigationClick} />
        </div>
      </SiteGate>
    );
  }

  if (currentPath === "/brands") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site brands-page-shell">
          <SiteNavigation navigation={navigation} onNavigate={handleNavigationClick} isNavigationActive={isNavigationActive} />
          <BrandsPage />
          <SiteFooter onNavigate={handleNavigationClick} />
        </div>
      </SiteGate>
    );
  }

  if (currentPath === "/contact") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site contact-page-shell">
          <SiteNavigation navigation={navigation} onNavigate={handleNavigationClick} isNavigationActive={isNavigationActive} />
          <ContactPage />
          <SiteFooter onNavigate={handleNavigationClick} />
        </div>
      </SiteGate>
    );
  }

  if (currentPath === "/machinery") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site machinery-page-shell">
          <SiteNavigation navigation={navigation} onNavigate={handleNavigationClick} isNavigationActive={isNavigationActive} />
          <MachineryPage />
          <SiteFooter onNavigate={handleNavigationClick} />
        </div>
      </SiteGate>
    );
  }

  if (currentPath === "/green-energies") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
        <div className="hs-site green-energies-page-shell">
          <SiteNavigation navigation={navigation} onNavigate={handleNavigationClick} isNavigationActive={isNavigationActive} />
          <GreenEnergiesPage />
          <SiteFooter onNavigate={handleNavigationClick} />
        </div>
      </SiteGate>
    );
  }

  if (currentPath === "/labels") {
    return (
      <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
      <div className="hs-site labels-page">
        <LabelScene labels={sceneLabels} />
        <header className="site-header labels-page-header">
          <a className="brand-mark" href="/" aria-label="Hsons home" onClick={(event) => handleNavigationClick(event, { href: "/" })}>
            <img src="/images/hsons-green-printing-logo-transparent.png" alt="Hsons Label & Printing Industries" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href.startsWith("/") ? item.href : `/${item.href}`} className={isNavigationActive(item) ? "active" : undefined} aria-current={isNavigationActive(item) ? "page" : undefined} onClick={(event) => handleNavigationClick(event, item)}>{item.label}</a>
            ))}
          </nav>
          <details className="mobile-menu">
            <summary className="mobile-menu-toggle" aria-label="Open menu"><Menu aria-hidden="true" /></summary>
            <nav className="mobile-menu-panel" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a key={item.label} href={item.href.startsWith("/") ? item.href : `/${item.href}`} className={isNavigationActive(item) ? "active" : undefined} aria-current={isNavigationActive(item) ? "page" : undefined} onClick={(event) => handleNavigationClick(event, item)}>{item.label}</a>
              ))}
              <a className="mobile-menu-cta" href="/contact#enquiry" onClick={(event) => handleNavigationClick(event, { href: "/contact#enquiry" })}>Request a Sample <ArrowRight aria-hidden="true" /></a>
            </nav>
          </details>
          <Button asChild size="sm" className="sample-button header-sample">
            <a href="/contact#enquiry" aria-label="Request a sample" onClick={(event) => handleNavigationClick(event, { href: "/contact#enquiry" })}><span className="header-sample-text">Request a Sample</span><ArrowRight aria-hidden="true" /></a>
          </Button>
        </header>

        <main className="labels-page-main">
          <section className="labels-page-intro">
            <div>
              <p className="labels-page-eyebrow">WOVEN • SATIN • PRINTED • BADGES</p>
              <h1>Labels made to carry <span>your name.</span></h1>
              <p>Explore Hsons woven labels, printed labels and badges, made with care in Faisalabad since 1985.</p>
              <Button asChild size="sm" className="button-lime"><a href="/contact#enquiry" onClick={(event) => handleNavigationClick(event, { href: "/contact#enquiry" })}>Request a sample <ArrowRight aria-hidden="true" /></a></Button>
            </div>
            <div className="labels-page-intro-gallery" aria-label="Rotating Hsons label collection">
              <div className="labels-page-label-orbit" aria-label="Select a label to preview">
                <div className="labels-page-label-orbit__track">
                  {sceneLabels.map((label, index) => {
                    const angle = `${(index * 360) / sceneLabels.length}deg`;
                    const radius = index % 2 === 0 ? "clamp(88px, 15vw, 138px)" : "clamp(62px, 10vw, 98px)";
                    return (
                      <div className="labels-page-label-orbit__slot" key={label.src} style={{ "--orbit-angle": angle, "--orbit-radius": radius }}>
                        <button
                          className="labels-page-label-orbit__button"
                          type="button"
                          style={{
                            "--orbit-angle": angle,
                            "--orbit-card-width": index % 2 === 0 ? "clamp(36px, 4vw, 54px)" : "clamp(32px, 3.1vw, 42px)",
                            "--orbit-card-height": index % 2 === 0 ? "clamp(48px, 5.3vw, 72px)" : "clamp(42px, 4.1vw, 56px)",
                          }}
                          aria-label={`Preview ${label.name}`}
                          onClick={(event) => {
                            labelSampleTriggerRef.current = event.currentTarget;
                            setSelectedLabelSample({ src: label.src, alt: label.name });
                          }}
                        >
                          <img src={label.src} alt="" loading="lazy" />
                        </button>
                      </div>
                    );
                  })}
                </div>
                <span className="labels-page-label-orbit__hint">Click any label to preview</span>
              </div>
            </div>
          </section>

          <section className="labels-page-catalog" id="labels">
            <div className="labels-list-heading">
              <p>THE COLLECTION</p>
              <h2>Find the right label for your brand.</h2>
              <span>Browse every design by label type.</span>
            </div>
            <nav className="label-category-index" aria-label="Label categories">
              {labelCategories.map((category, index) => <a href={`#${category.id}`} key={category.id}><span>{`0${index + 1}`}</span>{category.title}<ArrowRight aria-hidden="true" /></a>)}
            </nav>

            <div className="label-category-sections">
              {labelCategories.map((category, categoryIndex) => (
                <section className="label-category-section" id={category.id} key={category.id} aria-labelledby={`${category.id}-title`}>
                  <header className="label-category-heading label-reveal">
                    <span className="label-category-number">{`0${categoryIndex + 1}`}</span>
                    <div><p>LABEL CATEGORY</p><h2 id={`${category.id}-title`}>{category.title}</h2><span>{category.intro}</span></div>
                    <span className="label-category-count">{String(category.items.length).padStart(2, "0")} designs</span>
                  </header>
                  <div className="category-label-list">
                    {category.items.map(([image, alt], index) => {
                      const labelIndex = sceneLabels.findIndex((label) => label.src === image);
                      return (
                        <article className={`label-scroll-stage${labelIndex % 2 ? " label-scroll-stage--right" : ""}`} data-label-idx={labelIndex} key={image}>
                          <div className={`label-scroll-card label-reveal${labelIndex % 2 ? " label-scroll-card--reverse" : ""}`} style={{ "--ry": labelIndex % 2 ? "-18deg" : "18deg" }}>
                            <img src={image} alt={alt} loading="lazy" />
                            <span className="label-scroll-count">{String(index + 1).padStart(2, "0")} / {String(category.items.length).padStart(2, "0")}</span>
                            <p>{category.title.toUpperCase()} · Hsons COLLECTION</p>
                            <h3>{alt}</h3>
                            <span className="label-scroll-description">{category.intro}</span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </section>
        </main>

        <SiteFooter onNavigate={handleNavigationClick} />
        {selectedLabelSample && (
          <div className="label-sample-modal" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedLabelSample(null);
          }}>
            <div className="label-sample-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="label-sample-modal-title">
              <div className="label-sample-modal__header">
                <img src="/images/hsons-green-printing-logo-transparent.png" alt="Hsons Label & Printing Industries" />
                <button ref={labelSampleCloseRef} type="button" aria-label="Close label preview" onClick={() => setSelectedLabelSample(null)}>&times;</button>
              </div>
              <h2 id="label-sample-modal-title">{selectedLabelSample.alt}</h2>
              <div className="label-sample-modal__image-wrap"><img src={selectedLabelSample.src} alt={selectedLabelSample.alt} /></div>
            </div>
          </div>
        )}
      </div>
      </SiteGate>
    );
  }

  return (
    <SiteGate introPlaying={introPlaying} introRevealed={introRevealed} onIntroDone={finishIntro} pageLoading={pageLoading}>
    <div className="hs-site">
      {labelsLoading && <div className="labels-transition" role="status" aria-live="polite"><img src="/images/hsons-green-printing-logo-transparent.png" alt="" /><span>Preparing your labels</span><i /></div>}
      <div className="hero-shell">
      <header className="site-header">
        <a className="brand-mark" href="/" aria-label="Hsons home" onClick={(event) => handleNavigationClick(event, { href: "/" })}>
          <img src="/images/hsons-green-printing-logo-transparent.png" alt="Hsons Label & Printing Industries" />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={isNavigationActive(item) ? "active" : undefined}
              aria-current={isNavigationActive(item) ? "location" : undefined}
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
                className={isNavigationActive(item) ? "active" : undefined}
                aria-current={isNavigationActive(item) ? "location" : undefined}
                onClick={(event) => handleNavigationClick(event, item)}
              >
                {item.label}
              </a>
            ))}
            <a className="mobile-menu-cta" href="/contact#enquiry" onClick={(event) => handleNavigationClick(event, { href: "/contact#enquiry" })}>
              Request a Sample <ArrowRight aria-hidden="true" />
            </a>
          </nav>
        </details>

        <Button asChild size="sm" className="sample-button header-sample">
          <a href="/contact#enquiry" aria-label="Request a sample" onClick={(event) => handleNavigationClick(event, { href: "/contact#enquiry" })}>
            <span className="header-sample-text">Request a Sample</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </header>

      <div className="hero-image-stack">
        <video
          ref={heroVideoRef}
          className="hero-background-video"
          aria-hidden="true"
          autoPlay={!introPlaying && !prefersReducedMotion && !heroVideoFailed}
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hsons_presenter_poster.jpg"
          hidden={prefersReducedMotion || heroVideoFailed}
          onError={() => {
            heroVideoRef.current?.pause();
            setHeroVideoFailed(true);
          }}
          onPlaying={() => setHeroVideoFailed(false)}
        >
          <source src="/videos/hsons_presenter_landscape.webm" type="video/webm" />
          <source src="/videos/hsons_presenter_landscape.mp4" type="video/mp4" />
        </video>
        <div className="hero-hanging-tags" role="group" aria-label="Interactive hanging category tags">
          <div className="hero-hanging-rail" aria-hidden="true" />
          <div className="hero-hanging-rail hero-hanging-rail--second" aria-hidden="true" />
          <div className="hero-hanging-list">
            {heroHangingBrands.map((brand) => (
              <BrandTag
                key={brand.id}
                brand={brand}
                active={activeBrandTagId === brand.id}
                onActivate={activateBrandTag}
                onDeactivate={deactivateBrandTag}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="hero-shade" />

        <section className="hero-section" id="home" aria-labelledby="hero-title">
          {!introPlaying && activeSection === "home" && (
            <AudioToggle unlocked={unlocked} muted={muted} onMuteToggle={toggleMute} onUnlock={unlock} />
          )}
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
              companies by leading brands for premium garment and home textile accessories.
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

        <section className="label-ribbon" id="machinery" aria-label="Featured machinery" tabIndex={0}>
          <div className="label-ribbon-track">
            {[0, 1, 2, 3].map((copyIndex) => (
              <div className="label-ribbon-set" key={`set-${copyIndex}`} aria-hidden={copyIndex > 0}>
                {machines.map((machine) => (
                  <div className="label-ribbon-item" key={machine.crop}>
                    <div className="label-ribbon-photo-frame">
                      <img
                        className={`machine-ribbon-photo--${machine.crop}`}
                        src={machine.image}
                        alt={machine.alt}
                      />
                    </div>
                    <span className="label-ribbon-caption">{machine.label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section
          ref={labelsFeatureRef}
          className={`labels-feature${labelsFeatureVisible ? " labels-feature--visible" : ""}`}
          id="industries"
          aria-labelledby="labels-title"
        >
          <video
            className="labels-feature-photo"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/textile-gallery.webp"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/images/lablesvideo_landscape.mp4" type="video/mp4" />
          </video>
          <div className="labels-feature-shade" />
          <div className="labels-feature-content">
            <h2 id="labels-title">
              Labels that
              <br />
              carry <span>your name.</span>
            </h2>
            <p>
              Premium garment and home textile accessories, crafted on Swiss looms in Faisalabad
              for leading brands since 1985.
            </p>
            <div className="hero-actions">
              <Button asChild size="sm" className="button-lime">
                <a href="/contact#enquiry">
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
              <span><strong>{labelsStatValues[0]}</strong><small>established</small></span>
            </div>
            <div className="stat-item">
              <Palette aria-hidden="true" />
              <span><strong>{labelsStatValues[1]} colours</strong><small>per woven label</small></span>
            </div>
            <div className="stat-item">
              <Truck aria-hidden="true" />
              <span><strong>{labelsStatValues[2]} days</strong><small>rush delivery</small></span>
            </div>
            <div className="stat-item">
              <Clock3 aria-hidden="true" />
              <span><strong>{labelsStatValues[3]} days</strong><small>standard delivery</small></span>
            </div>
          </div>
        </section>

        <section className={`weaving-section${weavingVisible ? " is-visible" : ""}`} aria-labelledby="about-title">
          <div className="weaving-intro" id="about">
            <h2 id="about-title">
              Premium garment and home textile
              <br />
              accessories.
            </h2>
            <span className="section-rule" />
            <p>
              Hsons creates premium garment and home textile accessories with a commitment to
              quality, innovation and sustainability. We continuously upgrade our design,
              production and finishing equipment, and our experienced sales team supports you from
              the first idea to the finished product.
            </p>
          </div>
          <div className="textile-gallery-scene">
            <img
              className="textile-gallery-photo"
              src="/images/textile-gallery.webp"
              alt="Woven label texture, colorful thread spools, weaving loom and finished garment"
            />
          </div>
          <div className="product-heading" id="labels">
            <span />
            <h2>OUR LABELS</h2>
            <span />
            <p>Explore all eight categories from our collection.</p>
          </div>
          <div className={`product-grid${productCardsVisible ? " is-visible" : ""}`} id="products">
            <div className="product-track">
              {[0, 1].map((groupIndex) => (
                <div className="product-track-group" key={`product-group-${groupIndex}`} aria-hidden={groupIndex === 1}>
                  {products.map((product, index) => (
                    <article className="product-card" key={`${groupIndex}-${product.title}`} style={{ "--product-index": index }}>
                      <div className={`product-art product-art--${product.style}`}>
                        <span className="product-art-number">{`0${index + 1}`}</span>
                        <div className="product-art-samples">
                          <img src={product.image.src} alt={groupIndex === 1 ? "" : product.image.alt} />
                        </div>
                      </div>
                      <div className="product-card-copy">
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>
                        <ul className="product-features">
                          {product.features.map((feature) => <li key={feature}>{feature}</li>)}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <section className={`label-samples${labelSamplesVisible ? " is-visible" : ""}`} aria-labelledby="label-samples-title">
            <div className="label-samples-header">
              <div>
                <h3 id="label-samples-title">LABEL SAMPLES</h3>
                <p>Premium garment and home textile accessories.</p>
              </div>
              <div className="label-samples-filters" aria-label="Sample categories">
                {labelSampleCategories.map((category) => (
                  <button
                    className={selectedLabelCategory === category ? "is-active" : undefined}
                    key={category}
                    type="button"
                    aria-pressed={selectedLabelCategory === category}
                    onClick={() => setSelectedLabelCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div className="label-samples-grid" aria-live="polite">
              {displayedLabelSamples.map((sample, index) => (
                <button
                  className={`label-sample-tile${selectedLabelCategory === "All" && sample.category === "Tyvek" ? " label-sample-tile--featured" : ""}`}
                  key={sample.src}
                  type="button"
                  style={{ "--sample-index": index }}
                  aria-label={`View larger preview: ${sample.alt}`}
                  onClick={(event) => {
                    labelSampleTriggerRef.current = event.currentTarget;
                    setSelectedLabelSample(sample);
                  }}
                >
                  <img src={sample.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="label-samples-actions">
              <Button asChild size="sm" variant="outline" className="button-outline-light label-samples-button">
                <a href="/labels" onClick={(event) => handleNavigationClick(event, { href: "/labels" })}>View Labels <ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
          </section>
          <div className={`label-benefits${labelBenefitsVisible ? " is-visible" : ""}`} aria-label="Label options and materials">
            <div style={{ "--benefit-index": 0 }}><Palette aria-hidden="true" /><span><strong>Colours</strong><small>Up to 12 colours available.</small></span></div>
            <div style={{ "--benefit-index": 1 }}><Sparkles aria-hidden="true" /><span><strong>Metallic thread</strong><small>Gold or silver thread options.</small></span></div>
            <div style={{ "--benefit-index": 2 }}><Scissors aria-hidden="true" /><span><strong>Folds</strong><small>Straight, centre, end, mitre, hanger or roll.</small></span></div>
            <div style={{ "--benefit-index": 3 }}><BadgeCheck aria-hidden="true" /><span><strong>Yarn</strong><small>Imported polyester, Pantone-matched and AZO-free.</small></span></div>
          </div>
        </section>

        <section className={`quality-section${qualityProcessVisible ? " is-visible" : ""}`} id="quality" aria-labelledby="quality-title">
          <div className="quality-photo-wrap">
            <img
              className="quality-photo"
              src="/images/quality-inspection.webp"
              alt="Quality inspector carefully checking a woven label"
            />
            <span className="quality-photo-badge"><BadgeCheck aria-hidden="true" /> Checked by hand,<br />before dispatch</span>
          </div>
          <div className="quality-copy">
            <p className="quality-kicker">OUR PROCESS</p>
            <h2 id="quality-title">Quality control,<br /><em>our most important key.</em></h2>
            <a className="quality-learn-more" href="/quality" onClick={(event) => handleNavigationClick(event, { href: "/quality" })}>Learn more about our quality <ArrowRight aria-hidden="true" /></a>
          </div>
          <ol className="process-list">
            {processSteps.map(({ label, Icon }, index) => (
              <li key={label} style={{ "--process-index": index }}>
                <span className="process-icon"><Icon aria-hidden="true" /></span>
                <span className="process-number">{`0${index + 1}`}</span>
                <span className="process-label">{label}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={`trust-section${trustSectionVisible ? " is-visible" : ""}`} id="certifications" aria-label="Certifications and partners">
          <div className="certifications-block">
            <div className="cert-title">
              <h2>Certifications</h2>
              <span className="section-rule" />
            </div>
            <div className="certification-list">
              <article className="certification-card" style={{ "--trust-index": 0 }}>
                <span className="certification-mark"><img src="/images/oeko-tex-logo.png" alt="" /></span>
                <strong>OEKO-TEX Standard 100</strong><small>Tested for harmful substances</small>
              </article>
              <article className="certification-card" style={{ "--trust-index": 1 }}>
                <span className="certification-mark certification-mark--leaf"><Sparkles aria-hidden="true" /></span>
                <strong>OEKO-TEX Made in Green</strong><small>Sustainable production</small>
              </article>
              <article className="certification-card" style={{ "--trust-index": 2 }}>
                <span className="certification-mark certification-mark--recycle"><Globe aria-hidden="true" /></span>
                <strong>Global Recycled Standard</strong><small>Recycled content verified</small>
              </article>
              <article className="certification-card" style={{ "--trust-index": 3 }}>
                <span className="certification-mark certification-mark--iso"><img src="/images/bureau-veritas-logo.png" alt="" /></span>
                <strong>ISO 9001</strong><small>Certified by Bureau Veritas</small>
              </article>
              <article className="certification-card" style={{ "--trust-index": 4 }}>
                <span className="certification-mark"><BadgeCheck aria-hidden="true" /></span>
                <strong>OEKO-TEX Product Class 1</strong><small>Safe for baby articles</small>
              </article>
              <article className="certification-card" style={{ "--trust-index": 5 }}>
                <span className="certification-mark certification-mark--leaf"><Sparkles aria-hidden="true" /></span>
                <strong>Higg</strong><small>Sustainability assessment</small>
              </article>
            </div>
            <a className="certifications-view-all" href="/certifications" onClick={(event) => handleNavigationClick(event, { href: "/certifications" })}>View all certificates <ArrowRight aria-hidden="true" /></a>
          </div>
        </section>

      </main>

      <SiteFooter onNavigate={handleNavigationClick} />
      {selectedLabelSample && (
        <div
          className="label-sample-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedLabelSample(null);
          }}
        >
          <div className="label-sample-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="label-sample-modal-title">
            <div className="label-sample-modal__header">
              <img src="/images/hsons-green-printing-logo-transparent.png" alt="Hsons Label & Printing Industries" />
              <button ref={labelSampleCloseRef} type="button" aria-label="Close label preview" onClick={() => setSelectedLabelSample(null)}>&times;</button>
            </div>
            <h2 id="label-sample-modal-title">{selectedLabelSample.alt}</h2>
            <div className="label-sample-modal__image-wrap">
              <img src={selectedLabelSample.src} alt={selectedLabelSample.alt} />
            </div>
          </div>
        </div>
      )}
    </div>
    </SiteGate>
  );
}
createRoot(document.getElementById('root')).render(<AudioProvider><App /></AudioProvider>);




