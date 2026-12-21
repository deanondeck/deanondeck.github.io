"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { selectHoliday, type HolidayCampaign } from "@/lib/seasonalHoliday";
import styles from "./SeasonalGreeting.module.css";

// The normal ship photo remains underneath this temporary, non-modal overlay.
// No media is requested outside its date window or before the image is visible.
const seenInMemory = new Set<string>();

export default function SeasonalGreeting() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const timer = useRef<number>(0);
  const removal = useRef<number>(0);
  const closing = useRef(false);
  const [campaign, setCampaign] = useState<HolidayCampaign | null>(null);
  const [playing, setPlaying] = useState(false);
  const [fading, setFading] = useState(false);

  const dismiss = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    window.clearTimeout(timer.current);
    player.current?.pause();
    setFading(true);
    removal.current = window.setTimeout(() => setCampaign(null), 450);
  }, []);

  useEffect(() => {
    if (window.location.pathname !== "/" || !host.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !selectHoliday(Date.now())) return;

    const begin = () => {
      const selected = selectHoliday(Date.now());
      if (!selected || motion.matches) return;
      const key = "dean-on-deck-holiday:" + selected.id;
      if (seenInMemory.has(key)) return;
      try {
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, "1");
      } catch {
        // The in-memory fallback still prevents repeated playback in this tab.
      }
      seenInMemory.add(key);
      setCampaign(selected);
      timer.current = window.setTimeout(dismiss, Math.min(20000, selected.expires - Date.now()));
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.25)) {
        observer.disconnect();
        begin();
      }
    }, { threshold: 0.25 });
    observer.observe(host.current);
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
    };
  }, [dismiss]);

  return (
    <div className={styles.stage} ref={host}>
      {campaign && (
        <div className={`${styles.frame} ${playing && !fading ? styles.visible : ""}`} aria-hidden={!playing || fading}>
          <video
            ref={player}
            src={campaign.source}
            aria-label={campaign.label}
            className={styles.video}
            autoPlay
            muted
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
          <button
            type="button"
            className={styles.close}
            disabled={!playing || fading}
            aria-label="Close holiday greeting"
            onClick={dismiss}
          >×</button>
        </div>
      )}
    </div>
  );
}
