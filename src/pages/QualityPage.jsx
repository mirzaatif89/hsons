import React from "react";

const iconPaths = {
  ArrowRight: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  BadgeCheck: <><path d="m12 3 2.2 1.6 2.7.2.2 2.7L19 10l-1.7 2.3-.2 2.7-2.7.2L12 17l-2.3-1.8-2.7-.2-.2-2.7L5 10l1.8-2.3.2-2.7 2.7-.2L12 3Z"/><path d="m9.2 10.2 1.8 1.8 3.8-3.8"/></>,
  Check: <path d="m5 12 4 4L19 6"/>,
  Droplet: <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/>,
  Flask: <><path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3"/><path d="M8 15h8"/></>,
  Heart: <path d="M20.8 8.8c0 4.5-8.8 10-8.8 10s-8.8-5.5-8.8-10A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.8 2.3Z"/>,
  Layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  Leaf: <><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-8 8-16Z"/><path d="M5 20c3-5 6-8 12-11"/></>,
  Menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  Monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
  Palette: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 2 2 0 0 1 1.7-3.1H18a3 3 0 0 0 3-3C21 6.9 16.9 3 12 3Z"/><path d="M7.5 10h.01M10 7.5h.01M14 7.5h.01M16.5 10h.01"/></>,
  Recycle: <><path d="m7 7 2-3 3 1M17 7l3 2-1 3M15 19l-3 2-3-2"/><path d="m9 4 2 4-4 1m10-2-2 4 4 1m-7 7 2-4-4-1"/></>,
  Scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.2 8.2 12.3 12.3M14 14l-5.8-5.8M8.2 15.8 12 12m2-2 6.5-6.5"/></>,
  Shield: <><path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></>,
  Sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/></>,
  Truck: <><path d="M3 6h12v11H3zM15 10h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="2"/><circle cx="18.5" cy="19" r="2"/></>,
};

function QualityIcon({ name, ...props }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{iconPaths[name]}</svg>;
}

const promises = [
  { icon: "Palette", title: "Pantone matching", description: "Your brand colour, matched." },
  { icon: "Layers", title: "Imported yarn", description: "100% polyester yarn." },
  { icon: "Droplet", title: "Colour-fast", description: "Colour-fastness standards." },
  { icon: "Shield", title: "Final inspection", description: "Every batch checked." },
];

const steps = [
  { icon: "Monitor", title: "Design", description: "Your artwork is prepared for the loom on Swiss label design software.", checks: ["Artwork and colours confirmed", "Label size and fold style agreed"] },
  { icon: "Flask", title: "Sampling", description: "A sample is made first, so you can approve it before the full run.", checks: ["Colour and detail checked against your artwork", "Approved by you before production"] },
  { icon: "Sparkles", title: "Yarn & dyeing", description: "Imported 100% polyester yarn, dyed to your Pantone colour.", checks: ["Pantone matching", "Colour-fastness standards"] },
  { icon: "Layers", title: "Weaving", description: "Woven on Swiss jacquard looms for sharp detail and a reversible pattern.", checks: ["Up to 12 colours on damask labels", "Gold or silver metallic thread"] },
  { icon: "Scissors", title: "Cut & fold", description: "Cut and folded to your style with clean, sealed edges.", checks: ["Straight, centre, end, mitre / hanger fold or roll", "Laser cut or ultrasonic cut edges"] },
  { icon: "Truck", title: "Quality & dispatch", description: "The final check. Labels are inspected by hand before they are packed and sent.", checks: ["Hand inspection of each batch", "Packed and dispatched to you"], featured: true },
];

const machines = [
  { src: "/images/loom.webp", alt: "Swiss Müller jacquard loom weaving fabric", title: "Müller jacquard loom" },
  { src: "/images/warping-machine.webp", alt: "Warping machine prepared for textile production", title: "Warping machine" },
  { src: "/images/cut-fold-machine.webp", alt: "Machine cutting and folding woven labels", title: "Cut & fold machine" },
  { src: "/images/laser-cutter.webp", alt: "Laser cutter used to finish textile labels", title: "Laser cutter" },
];

const certificates = [
  { title: "OEKO-TEX Standard 100", description: "Tested for harmful substances.", image: "/images/oeko-tex-logo.png", alt: "OEKO-TEX Standard 100 logo" },
  { title: "OEKO-TEX Made in Green", description: "Made in sustainable, responsible production.", icon: "Leaf" },
  { title: "Global Recycled Standard", description: "Recycled content, independently verified.", icon: "Recycle" },
  { title: "ISO 9001", description: "Quality management, certified by Bureau Veritas.", image: "/images/bureau-veritas-logo.png", alt: "Bureau Veritas certification mark" },
];

function SectionHeading({ children, subtitle, id }) {
  return <div className="quality-section-heading quality-reveal"><span aria-hidden="true"/><div><h2 id={id}>{children}</h2>{subtitle && <p>{subtitle}</p>}</div><span aria-hidden="true"/></div>;
}

export default function QualityPage() {
  return (
    <main className="quality-page">
      <section className="quality-hero">
        <div className="quality-hero-inner">
          <div className="quality-hero-copy quality-reveal">
            <p className="quality-eyebrow">QUALITY</p>
            <h1>Quality control,<em>our most important key.</em></h1>
            <span className="quality-rule" aria-hidden="true"/>
            <p className="quality-intro">From the first sketch to the last box, every label passes through checks. Quality is not one step at the end. It is built into all six.</p>
            <div className="quality-hero-actions">
              <a className="quality-button quality-button--mint" href="/contact#enquiry">Request a sample <QualityIcon name="ArrowRight" /></a>
              <a className="quality-button quality-button--outline" href="#certs">See certifications</a>
            </div>
          </div>
          <div className="quality-hero-photo quality-reveal">
            <img src="/images/quality-inspection.webp" alt="Quality inspector carefully checking a woven label by hand" />
            <div className="quality-photo-badge"><QualityIcon name="Shield"/><strong>Checked by hand,<br/>before dispatch</strong></div>
          </div>
        </div>
      </section>

      <div className="quality-promise-wrap">
        <div className="quality-promise quality-reveal">
          {promises.map(({ icon, title, description }) => <article className="quality-promise-item" key={title}><span className="quality-promise-icon"><QualityIcon name={icon}/></span><div><h2>{title}</h2><p>{description}</p></div></article>)}
        </div>
      </div>

      <section className="quality-steps-section quality-content-width" aria-labelledby="quality-steps-title">
        <SectionHeading id="quality-steps-title" subtitle="Quality is checked at every stage, not only at the end.">SIX STEPS TO A PERFECT LABEL</SectionHeading>
        <div className="quality-steps-grid">
          {steps.map(({ icon, title, description, checks, featured }, index) => <article className={`quality-step-card quality-reveal${featured ? " quality-step-card--featured" : ""}`} key={title}>
            <div className="quality-step-top"><span className="quality-step-icon"><QualityIcon name={icon}/></span><span className="quality-step-number">{String(index + 1).padStart(2, "0")}</span></div>
            <h3>{title}</h3><p>{description}</p>
            <ul>{checks.map((check) => <li key={check}><QualityIcon name="Check"/>{check}</li>)}</ul>
          </article>)}
        </div>
      </section>

      <section className="quality-machines-section quality-content-width" aria-labelledby="quality-machines-title">
        <div className="quality-machines-heading quality-reveal"><h2 id="quality-machines-title">Built on <em>Swiss machines.</em></h2><p>Good labels start with good machines. Our looms and finishing equipment are upgraded continuously.</p></div>
        <div className="quality-machine-grid">{machines.map((machine) => <article className="quality-machine-card quality-reveal" key={machine.title}><img src={machine.src} alt={machine.alt} loading="lazy"/><h3>{machine.title}</h3></article>)}</div>
      </section>

      <section className="quality-certifications-section quality-content-width" id="certs" aria-labelledby="quality-certs-title">
        <SectionHeading id="quality-certs-title" subtitle="Safe enough for baby clothes, and checked by independent bodies.">CERTIFIED YOU CAN TRUST</SectionHeading>
        <div className="quality-cert-grid">
          {certificates.map(({ title, description, image, alt, icon }) => <article className="quality-cert-card quality-reveal" key={title}><span className="quality-cert-mark">{image ? <img src={image} alt={alt} loading="lazy"/> : <QualityIcon name={icon}/>}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <article className="quality-cert-card quality-cert-card--featured quality-reveal"><span className="quality-cert-mark"><QualityIcon name="Heart"/></span><h3>OEKO-TEX Product Class 1</h3><p>Suitable for baby articles.</p></article>
      </section>

      <section className="quality-cta quality-content-width quality-reveal"><div><h2>See the quality for yourself.</h2><p>Request a sample and check our work in your own hands.</p></div><a className="quality-button quality-button--mint" href="/contact#enquiry">Request a sample <QualityIcon name="ArrowRight" /></a></section>
    </main>
  );
}
