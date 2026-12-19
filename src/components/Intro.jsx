import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { introLines, introStamp } from "../data/introCopy.js";
import { useAudio } from "../audio/AudioProvider.jsx";

export const INTRO_ONCE_PER_SESSION = false;

const CARDS = ["WOVEN LABELS", "WOVEN TAPES/LACES", "SATIN LABEL", "TOFFIN CARE LABEL", "TYVEK LABEL", "CANVAS LABEL", "TWILL LABEL", "HANG TAGS"];
const SLOTS = [
  { x: 50, y: 6, rotate: 0, scale: 1, opacity: 1, tone: "gold" },
  { x: 27, y: 27, rotate: 0, scale: 1, opacity: 1, tone: "secondary" },
  { x: 73, y: 27, rotate: 0, scale: 1, opacity: 1, tone: "primary" },
  { x: -5, y: 44, rotate: -4, scale: 0.7, opacity: 0.5, tone: "secondary" },
  { x: 50, y: 48, rotate: 0, scale: 1, opacity: 1, tone: "primary" },
  { x: 93, y: 48, rotate: 0, scale: 1, opacity: 1, tone: "secondary" },
  { x: 73, y: 69, rotate: 0, scale: 1, opacity: 1, tone: "primary" },
  { x: 50, y: 90, rotate: 0, scale: 1, opacity: 1, tone: "secondary" },
];
const T = 30;
const HOLD = 1100;
const dur = (text) => text.length * T + HOLD;
const STEPS = [dur(introLines[0] ?? ""), dur(introLines[1] ?? ""), dur(introLines[2] ?? ""), dur(introStamp), CARDS.length * 160 + 900, 750, 900];
const COUNT_MS = STEPS.slice(0, 5).reduce((total, stepDuration) => total + stepDuration, 0);

const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

function bell(index, play) {
  const frequency = NOTES[index % NOTES.length] ?? 660;
  play("intro-bell", { frequency });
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
  const { unlocked, muted, unlock, play, toggleMute } = useAudio();
  const [step, setStep] = useState(0);
  const [year, setYear] = useState(1985);
  const stopCounter = useRef(false);
  const skipButtonRef = useRef(null);
  const soundTimers = useRef(new Set());
  const playedSoundSteps = useRef(new Set());
  const unlockBellPlayed = useRef(false);

  useLayoutEffect(() => {
    document.body.classList.add("hsi-scroll-locked");
    document.documentElement.classList.remove("hsi-intro-pending");
    document.getElementById("hsi-prepaint")?.remove();
    skipButtonRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.classList.remove("hsi-scroll-locked");
      soundTimers.current.forEach((timer) => window.clearTimeout(timer));
      soundTimers.current.clear();
    };
  }, []);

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
    if (!unlocked || muted || unlockBellPlayed.current) return;
    unlockBellPlayed.current = true;
    play("intro-bell", { frequency: NOTES[0] });
  }, [muted, play, unlocked]);

  useEffect(() => {
    if (step === 4 && !playedSoundSteps.current.has("cards")) {
      playedSoundSteps.current.add("cards");
      if (!unlocked || muted) return;
      ORDER.forEach((_, index) => {
        const timer = window.setTimeout(() => {
          soundTimers.current.delete(timer);
          bell(index, play);
        }, index * 160);
        soundTimers.current.add(timer);
      });
    }
    if (step >= 5 && step <= 6 && !playedSoundSteps.current.has("blast")) {
      playedSoundSteps.current.add("blast");
      if (!unlocked || muted) return;
      [0, 2, 4, 1, 5, 3].forEach((note, index) => {
        const timer = window.setTimeout(() => {
          soundTimers.current.delete(timer);
          bell(note, play);
        }, step === 5 ? index * 220 + Math.random() * 120 : index * 120);
        soundTimers.current.add(timer);
      });
    }
  }, [muted, play, step, unlocked]);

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

  const skip = async () => {
    soundTimers.current.forEach((timer) => window.clearTimeout(timer));
    soundTimers.current.clear();
    const didUnlock = await unlock();
    if (didUnlock && !muted && !unlockBellPlayed.current) {
      unlockBellPlayed.current = true;
      play("intro-bell", { frequency: NOTES[0] });
    }
    setStep(7);
    onDone();
  };

  const toggleIntroSound = () => {
    if (!unlocked && !muted) void unlock();
    else toggleMute();
  };

  if (step >= 7) return null;

  return (
      <div className={`hsi-root hsi-overlay${step >= 6 ? " hsi-out" : ""}`} role="dialog" aria-modal="true" aria-label="Hsons brand introduction">
      <div className="hsi-topline">
        <span><span className="hsi-gold">{year}</span> / 2026</span>
        <span className="hsi-muted">HSONS · EST. 1985</span>
      </div>
      <button type="button" className="hsi-sound" onClick={toggleIntroSound} data-enabled={!muted} aria-pressed={!muted} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4V5Z"/>{!muted && <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>}{muted && <path d="m16 9 5 6m0-6-5 6"/>}</svg>
        <span className="hsi-sound-label">{muted ? "Sound off" : "Sound on"}</span>
        <span className="hsi-sound-short">{muted ? "Off" : "On"}</span>
      </button>
      {step < 3 && <TypeLine key={step} text={introLines[step] ?? ""} className="hsi-line hsi-line--intro" />}
      {step === 3 && <TypeLine key="stamp" text={introStamp} className="hsi-line hsi-line--stamp" />}
      {step >= 4 && (
        <div className="hsi-card-field">
          {CARDS.map((word, index) => {
            const slot = SLOTS[index % SLOTS.length];
            const style = {
              "--hsi-k": index,
              "--hsi-slot-rotate": `${slot.rotate}deg`,
              "--hsi-slot-scale": slot.scale,
              "--hsi-slot-opacity": slot.opacity,
              left: `${slot.x}%`,
              top: `${slot.y}%`,
              "--hsi-bx": `${(slot.x - 50) * 1.5}vw`,
              "--hsi-by": `${(slot.y - 50) * 1.5}vh`,
              "--hsi-br": `${(index % 2 ? 1 : -1) * (90 + index * 25)}deg`,
            };
            const colorClass = `hsi-card--${slot.tone}`;
            return (
              <div key={word} className="hsi-card-position" style={style}>
                <div className={`hsi-card-motion${step >= 5 ? " hsi-tag-fly" : " hsi-tag-pop"}`}>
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
