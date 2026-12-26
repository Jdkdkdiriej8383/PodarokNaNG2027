import { useState, useEffect, useRef } from "react";
import { Header } from "./components/Header";
import { IntroOverlay } from "./components/IntroOverlay";
import { Hero } from "./components/Hero";
import { TreeSection } from "./components/TreeSection";
import { GirlCards } from "./components/GirlCards";
import { Predictions } from "./components/Predictions";
import { MusicPlayer } from "./components/MusicPlayer";
import { Marquee } from "./components/Marquee";
import { ClosingSection } from "./components/ClosingSection";
import { Footer } from "./components/Footer";
import { GirlPage } from "./components/GirlPage";
import { MusicBar } from "./components/MusicBar";
import { FX } from "./utils/fx";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AdminPanel } from "./components/AdminPanel";
import { Achievements } from "./components/Achievements";

const sharedAudio = () => document.getElementById("player-audio") as HTMLAudioElement | null;
const dashaAudio = () => document.getElementById("girl-audio") as HTMLAudioElement | null;

type AudioKind = "winter" | "dasha";

export default function App() {
  const [view, setView] = useState<"hub" | "girl" | "admin">("hub");
  const [girlSlug, setGirlSlug] = useState<string | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const activeKind = useRef<AudioKind>("winter");
  const jingleStartTime = useRef(0);

  useEffect(() => {
    if (fxCanvasRef.current) {
      FX.initCanvas(fxCanvasRef.current);
    }

    // Set initial volume for shared audio
    const wa = sharedAudio();
    if (wa) {
      try { wa.volume = 0.5; } catch (_) {}
    }

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#/admin") {
        setView("admin");
        setGirlSlug(null);
        return;
      }
      if (hash === "" || hash === "#" || hash === "#/" || hash === "#/girl" || hash === "#/girl/") {
        if (hash !== "") window.location.hash = "";
        setView("hub");
        setGirlSlug(null);
        return;
      }
      const match = /^#\/girl\/([^/?]+)/.exec(hash);
      if (match) {
        setView("girl");
        setGirlSlug(match[1]);
      } else {
        window.location.hash = "";
        setView("hub");
        setGirlSlug(null);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Entering a girl's section: pause Jingle Bells, start Dasha's playlist if Dasha.
  useEffect(() => {
    if (view !== "girl" || !girlSlug) return;

    const wa = sharedAudio();
    if (wa && !wa.paused) {
      try {
        jingleStartTime.current = wa.currentTime;
        wa.pause();
      } catch (_) {}
    }

    if (girlSlug === "dasha") {
      activeKind.current = "dasha";
      const da = dashaAudio();
      if (da) {
        try {
          da.currentTime = 0;
          da.loop = true;
          da.play().catch(() => {});
        } catch (_) {}
      }
    } else {
      activeKind.current = "winter";
    }
  }, [view, girlSlug]);

  // Leaving a girl's section: stop Dasha, resume Jingle Bells from saved position.
  useEffect(() => {
    if (view === "girl" && girlSlug) return;

    const da = dashaAudio();
    if (da && !da.paused) {
      try { da.pause(); } catch (_) {}
    }

    const wa = sharedAudio();
    if (wa) {
      try {
        wa.loop = true;
        if (jingleStartTime.current > 0) {
          wa.currentTime = jingleStartTime.current;
        }
        if (wa.paused) wa.play().catch(() => {});
      } catch (_) {}
    }

    activeKind.current = "winter";
    jingleStartTime.current = 0;
  }, [view, girlSlug]);

  const handleBack = () => {
    setView("hub");
    setGirlSlug(null);
    window.location.hash = "";
  };

  const handleAdminBack = () => {
    setView("hub");
    window.location.hash = "";
  };

  const active = (view === "girl" && girlSlug === "dasha") ? "dasha" : "winter";

  return (
    <ErrorBoundary>
      <div className="app">
        <canvas id="fx-canvas" ref={fxCanvasRef} aria-hidden="true" />
        <audio id="player-audio" preload="metadata" src="./audio/jingle-bells.mp3" loop />
        <audio id="girl-audio" preload="none" />
        <IntroOverlay />
        <Header />
        <main id="main-content" style={{ paddingTop: 64 }}>
          {view === "admin" ? (
            <AdminPanel onBack={handleAdminBack} />
          ) : view === "girl" && girlSlug ? (
            <div id="view-girl" className="view">
              <GirlPage slug={girlSlug} onBack={handleBack} />
            </div>
          ) : (
            <div id="view-hub" className="view">
              <Hero />
              <TreeSection />
              <GirlCards />
              <Predictions />
              <MusicPlayer />
              <ClosingSection />
            </div>
          )}
        </main>
        <MusicBar active={active} />
        <Marquee className="marquee-block" />
        <Footer />
        <Achievements />
      </div>
    </ErrorBoundary>
  );
}
