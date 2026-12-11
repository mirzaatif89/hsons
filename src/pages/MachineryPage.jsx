import React, { useEffect, useRef, useState } from "react";

const machines = [
  { name: "Müller jacquard loom", image: "/images/loom.webp", video: "/videos/machine-loom.webm", alt: "Müller jacquard loom weaving labels" },
  { name: "Warping machine", image: "/images/warping-machine.webp", video: "/videos/machine-warping.webm", alt: "Warping machine preparing yarn for label production" },
  { name: "Cut & fold machine", image: "/images/cut-fold-machine.webp", video: "/videos/machine-cut-fold.webm", alt: "Machine cutting and folding woven labels" },
  { name: "Laser cutter", image: "/images/laser-cutter.webp", video: "/videos/machine-laser-cutter.webm", alt: "Laser cutter making clean label edges" },
  { name: "Roll form machine", image: "/images/roll-form-machine.webp", alt: "Roll form machine used in label finishing" },
];

export default function MachineryPage() {
  const pageRef = useRef(null);
  const videoRefs = useRef({});
  const [activeSoundMachine, setActiveSoundMachine] = useState(null);

  const toggleMachineSound = (machineName) => {
    const nextActive = activeSoundMachine === machineName ? null : machineName;
    Object.entries(videoRefs.current).forEach(([name, video]) => {
      if (video) video.muted = name !== nextActive;
    });
    setActiveSoundMachine(nextActive);
  };

  useEffect(() => {
    const elements = [...(pageRef.current?.querySelectorAll(".machinery-reveal") ?? [])];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="machinery-page" ref={pageRef}>
      <section className="machinery-page-hero machinery-reveal">
        <p className="machinery-page-kicker">OUR MACHINERY</p>
        <h1>Swiss machines.<br /><em>Made for every detail.</em></h1>
        <span className="machinery-page-rule" />
        <p className="machinery-page-intro">
          See the looms and finishing equipment behind our woven labels, tapes and badges.
          Our machinery helps us deliver clear detail and consistent quality from first sample to final order.
        </p>
      </section>
      <div className="machinery-page-showcase">
        <aside className="machinery-page-sidecopy machinery-reveal" aria-label="Our machinery capabilities">
          <p className="machinery-page-sidecopy-kicker">CRAFTED IN EVERY THREAD</p>
          <h2>Precision you can see.<br /><em>Quality you can feel.</em></h2>
          <p className="machinery-page-sidecopy-body">
            From carefully aligned yarn to the final clean fold, every step is supported by machinery chosen for accuracy and consistency.
          </p>
          <div className="machinery-page-sidecopy-fact">
            <span>01</span>
            <p><strong>Made for fine detail</strong><br />Clear patterns, neat edges and dependable finishes.</p>
          </div>
          <div className="machinery-page-sidecopy-fact">
            <span>02</span>
            <p><strong>Ready for your design</strong><br />Flexible production for labels, tapes and badges.</p>
          </div>
          <a className="machinery-page-sidecopy-link" href="/contact#enquiry">Plan your next label <span aria-hidden="true">&rarr;</span></a>
        </aside>
        <section className="machinery-page-gallery" aria-label="H&Sons factory machinery">
          {machines.map((machine, index) => (
            <article className="machinery-page-card machinery-reveal" key={machine.name} style={{ "--machine-index": index }}>
              <div className="machinery-page-image">
                {machine.video ? (
                  <video
                    ref={(element) => { videoRefs.current[machine.name] = element; }}
                    aria-label={machine.alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={machine.image}
                  >
                    <source src={machine.video} type="video/webm" />
                    Your browser does not support embedded video.
                  </video>
                ) : (
                  <img src={machine.image} alt={machine.alt} loading={index > 1 ? "lazy" : "eager"} />
                )}
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="machinery-page-caption">
                <h2>{machine.name}</h2>
                {machine.video && (
                  <button
                    className={activeSoundMachine === machine.name ? "machinery-volume-button is-on" : "machinery-volume-button"}
                    type="button"
                    aria-label={activeSoundMachine === machine.name ? "Mute " + machine.name + " video" : "Turn on sound for " + machine.name + " video"}
                    aria-pressed={activeSoundMachine === machine.name}
                    onClick={() => toggleMachineSound(machine.name)}
                    title={activeSoundMachine === machine.name ? "Mute video" : "Turn video sound on"}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                      {activeSoundMachine === machine.name ? <><path d="M15 9a4 4 0 0 1 0 6"/><path d="M18 6a8 8 0 0 1 0 12"/></> : <path d="m16 9 5 6m0-6-5 6"/>}
                    </svg>
                  </button>
                )}
              </div>
            </article>
          ))}
        </section>
      </div>
      <section className="machinery-page-note machinery-reveal">
        <h2>Precision through every stage.</h2>
        <p>From weaving and yarn preparation to cutting and folding, each machine supports a careful production process.</p>
        <a href="/contact#enquiry">Discuss your label project <span aria-hidden="true">→</span></a>
      </section>
    </main>
  );
}
