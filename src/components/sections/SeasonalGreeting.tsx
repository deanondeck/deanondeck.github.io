"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { selectHoliday, type HolidayCampaign } from "@/lib/seasonalHoliday";
import styles from "./SeasonalGreeting.module.css";

// Once per page load by default; a replay is an explicit visitor action.
const seenInMemory = new Set<string>();

export default function SeasonalGreeting() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const timer = useRef<number>(0);
  const removal = useRef<number>(0);
  const closing = useRef(false);
  const [available, setAvailable] = useState<HolidayCampaign | null>(null);
  const [campaign, setCampaign] = useState<HolidayCampaign | null>(null);
  const [playing, setPlaying] = useState(false);
  const [fading, setFading] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const dismiss = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    window.clearTimeout(timer.current);
    player.current?.pause();
    setFading(true);
    removal.current = window.setTimeout(() => setCampaign(null), 450);
  }, []);

  const start = useCallback((selected: HolidayCampaign, withSound = false) => {
    window.clearTimeout(timer.current);
    window.clearTimeout(removal.current);
    closing.current = false;
    setFading(false);
    setPlaying(false);
    setSoundOn(withSound);
    setCampaign(selected);
    timer.current = window.setTimeout(dismiss, Math.min(20000, selected.expires - Date.now()));
  }, [dismiss]);

  const replay = () => {
    const selected = selectHoliday(Date.now());
    if (!selected) { setAvailable(null); return; }
    // Render the video before calling play, while the visitor's click still
    // grants permission for sound. Fall back to muted if the browser refuses.
    flushSync(() => start(selected, true));
    const video = player.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => {
      if (player.current !== video || closing.current) return;
      video.muted = true;
      setSoundOn(false);
      video.play().catch(dismiss);
    });
  };

  const toggleSound = () => {
    const video = player.current;
    if (!video || closing.current) return;
    video.muted = !video.muted;
    setSoundOn(!video.muted);
  };

  useEffect(() => {
    if (window.location.pathname !== "/" || !host.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let expiryTimer = 0;
    const refreshAvailable = () => {
      const selected = selectHoliday(Date.now());
      setAvailable(selected);
      if (selected) expiryTimer = window.setTimeout(refreshAvailable, selected.expires - Date.now() + 5);
    };
    refreshAvailable();
    const begin = () => {
      const selected = selectHoliday(Date.now());
      if (!selected || motion.matches || seenInMemory.has(selected.id)) return;
      seenInMemory.add(selected.id);
      start(selected);
    };
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.25)) {
        observer.disconnect();
        begin();
      }
    }, { threshold: 0.25 });
    if (!motion.matches) observer.observe(host.current);
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        observer.disconnect();
        if (player.current) dismiss();
      }
    };
    motion.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      window.clearTimeout(timer.current);
      window.clearTimeout(removal.current);
      window.clearTimeout(expiryTimer);
    };
  }, [dismiss, start]);

  return (
    <div className={styles.stage} ref={host}>
      {campaign ? (
        <div className={`${styles.frame} ${playing && !fading ? styles.visible : ""}`} aria-hidden={!playing || fading}>
          <video
            ref={player}
            src={campaign.source}
            aria-label={campaign.label}
            className={styles.video}
            autoPlay
            muted={!soundOn}
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            onPlaying={() => {
              if (closing.current) return;
              setPlaying(true);
              window.clearTimeout(timer.current);
              timer.current = window.setTimeout(dismiss, Math.min(12000, campaign.expires - Date.now()));
            }}
            onEnded={dismiss}
            onError={dismiss}
          />
          <button type="button" className={styles.sound} disabled={!playing || fading}
            aria-label={soundOn ? "Mute holiday greeting" : "Turn on holiday greeting sound"}
            aria-pressed={soundOn} onClick={toggleSound}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4V5Z"/>
              {soundOn ? <><path d="M15 9a4 4 0 0 1 0 6"/><path d="M18 6a8 8 0 0 1 0 12"/></> : <path d="m16 9 6 6m0-6-6 6"/>}
            </svg>
            {soundOn ? "Mute" : "Sound on"}
          </button>
          <button type="button" className={styles.close} disabled={!playing || fading}
            aria-label="Close holiday greeting" onClick={dismiss}>×</button>
        </div>
      ) : available && (
        <button type="button" className={styles.replay} onClick={replay} aria-label="Replay holiday greeting with sound">
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 1 3 6.7"/><path d="M3 5v7h7"/><path d="m10 8 6 4-6 4z"/></svg>
          Replay greeting
        </button>
      )}
    </div>
  );
}
