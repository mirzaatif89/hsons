import React from "react";

const focusAreas = [
  {
    number: "01",
    title: "Use energy thoughtfully",
    description: "Look for practical ways to use energy more efficiently across textile production.",
  },
  {
    number: "02",
    title: "Explore renewable options",
    description: "Consider renewable energy solutions that can support the needs of modern manufacturing.",
  },
  {
    number: "03",
    title: "Plan for lasting progress",
    description: "Make responsible choices part of how the business grows and serves its partners.",
  },
];

export default function GreenEnergiesPage() {
  return (
    <main className="green-energies-page">
      <section className="green-energy-hero" aria-labelledby="green-energy-title">
        <div className="green-energy-hero-copy">
          <p className="green-energy-eyebrow">A MORE RESPONSIBLE FUTURE</p>
          <h2 id="green-energy-title">Green energies.<br /><em>Thoughtful progress.</em></h2>
          <p>
            The green energy development in label companies involves the certification and promotion
            of eco-friendly products and services. Companies like Green Vision Energy and Instaenergy
            are examples of label companies that focus on providing sustainable solutions. Green Label
            certification is a key aspect of this development, as it ensures that products meet high
            environmental standards and promotes responsible energy production and consumption.
          </p>
          <a className="green-energy-hero-link" href="#green-energy-focus">Explore our focus <span aria-hidden="true">↓</span></a>
        </div>
        <div className="green-energy-hero-image">
          <img src="/images/modern-green-manufacturing-banner.webp" alt="Modern textile manufacturing floor" />
          <span>GREEN ENERGIES <i>·</i> Hsons</span>
        </div>
      </section>

      <section className="green-energy-focus" id="green-energy-focus" aria-labelledby="green-energy-focus-title">
        <div className="green-energy-section-heading">
          <p className="green-energy-eyebrow">OUR DIRECTION</p>
          <h2 id="green-energy-focus-title">Better choices, <em>step by step.</em></h2>
          <p>Our focus is on practical ideas that can help make production more energy-aware over time.</p>
        </div>
        <div className="green-energy-focus-grid">
          {focusAreas.map((area) => (
            <article className="green-energy-focus-card" key={area.number}>
              <span>{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="green-energy-contact">
        <div>
          <p className="green-energy-eyebrow">MOVING FORWARD</p>
          <h2>Good work looks ahead.</h2>
          <p>Talk with us about Hsons, our manufacturing approach and the choices shaping our next steps.</p>
        </div>
        <a href="/contact#enquiry">Get in touch <span aria-hidden="true">→</span></a>
      </section>
    </main>
  );
}
