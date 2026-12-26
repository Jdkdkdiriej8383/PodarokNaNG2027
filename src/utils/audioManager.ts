import { useState, useEffect } from "react";
import { DASHA_TRACKS, PLAYER_TRACKS } from "../data";

export type PlayerKind = "winter" | "dasha";

export interface AudioSnapshot {
  active: PlayerKind;
  isPlaying: boolean;
  title: string;
  artist: string;
  index: number;
  currentTime: number;
  duration: number;
}

const WINTER = PLAYER_TRACKS[0];

class AudioManager {
  private winter: HTMLAudioElement | null = null;
  private girl: HTMLAudioElement | null = null;
  private snap: AudioSnapshot = {
    active: "winter",
    isPlaying: false,
    title: WINTER.title,
    artist: WINTER.artist,
    index: 0,
    currentTime: 0,
    duration: 0,
  };
  private listeners = new Set<() => void>();
  private inited = false;

  attach(winter: HTMLAudioElement, girl: HTMLAudioElement) {
    this.winter = winter;
    this.girl = girl;
    if (this.inited) return;
    this.inited = true;

    winter.volume = 0.5;
    winter.loop = true;
    winter.preload = "auto";
    if (!winter.getAttribute("src")) winter.src = WINTER.src;

    girl.preload = "auto";

    winter.addEventListener("play", () => {
      if (this.snap.active === "winter") this.patch({ isPlaying: true });
    });
    winter.addEventListener("pause", () => {
      if (this.snap.active === "winter") this.patch({ isPlaying: false });
    });
    winter.addEventListener("loadedmetadata", () => {
      if (this.snap.active === "winter") this.patch({ duration: winter.duration || 0 });
    });
    winter.addEventListener("timeupdate", () => {
      if (this.snap.active === "winter") {
        this.patch({ currentTime: winter.currentTime, duration: winter.duration || 0 });
      }
    });

    girl.addEventListener("play", () => {
      if (this.snap.active === "dasha") this.patch({ isPlaying: true });
    });
    girl.addEventListener("pause", () => {
      if (this.snap.active === "dasha") this.patch({ isPlaying: false });
    });
    girl.addEventListener("loadedmetadata", () => {
      if (this.snap.active === "dasha") this.patch({ duration: girl.duration || 0 });
    });
    girl.addEventListener("timeupdate", () => {
      if (this.snap.active === "dasha") {
        this.patch({ currentTime: girl.currentTime, duration: girl.duration || 0 });
      }
    });
    girl.addEventListener("ended", () => {
      this.playDasha(this.snap.index + 1);
    });
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  getSnapshot(): AudioSnapshot {
    return this.snap;
  }

  private patch(p: Partial<AudioSnapshot>) {
    this.snap = { ...this.snap, ...p };
    this.listeners.forEach((l) => l());
  }

  playWinter() {
    if (!this.winter) return;
    this.girl?.pause();
    this.winter.loop = true;
    this.patch({ active: "winter", title: WINTER.title, artist: WINTER.artist, index: 0 });
    if (this.winter.paused) {
      this.winter.play().catch(() => {});
    }
  }

  playDasha(index: number) {
    if (!this.girl) return;
    const i = ((index % DASHA_TRACKS.length) + DASHA_TRACKS.length) % DASHA_TRACKS.length;
    this.winter?.pause();
    const t = DASHA_TRACKS[i];
    this.girl.src = t.file;
    this.girl.load();
    this.patch({
      active: "dasha",
      title: t.title,
      artist: t.artist,
      index: i,
      currentTime: 0,
      duration: 0,
    });
    this.girl.play().catch(() => {});
  }

  stopDasha() {
    this.girl?.pause();
  }

  stopAll() {
    this.winter?.pause();
    this.girl?.pause();
  }

  resume() {
    if (this.snap.active === "dasha") {
      this.girl?.play().catch(() => {});
    } else {
      this.winter?.play().catch(() => {});
    }
  }

  toggle() {
    if (this.snap.active === "winter") {
      if (!this.winter) return;
      if (this.winter.paused) this.winter.play().catch(() => {});
      else this.winter.pause();
    } else {
      if (!this.girl) return;
      if (this.girl.paused) this.girl.play().catch(() => {});
      else this.girl.pause();
    }
  }

  next() {
    if (this.snap.active === "dasha") this.playDasha(this.snap.index + 1);
  }

  prev() {
    if (this.snap.active === "dasha") this.playDasha(this.snap.index - 1);
  }

  seek(pct: number) {
    const el = this.snap.active === "winter" ? this.winter : this.girl;
    if (el && el.duration && isFinite(el.duration)) {
      el.currentTime = (pct / 100) * el.duration;
      this.patch({ currentTime: el.currentTime });
    }
  }
}

export const audioManager = new AudioManager();

export function useAudio(): AudioSnapshot {
  const [snap, setSnap] = useState<AudioSnapshot>(() => audioManager.getSnapshot());
  useEffect(() => {
    const unsub = audioManager.subscribe(() => setSnap(audioManager.getSnapshot()));
    return unsub;
  }, []);
  return snap;
}

export function fmtTime(sec: number): string {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
