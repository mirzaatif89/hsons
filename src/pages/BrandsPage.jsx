import React, { useCallback, useEffect, useRef, useState } from "react";
import { brands } from "../data/brands.js";

const industryNames = ["Garments", "Denim", "Towels", "Bed sheets", "Judo, karate & uniforms"];
const GROUP_SIZE = 3;

function BrandsIcon({ name, ...props }) {
  const paths = {
    ArrowLeft: <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
    ArrowRight: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    ShieldCheck: <><path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></>,
  };
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export default function BrandsPage() {
  const trackRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const [canGoPrev, setCanGoPrev] = useState(false);
  const [canGoNext, setCanGoNext] = useState(brands.length > 1);
  const paused = hovered || focused;
  const dotCount = Math.max(1, Math.ceil(brands.length / GROUP_SIZE));

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const getMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const card = track.querySelector(".brands-card");
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 22;
    const step = (card?.getBoundingClientRect().width || 270) + gap;
    return { track, step, max: Math.max(0, track.scrollWidth - track.clientWidth) };
  }, []);

  const scrollTo = useCallback((left) => {
    const metrics = getMetrics();
    if (!metrics) return;
    metrics.track.scrollTo({ left: Math.max(0, Math.min(left, metrics.max)), behavior: reducedMotion ? "auto" : "smooth" });
  }, [getMetrics, reducedMotion]);

  const handleScroll = useCallback(() => {
    const metrics = getMetrics();
    if (!metrics || dotCount < 2 || metrics.max === 0) {
      setActiveDot(0);
      setCanGoPrev(false);
      setCanGoNext(false);
      return;
    }
    const progress = metrics.track.scrollLeft / metrics.max;
    setActiveDot(Math.max(0, Math.min(dotCount - 1, Math.round(progress * (dotCount - 1)))));
    setCanGoPrev(metrics.track.scrollLeft > 2);
    setCanGoNext(metrics.track.scrollLeft < metrics.max - 2);
  }, [dotCount, getMetrics]);

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [handleScroll]);

  const scrollByCard = useCallback((direction) => {
    const metrics = getMetrics();
    if (!metrics) return;
    scrollTo(metrics.track.scrollLeft + metrics.step * direction);
  }, [getMetrics, scrollTo]);

  useEffect(() => {
    if (reducedMotion || paused || brands.length < 2) return undefined;
    const timer = window.setInterval(() => {
      const metrics = getMetrics();
      if (!metrics || metrics.max === 0) return;
      const next = metrics.track.scrollLeft + metrics.step;
      scrollTo(next >= metrics.max - 4 ? 0 : next);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [getMetrics, paused, reducedMotion, scrollTo]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(-1);
    }
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  };

  return (
    <main className="brands-page">
      {brands.length > 0 && <section className="brands-slider-section" id="brands" aria-labelledby="brands-title">
        <div className="brands-slider-inner">
          <div className="brands-heading-row">
            <div className="brands-heading-copy">
              <p className="brands-eyebrow">OUR CLIENTS</p>
              <h1 id="brands-title">Brands we have<em>worked with.</em></h1>
            </div>
            <div className="brands-slider-controls">
              <p>Since 1985, brands have trusted us to weave their identity into every garment.</p>
              <div className="brands-arrow-group">
                <button type="button" aria-label="Previous brands" disabled={!canGoPrev} onClick={() => scrollByCard(-1)}><BrandsIcon name="ArrowLeft"/></button>
                <button type="button" aria-label="Next brands" disabled={!canGoNext} onClick={() => scrollByCard(1)}><BrandsIcon name="ArrowRight"/></button>
              </div>
            </div>
          </div>

          <>
            <div className="brands-track-bleed">
              <div
                className="brands-track"
                ref={trackRef}
                tabIndex={0}
                aria-label="Brands we have worked with. Scroll horizontally to browse."
                onScroll={handleScroll}
                onKeyDown={handleKeyDown}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={() => setFocused(true)}
                onBlur={handleBlur}
              >
                {brands.map((brand) => <article className="brands-card" key={brand.name}>
                  <div className="brands-card-image"><img src={brand.image} alt={`${brand.name} ${brand.type}`} loading="lazy"/></div>
                  <div className="brands-card-copy"><h2>{brand.name}</h2><span>{brand.type}</span></div>
                </article>)}
              </div>
            </div>
            <div className="brands-dots" aria-label="Brand slider pages">
              {Array.from({ length: dotCount }, (_, index) => <button key={index} type="button" className={index === activeDot ? "active" : undefined} aria-label={`Go to brand group ${index + 1}`} aria-current={index === activeDot ? "true" : undefined} onClick={() => {
                const metrics = getMetrics();
                if (metrics) scrollTo(Math.min(index * GROUP_SIZE * metrics.step, metrics.max));
              }}/>) }
            </div>
          </>
        </div>
      </section>}

      <section className="brands-industries" aria-labelledby="brands-industries-title">
        <div className="brands-industries-inner">
          <h2 id="brands-industries-title">INDUSTRIES WE SERVE</h2>
          <ul>{industryNames.map((industry) => <li key={industry}>{industry}</li>)}</ul>
        </div>
      </section>

      {brands.length === 0 && <section className="brands-empty-wrap">
        <div className="brands-empty-state">
          <span className="brands-empty-icon"><BrandsIcon name="ShieldCheck"/></span>
          <div><h2>Trusted by brands since 1985.</h2><p>Want your brand here? Send us your design and we will weave it.</p></div>
          <a href="/contact#enquiry">Start your label <BrandsIcon name="ArrowRight"/></a>
        </div>
      </section>}
    </main>
  );
}
