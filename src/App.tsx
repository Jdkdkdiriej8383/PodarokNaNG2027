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

const sharedAudio = () => document.getElementById("player-audio") as HTMLAudioElement | null;

const resumeShared = () => {
  const wa = sharedAudio();
  if (wa) {
    try {
      wa.loop = true;
      if (wa.paused) wa.play().catch(() => {});
    } catch (_) {}
  }
};

export default function App() {
  const [view, setView] = useState<"hub" | "girl" | "admin">("hub");
  const [girlSlug, setGirlSlug] = useState<string | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (fxCanvasRef.current) {
      FX.initCanvas(fxCanvasRef.current);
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

  // Return to hub: restore shared Jingle Bells playback.
  useEffect(() => {
    if (view === "hub" && !girlSlug) {
      resumeShared();
    }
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

  const active = view === "girl" && girlSlug === "dasha" ? "dasha" : "winter";

  return (
    <ErrorBoundary>
      <div className="app">
        <canvas id="fx-canvas" ref={fxCanvasRef} aria-hidden="true" />
        <audio id="player-audio" preload="metadata" />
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
      </div>
    </ErrorBoundary>
  );
}
