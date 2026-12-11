import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const AudioContextValue = createContext(null);
// Start enabled after replacing the earlier sound controls; future manual
// mute choices are saved under the current preference key.
const MUTE_STORAGE_KEY = "hsons-audio-muted-v2";

const SOUND_PRESETS = {
  "brand-chime": { partials: [1, 2, 3], levels: [0.2, 0.09, 0.045], decay: 1.2 },
  "intro-bell": { partials: [1, 2.76, 5.4], levels: [0.12, 0.06, 0.04], decay: 1.4 },
};

export function AudioProvider({ children }) {
  const [unlocked, setUnlocked] = useState(false);
  const [muted, setMuted] = useState(() => {
    try { return window.localStorage.getItem(MUTE_STORAGE_KEY) === "true"; }
    catch { return false; }
  });
  const audioRef = useRef(null);
  const unlockedRef = useRef(false);
  const mutedRef = useRef(muted);
  const resumePromiseRef = useRef(null);
  const activeNodesRef = useRef(new Set());
  mutedRef.current = muted;

  const syncUnlockedState = useCallback(() => {
    const isRunning = audioRef.current?.state === "running";
    unlockedRef.current = isRunning;
    setUnlocked(isRunning);
  }, []);

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioRef.current || audioRef.current.state === "closed") {
      try {
        const context = new AudioContextClass();
        context.addEventListener("statechange", syncUnlockedState);
        audioRef.current = context;
      } catch {
        return null;
      }
    }
    return audioRef.current;
  }, [syncUnlockedState]);

  const unlock = useCallback(async ({ create = true } = {}) => {
    const context = audioRef.current || (create ? getAudioContext() : null);
    if (!context) return false;
    if (context.state === "running") {
      syncUnlockedState();
      return true;
    }
    if (resumePromiseRef.current) return resumePromiseRef.current;
    try {
      resumePromiseRef.current = context.resume()
      .then(() => {
        syncUnlockedState();
        return context.state === "running";
      })
      .catch(() => {
        syncUnlockedState();
        return false;
      })
      .finally(() => { resumePromiseRef.current = null; });
    } catch {
      syncUnlockedState();
      return false;
    }
    return resumePromiseRef.current;
  }, [getAudioContext, syncUnlockedState]);

  const stopSounds = useCallback(() => {
    activeNodesRef.current.forEach((oscillator) => {
      try { oscillator.stop(); } catch { /* It may already have stopped. */ }
    });
    activeNodesRef.current.clear();
  }, []);

  const scheduleSound = useCallback((context, name, frequency) => {
    const preset = SOUND_PRESETS[name];
    if (!context || !preset) return false;

    try {
      const now = context.currentTime;
      preset.partials.forEach((multiple, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency * multiple, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(preset.levels[index], now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + preset.decay);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.addEventListener("ended", () => {
          activeNodesRef.current.delete(oscillator);
          oscillator.disconnect();
          gain.disconnect();
        }, { once: true });
        activeNodesRef.current.add(oscillator);
        oscillator.start(now);
        oscillator.stop(now + preset.decay + 0.05);
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const play = useCallback((name, { frequency = 660 } = {}) => {
    const context = audioRef.current;
    if (mutedRef.current || !unlockedRef.current || !context || context.state !== "running") return false;
    return scheduleSound(context, name, frequency);
  }, [scheduleSound]);

  // Schedule the chime synchronously within the tap/click activation. This
  // matters on mobile Safari, which can reject audio started after an awaited
  // resume promise even when that promise was initiated by the same tap.
  const playFromGesture = useCallback((name, { frequency = 660 } = {}) => {
    if (mutedRef.current) return false;
    const context = getAudioContext();
    if (!context) return false;
    if (context.state !== "running") {
      try {
        const resumeResult = context.resume();
        resumeResult?.then(syncUnlockedState).catch(syncUnlockedState);
      } catch {
        syncUnlockedState();
      }
    }
    return scheduleSound(context, name, frequency);
  }, [getAudioContext, scheduleSound, syncUnlockedState]);

  const toggleMute = useCallback(() => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setMuted(nextMuted);
    try { window.localStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted)); } catch { /* Storage may be unavailable. */ }
    if (nextMuted) stopSounds();
    else void unlock();
  }, [stopSounds, unlock]);

  useEffect(() => {
    try { window.localStorage.setItem(MUTE_STORAGE_KEY, String(muted)); } catch { /* Storage may be unavailable. */ }
  }, [muted]);

  useEffect(() => {
    let listening = true;
    let pending = false;
    const events = ["pointerdown", "touchstart", "keydown", "click", "wheel", "scroll"];
    const removeListeners = () => {
      if (!listening) return;
      listening = false;
      events.forEach((eventName) => document.removeEventListener(eventName, handleGesture, true));
    };
    const handleGesture = (event) => {
      if (!listening || pending) return;
      pending = true;
      const mayCreateContext = event.type !== "wheel" && event.type !== "scroll";
      void unlock({ create: mayCreateContext }).then((didUnlock) => {
        if (didUnlock) removeListeners();
        else pending = false;
      });
    };
    events.forEach((eventName) => document.addEventListener(eventName, handleGesture, { capture: true, passive: true }));
    return removeListeners;
  }, [unlock]);

  useEffect(() => () => stopSounds(), [stopSounds]);

  const value = useMemo(() => ({ unlocked, muted, toggleMute, unlock, play, playFromGesture }), [unlocked, muted, toggleMute, unlock, play, playFromGesture]);
  return <AudioContextValue.Provider value={value}>{children}</AudioContextValue.Provider>;
}

export function useAudio() {
  const audio = useContext(AudioContextValue);
  if (!audio) throw new Error("useAudio must be used inside AudioProvider.");
  return audio;
}
