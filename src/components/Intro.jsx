import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { introLines, introStamp } from "../data/introCopy.js";

export const INTRO_ONCE_PER_SESSION = false;

const CARDS = ["DAMASK", "SATIN", "HD PRINT", "BADGES", "HSONS", "OEKO-TEX\u00ae", "SWISS LOOM", "SINCE 1985", "FAISALABAD"];
const POS = [[0, -2], [-1, -1], [1, -1], [-2, 0], [0, 0], [2, 0], [-1, 1], [1, 1], [0, 2]];
const ORDER = [4, 1, 7, 0, 5, 2, 8, 3, 6];
const T = 30;
const HOLD = 1100;
const dur = (text) => text.length * T + HOLD;
const STEPS = [dur(introLines[0] ?? ""), dur(introLines[1] ?? ""), dur(introLines[2] ?? ""), dur(introStamp), CARDS.length * 160 + 900, 750, 900];
const COUNT_MS = STEPS.slice(0, 5).reduce((total, stepDuration) => total + stepDuration, 0);

let audioContext = null;
const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

function bell(index, oscillators) {
  try {
    audioContext ??= new AudioContext();
    if (audioContext.state === "suspended") void audioContext.resume().catch(() => {});
    const frequency = NOTES[index % NOTES.length] ?? 660;
    const now = audioContext.currentTime;
    [1, 2.76, 5.4].forEach((multiple, partial) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency * multiple;
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.exponentialRampToValueAtTime(0.12 / (partial + 1), now + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 3 / (partial + 1));
      oscillator.connect(gain).connect(audioContext.destination);
      oscillators.add(oscillator);
      oscillator.addEventListener("ended", () => oscillators.delete(oscillator), { once: true });
      oscillator.start(now);
      oscillator.stop(now + 3.2);
    });
  } catch {
    // Audio is optional and may be blocked by the browser.
  }
}

function TypeLine({ text, className }) {
  const [characterCount, setCharacterCount] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setCharacterCount((count) => count >= text.length ? count : count + 1), T);
    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <p aria-label={text} className={`hsi-type-out ${className}`} style={{ "--hsi-out": `${dur(text) - 350}ms` }}>
      <span aria-hidden="true">{text.slice(0, characterCount)}</span>
      <span aria-hidden="true" className="hsi-type-caret" />
      <span aria-hidden="true" className="hsi-invisible">{text.slice(characterCount)}</span>
    </p>
  );
}

/** Reference A intro: typewriter lines, card pop with bells, card blast with chord + flash, then fade. */
export default function Intro({ onDone }) {
  const [step, setStep] = useState(0);
  const [year, setYear] = useState(1985);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const stopCounter = useRef(false);
  const skipButtonRef = useRef(null);
  const soundTimers = useRef(new Set());
  const oscillators = useRef(new Set());
  const playedSoundSteps = useRef(new Set());

  const enableSound = () => {
    try {
      audioContext ??= new AudioContext();
      if (audioContext.state === "suspended") {
        void audioContext.resume().then(() => setSoundEnabled(audioContext?.state === "running")).catch(() => {});
      } else {
        setSoundEnabled(audioContext.state === "running");
      }
    } catch {
      // Audio is optional and may be blocked by the browser.
    }
  };

  useLayoutEffect(() => {
    document.body.classList.add("hsi-scroll-locked");
    document.documentElement.classList.remove("hsi-intro-pending");
    document.getElementById("hsi-prepaint")?.remove();
    skipButtonRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.classList.remove("hsi-scroll-locked");
      soundTimers.current.forEach((timer) => window.clearTimeout(timer));
      soundTimers.current.clear();
      oscillators.current.clear();
    };
  }, []);

  useEffect(() => {
    const unlock = (event) => {
      if (event.key === "Escape" || event.target?.closest?.(".hsi-skip, .hsi-sound")) return;
      enableSound();
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [soundEnabled]);

  useEffect(() => {
    stopCounter.current = false;
    const startedAt = performance.now();
    let frame = 0;
    const tick = (now) => {
      if (stopCounter.current) return;
      const progress = Math.min(1, (now - startedAt) / COUNT_MS);
      setYear(Math.round(1985 + 41 * progress));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (step >= 5) {
      stopCounter.current = true;
      setYear(2026);
    }
    const duration = STEPS[step];
    if (duration === undefined) return undefined;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step === 6) onDone();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [step, onDone]);

  useEffect(() => {
    if (!soundEnabled) return;
    if (step === 4 && !playedSoundSteps.current.has("cards")) {
      playedSoundSteps.current.add("cards");
      ORDER.forEach((_, index) => {
        const timer = window.setTimeout(() => {
          soundTimers.current.delete(timer);
          bell(index, oscillators.current);
        }, index * 160);
        soundTimers.current.add(timer);
      });
    }
    if (step >= 5 && step <= 6 && !playedSoundSteps.current.has("blast")) {
      playedSoundSteps.current.add("blast");
      [0, 2, 4, 1, 5, 3].forEach((note, index) => {
        const timer = window.setTimeout(() => {
          soundTimers.current.delete(timer);
          bell(note, oscillators.current);
        }, step === 5 ? index * 220 + Math.random() * 120 : index * 120);
        soundTimers.current.add(timer);
      });
    }
  }, [soundEnabled, step]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (step < 5) {
        setStep(5);
      } else {
        setStep(7);
        onDone();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onDone, step]);

  const skip = () => {
    if (step < 5) {
      setStep(5);
    } else {
      setStep(7);
      onDone();
    }
  };

  if (step >= 7) return null;

  return (
      <div className={`hsi-root hsi-overlay${step >= 6 ? " hsi-out" : ""}`} role="dialog" aria-modal="true" aria-label="Hsons brand introduction">
      <div className="hsi-topline">
        <span><span className="hsi-gold">{year}</span> / 2026</span>
        <span className="hsi-muted">HSONS · EST. 1985</span>
      </div>
      <button type="button" className="hsi-sound" onClick={enableSound} data-enabled={soundEnabled} aria-label={soundEnabled ? "Bell sounds enabled" : "Enable bell sounds"}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>
          <span className="hsi-sound-label">{soundEnabled ? "Sound on" : "Enable sound"}</span>
          <span className="hsi-sound-short">{soundEnabled ? "On" : "Sound"}</span>
      </button>
      {step < 3 && <TypeLine key={step} text={introLines[step] ?? ""} className="hsi-line hsi-line--intro" />}
      {step === 3 && <TypeLine key="stamp" text={introStamp} className="hsi-line hsi-line--stamp" />}
      {step >= 4 && (
        <div className="hsi-card-field">
          {CARDS.map((word, index) => {
            const [x, y] = POS[index] ?? [0, 0];
            const orderIndex = ORDER.indexOf(index);
            const angle = x === 0 && y === 0 ? -90 : (Math.atan2(y, x) * 180) / Math.PI;
            const style = {
              "--hsi-k": orderIndex,
              "--hsi-bx": `${Math.cos((angle * Math.PI) / 180) * 75}vw`,
              "--hsi-by": `${Math.sin((angle * Math.PI) / 180) * 75}vh`,
              "--hsi-br": `${(index % 2 ? 1 : -1) * (90 + index * 25)}deg`,
            };
            const colorClass = word === "HSONS" ? "hsi-card--gold" : index % 2 ? "hsi-card--secondary" : "hsi-card--primary";
            return (
              <div key={word} className="hsi-card-position" style={{ left: `calc(${x} * var(--hsi-u))`, top: `calc(${y} * var(--hsi-u))` }}>
                <div className={`hsi-card-motion${step >= 5 ? " hsi-tag-fly" : " hsi-tag-pop"}`} style={style}>
                  <span className="hsi-card-index">{String(index + 1).padStart(2, "0")}.</span>
                  <span className={`hsi-card-word ${colorClass}`}>{word}</span>
                </div>
              </div>
            );
          })}
          {step === 5 && <span className="hsi-ring" />}
        </div>
      )}
      {step === 5 && <span className="hsi-flash" />}
      <button ref={skipButtonRef} type="button" onClick={skip} className="hsi-skip">[ Skip ]</button>
    </div>
  );
}
