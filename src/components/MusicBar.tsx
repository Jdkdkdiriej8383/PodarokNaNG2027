import { useEffect, useRef, useState, useCallback } from "react";
import { Icon } from "./Icon";

const sharedAudio = () => document.getElementById("player-audio") as HTMLAudioElement | null;
const dashaAudio = () => document.getElementById("girl-audio") as HTMLAudioElement | null;

type Active = "winter" | "dasha";

interface MusicBarProps {
  active: Active;
}

export function MusicBar({ active }: MusicBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const chevronRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [collapsed, setCollapsed] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [swallowClick, setSwallowClick] = useState(false);
  const collapseTimer = useRef<number | null>(null);

  const ctrl = useCallback(() => {
    if (active === "dasha") {
      const a = dashaAudio();
      if (!a) return null;
      return {
        isPlaying: () => !a.paused,
        toggle: () => { if (a.paused) { a.play().catch(() => {}); } else { a.pause(); } },
        next: () => { /* Dasha player handles its own next */ },
        current: () => ({ artist: "Даша", title: "Личный плейлист" }),
      };
    }
    const a = sharedAudio();
    if (!a) return null;
    return {
      isPlaying: () => !a.paused,
      toggle: () => { if (a.paused) { a.loop = true; a.play().catch(() => {}); } else { a.pause(); } },
      next: () => { /* single track Jingle Bells */ },
      current: () => ({ artist: "Kevin MacLeod", title: "Jingle Bells" }),
    };
  }, [active]);

  const refresh = useCallback(() => {
    const bar = barRef.current;
    const c = ctrl();
    if (!bar || !c) { if (bar) bar.hidden = true; return; }
    const cur = c.current();
    if (textRef.current) textRef.current.textContent = cur.artist + " — " + cur.title;
    bar.hidden = false;
  }, [active, ctrl]);

  const setCollapsedState = useCallback((c: boolean) => {
    const bar = barRef.current;
    if (!bar) return;
    bar.classList.toggle("is-collapsed", c);
    setCollapsed(c);
  }, []);

  const expand = useCallback(() => {
    if (collapseTimer.current) { clearTimeout(collapseTimer.current); collapseTimer.current = null; }
    setCollapsedState(false);
  }, [setCollapsedState]);

  const scheduleCollapse = useCallback((ms: number) => {
    if (collapseTimer.current) clearTimeout(collapseTimer.current);
    const bar = barRef.current;
    if (!bar || bar.hidden) return;
    collapseTimer.current = window.setTimeout(() => { if (!hovered) setCollapsedState(true); }, ms);
  }, [hovered, setCollapsedState]);

  useEffect(() => {
    refresh();
    expand();
    scheduleCollapse(5000);
  }, [active, refresh, expand, scheduleCollapse]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || !toggleRef.current || !chevronRef.current) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") setHovered(false);
      if (bar.classList.contains("is-collapsed")) {
        setSwallowClick(true);
        expand();
        scheduleCollapse(5000);
      } else {
        scheduleCollapse(5000);
      }
    };

    bar.addEventListener("pointerdown", onPointerDown, true);

    toggleRef.current.addEventListener("click", () => {
      if (swallowClick) { setSwallowClick(false); return; }
      const c = ctrl();
      if (c) c.toggle();
      scheduleCollapse(5000);
    });

    chevronRef.current.addEventListener("click", () => {
      setCollapsed((prev) => !prev);
      if (!collapsed) expand(); else scheduleCollapse(5000);
    });

    bar.addEventListener("pointerenter", (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || bar.hidden) return;
      setHovered(true);
      expand();
    });

    bar.addEventListener("pointerleave", (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setHovered(false);
      scheduleCollapse(1200);
    });

    bar.addEventListener("focusin", () => { expand(); scheduleCollapse(5000); });
    bar.addEventListener("focusout", () => scheduleCollapse(1200));
    window.addEventListener("blur", () => { setHovered(false); scheduleCollapse(1200); });

    setCollapsedState(true);

    return () => {
      bar.removeEventListener("pointerdown", onPointerDown, true);
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, [ctrl, scheduleCollapse, expand, setCollapsedState, swallowClick, setSwallowClick, collapsed]);

  return (
    <div
      ref={barRef}
      id="music-bar"
      className={`music-bar ${collapsed ? "is-collapsed" : ""}`}
    >
      <button ref={chevronRef} id="music-bar-chevron" className="music-bar__chevron" type="button" aria-label="Свернуть или развернуть плеер">
        <Icon name={collapsed ? "chevron-down" : "chevron-up"} size={16} strokeWidth={2} />
      </button>
      <button ref={toggleRef} id="music-bar-toggle" className="music-bar__toggle" type="button" aria-label="Пауза или играть">
        <Icon name={ctrl()?.isPlaying() ? "pause" : "play"} size={16} strokeWidth={2} />
      </button>
      <span ref={textRef} id="music-bar-text" className="music-bar__text" aria-live="polite"></span>
    </div>
  );
}
