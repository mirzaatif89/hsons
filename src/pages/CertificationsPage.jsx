import React, { useEffect, useState } from "react";

export const certificateRecords = [
  {
    id: "standard100",
    certificateNumber: "25.HPK.74155",
    issuer: "Hohenstein Laboratories, Germany",
    validUntil: "31 March 2027",
    productClass: "I (baby articles), Annex 6",
    scope: "Woven labels of 100% polyester (white and disperse yarn-dyed), printed labels on 100% polyester satin tape, polyamide taffeta tape, and twill tapes, laces and cords of 100% polyester.",
    imagePath: "/images/certificates/oeko-standard-100.jpeg",
    logoPath: "/images/oeko-tex-logo.png",
    title: "OEKO-TEX® Standard 100",
  },
  {
    id: "iso9001",
    certificateNumber: "PK004309",
    issuer: "Bureau Veritas Certification",
    issuedDate: "20 September 2024",
    expires: "19 September 2027",
    scope: "Manufacturing of woven labels, woven tapes and woven twill tapes.",
    imagePath: "/images/certificates/iso9001-certificate.png",
    logoPath: "/images/bureau-veritas-logo.png",
    title: "ISO 9001:2015",
  },
];

const iconPaths = {
  ArrowUpRight: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
  BadgeCheck: <><path d="m12 3 2.2 1.6 2.7.2.2 2.7L19 10l-1.7 2.3-.2 2.7-2.7.2L12 17l-2.3-1.8-2.7-.2-.2-2.7L5 10l1.8-2.3.2-2.7 2.7-.2L12 3Z"/><path d="m9.2 10.2 1.8 1.8 3.8-3.8"/></>,
  Clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  File: <><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v6h5M9 14h6m-6 3h6"/></>,
  Heart: <path d="M20.8 8.8c0 4.5-8.8 10-8.8 10s-8.8-5.5-8.8-10A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.8 2.3Z"/>,
  Leaf: <><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-8 8-16Z"/><path d="M5 20c3-5 6-8 12-11"/></>,
  Recycle: <><path d="m7 7 2-3 3 1M17 7l3 2-1 3M15 19l-3 2-3-2"/><path d="m9 4 2 4-4 1m10-2-2 4 4 1m-7 7 2-4-4-1"/></>,
  Shield: <><path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></>,
};

function CertIcon({ name, ...props }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{iconPaths[name]}</svg>;
}

function CertificateTable({ rows, dark = false }) {
  return <dl className={`certificate-table${dark ? " certificate-table--dark" : ""}`}>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

function ValidChip() {
  return <span className="cert-valid-chip"><CertIcon name="BadgeCheck"/>Valid</span>;
}

export default function CertificationsPage() {
  const standard = certificateRecords[0];
  const iso = certificateRecords[1];
  const [previewCertificate, setPreviewCertificate] = useState(null);
  const [previewZoom, setPreviewZoom] = useState(1);

  useEffect(() => {
    if (!previewCertificate) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setPreviewCertificate(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewCertificate]);

  const openCertificatePreview = (certificate) => {
    setPreviewZoom(2.5);
    setPreviewCertificate(certificate);
  };

  return (
    <main className="certifications-page">
      <section className="certifications-hero">
        <div className="certifications-hero-inner">
          <div className="certifications-hero-copy cert-reveal">
            <p className="cert-eyebrow">CERTIFICATIONS</p>
            <h1>Safe enough for<em>baby clothes.</em></h1>
            <span className="cert-rule" aria-hidden="true"/>
            <p>Our labels are tested and certified by independent bodies. Every certificate below is real, current, and can be checked with the issuer.</p>
          </div>
          <div className="certifications-hero-logos cert-reveal">
            <span><img src="/images/oeko-tex-logo.png" alt="OEKO-TEX certification logo"/></span>
            <span><img src="/images/bureau-veritas-logo.png" alt="Bureau Veritas certification logo"/></span>
          </div>
        </div>
      </section>

      <div className="cert-glance-wrap">
        <div className="cert-glance cert-reveal">
          <article><p>OEKO-TEX STANDARD 100</p><strong>Valid until {standard.validUntil}</strong></article>
          <article><p>ISO 9001:2015</p><strong>Valid until {iso.expires}</strong></article>
          <article><p>PRODUCT CLASS</p><strong>Class I, baby articles</strong></article>
          <article><p>ISSUED BY</p><strong>Hohenstein &amp; Bureau Veritas</strong></article>
        </div>
      </div>

      <section className="cert-standard-detail cert-content-width" aria-labelledby="cert-standard-title">
        <div className="cert-image-stage cert-image-stage--standard cert-reveal"><button className="cert-image-zoom-trigger" type="button" onClick={() => openCertificatePreview(standard)} aria-label="Open OEKO-TEX certificate for a closer view"><img src={standard.imagePath} alt="OEKO-TEX Standard 100 certificate for Hsons Label and Printing Industries" loading="lazy"/></button><span aria-hidden="true"/></div>
        <div className="cert-detail-copy cert-reveal">
          <div className="cert-detail-meta"><img src={standard.logoPath} alt="OEKO-TEX logo"/><ValidChip/></div>
          <h2 id="cert-standard-title">{standard.title}</h2>
          <p className="cert-detail-intro">Independently tested and certified free of harmful substances. This includes <strong>Product Class I</strong>, the strictest class, made for baby and toddler articles.</p>
          <CertificateTable rows={[
            ["Certificate no.", standard.certificateNumber],
            ["Issued by", standard.issuer],
            ["Valid until", standard.validUntil],
            ["Product class", standard.productClass],
            ["Scope", standard.scope],
          ]}/>
          <button className="cert-view-button" type="button" onClick={() => openCertificatePreview(standard)}>View full certificate <CertIcon name="ArrowUpRight"/></button>
        </div>
      </section>

      <section className="cert-iso-panel cert-content-width" aria-labelledby="cert-iso-title">
        <div className="cert-iso-copy cert-reveal">
          <div className="cert-detail-meta"><span className="cert-logo-chip"><img src={iso.logoPath} alt="Bureau Veritas logo"/></span><ValidChip/></div>
          <h2 id="cert-iso-title">{iso.title}</h2>
          <p className="cert-detail-intro">Our quality management system is audited and certified by Bureau Veritas, with UKAS accreditation. It covers how we plan, make and check every order.</p>
          <CertificateTable dark rows={[
            ["Certificate no.", iso.certificateNumber],
            ["Certified by", iso.issuer],
            ["Issued", iso.issuedDate],
            ["Expires", iso.expires],
            ["Scope", iso.scope],
          ]}/>
          <button className="cert-view-button cert-view-button--mint" type="button" onClick={() => openCertificatePreview(iso)}>View full certificate <CertIcon name="ArrowUpRight"/></button>
        </div>
        <div className="cert-iso-image cert-reveal"><button className="cert-image-zoom-trigger" type="button" onClick={() => openCertificatePreview(iso)} aria-label="Open ISO 9001 certificate for a closer view"><img src={iso.imagePath} alt="Bureau Veritas ISO 9001:2015 certificate for Hsons Label and Printing Industries" loading="lazy"/></button></div>
      </section>

      <section className="cert-all-section cert-content-width" aria-labelledby="cert-all-title">
        <div className="cert-section-heading cert-reveal"><span aria-hidden="true"/><h2 id="cert-all-title">ALL OUR CERTIFICATIONS</h2><span aria-hidden="true"/></div>
        <div className="cert-all-grid">
          <article className="cert-all-card cert-reveal"><span className="cert-all-icon"><img src="/images/oeko-tex-logo.png" alt="OEKO-TEX logo" loading="lazy"/></span><h3>OEKO-TEX Standard 100</h3><p>Tested for harmful substances.</p><small>Certificate on file</small></article>
          <article className="cert-all-card cert-reveal"><span className="cert-all-icon"><CertIcon name="Heart"/></span><h3>OEKO-TEX Product Class 1</h3><p>Safe even for baby and toddler items.</p><small>Part of Standard 100</small></article>
          <article className="cert-all-card cert-reveal"><span className="cert-all-icon cert-all-icon--bureau"><img src="/images/bureau-veritas-logo.png" alt="Bureau Veritas logo" loading="lazy"/></span><h3>ISO 9001:2015</h3><p>Quality management system.</p><small>Certificate on file</small></article>
          <article className="cert-all-card cert-all-card--pending cert-reveal"><span className="cert-all-icon"><CertIcon name="Leaf"/></span><h3>OEKO-TEX Made in Green</h3><p>Sustainable, responsible production.</p><small>Certificate to be added</small></article>
          <article className="cert-all-card cert-all-card--pending cert-reveal"><span className="cert-all-icon"><CertIcon name="Recycle"/></span><h3>Global Recycled Standard</h3><p>Recycled content, independently verified.</p><small>Certificate to be added</small></article>
        </div>
      </section>

      <section className="cert-info-grid cert-content-width" aria-label="Certification information">
        <article className="cert-info-card cert-reveal"><span><CertIcon name="Shield"/></span><h2>Safe for skin</h2><p>Tested for harmful substances, so the label next to a baby's skin is safe too.</p></article>
        <article className="cert-info-card cert-reveal"><span><CertIcon name="Clock"/></span><h2>Current and checkable</h2><p>Each certificate shows its number and expiry date. You can confirm them with the issuing body.</p></article>
        <article className="cert-info-card cert-reveal"><span><CertIcon name="File"/></span><h2>Need a copy?</h2><p>Buyers often ask for certificates in an audit. Contact us and we will send the documents you need.</p></article>
      </section>

      <section className="cert-cta cert-content-width cert-reveal"><div><h2>Need our certificates for an audit?</h2><p>Call Usman Hameed on +92-300-7226681 or send an enquiry.</p></div><a href="/contact#enquiry" className="cert-cta-button">Send an enquiry <CertIcon name="ArrowUpRight"/></a></section>

      {previewCertificate && (
        <div className="cert-preview-overlay" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setPreviewCertificate(null);
        }}>
          <section className="cert-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="cert-preview-title">
            <header className="cert-preview-header">
              <div><p>FULL CERTIFICATE</p><h2 id="cert-preview-title">{previewCertificate.title}</h2></div>
              <button type="button" onClick={() => setPreviewCertificate(null)} aria-label="Close certificate preview">&times;</button>
            </header>
            <div className="cert-preview-controls" aria-label="Certificate zoom controls">
              <button type="button" onClick={() => setPreviewZoom((zoom) => Math.max(1, +(zoom - 0.25).toFixed(2)))} aria-label="Zoom out" disabled={previewZoom <= 1}>−</button>
              <span>{Math.round(previewZoom * 100)}%</span>
              <button type="button" onClick={() => setPreviewZoom((zoom) => Math.min(3, +(zoom + 0.25).toFixed(2)))} aria-label="Zoom in" disabled={previewZoom >= 3}>+</button>
              <button type="button" onClick={() => setPreviewZoom(1)}>Fit</button>
              <a href={previewCertificate.imagePath} target="_blank" rel="noopener noreferrer">Open original</a>
            </div>
            <div className="cert-preview-viewport">
              <img
                src={previewCertificate.imagePath}
                alt={previewCertificate.title + " certificate, zoom " + Math.round(previewZoom * 100) + " percent"}
                style={{ height: (previewZoom * 100) + "%" }}
              />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
