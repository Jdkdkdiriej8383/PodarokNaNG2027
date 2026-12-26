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
import { audioManager } from "./utils/audioManager";

export default function App() {
  const [view, setView] = useState<"hub" | "girl" | "admin">("hub");
  const [girlSlug, setGirlSlug] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const winterRef = useRef<HTMLAudioElement>(null);
  const girlRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (fxCanvasRef.current) {
      FX.initCanvas(fxCanvasRef.current);
    }
    if (winterRef.current && girlRef.current) {
      audioManager.attach(winterRef.current, girlRef.current);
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

  // Route-driven audio: Dasha -> her playlist; everywhere else -> Jingle Bells.
  // Re-runs when audio is unlocked (after the intro click) so autoplay works.
  useEffect(() => {
    if (!unlocked) return;
    if (view === "girl" && girlSlug === "dasha") {
      audioManager.playDasha(0);
    } else {
      audioManager.playWinter();
    }
  }, [view, girlSlug, unlocked]);

  const handleBack = () => {
    setView("hub");
    setGirlSlug(null);
    window.location.hash = "";
  };

  const handleAdminBack = () => {
    setView("hub");
    window.location.hash = "";
  };

  const handleIntroOpen = () => {
    setUnlocked(true);
  };

  return (
    <ErrorBoundary>
      <div className="app">
        <canvas id="fx-canvas" ref={fxCanvasRef} aria-hidden="true" />
        <audio ref={winterRef} id="player-audio" preload="auto" />
        <audio ref={girlRef} id="girl-audio" preload="auto" />
        <IntroOverlay onOpen={handleIntroOpen} />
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
        <MusicBar />
        <Marquee className="marquee-block" />
        <Footer />
        <Achievements />
      </div>
    </ErrorBoundary>
  );
}
