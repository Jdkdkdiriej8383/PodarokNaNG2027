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
import { AgePage } from "./components/AgePage";
import { MusicBar } from "./components/MusicBar";
import { FX } from "./utils/fx";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AdminPanel } from "./components/AdminPanel";
import { Achievements } from "./components/Achievements";
import { RemoteControl } from "./components/RemoteControl";
import { audioManager } from "./utils/audioManager";

type RouteState = {
  view: "hub" | "girl" | "age" | "admin";
  slug: string | null;
};

function getRouteFromLocation(): RouteState {
  const path = window.location.pathname;
  const hash = window.location.hash;
  if (hash === "#/admin" || path === "/admin.html" || path === "/admin" || path.endsWith("/admin.html")) {
    return { view: "admin", slug: null };
  }
  const girlMatch = /^#\/girl\/([^/?]+)/.exec(hash);
  if (girlMatch) {
    return { view: "girl", slug: girlMatch[1] };
  }
  const ageMatch = /^#\/age\/([^/?]+)/.exec(hash);
  if (ageMatch) {
    return { view: "age", slug: ageMatch[1] };
  }
  return { view: "hub", slug: null };
}

export default function App() {
  const [initialRoute] = useState<RouteState>(() => getRouteFromLocation());
  const [view, setView] = useState<RouteState["view"]>(initialRoute.view);
  const [girlSlug, setGirlSlug] = useState<string | null>(initialRoute.slug);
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
      const next = getRouteFromLocation();
      setView(next.view);
      setGirlSlug(next.slug);
      if (next.view !== "hub") {
        window.scrollTo(0, 0);
      } else if (window.location.hash && window.location.hash !== "#/") {
        window.location.hash = "";
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
    };
  }, []);

  // Route-driven audio: Dasha/Sofa/Kira -> their playlists; everywhere else -> Jingle Bells.
  // Re-runs when audio is unlocked (after the intro click) so autoplay works.
  useEffect(() => {
    if (!unlocked) return;
    if (view === "girl" && girlSlug && ["dasha", "sofa", "kira"].includes(girlSlug)) {
      audioManager.playGirl(girlSlug, 0);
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
    if (window.location.pathname !== "/") {
      window.history.replaceState(null, "", "/");
    }
    window.location.hash = "";
    setView("hub");
    setGirlSlug(null);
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
        <RemoteControl disabled={view === "admin"} autoLaunch={unlocked} />
        {view !== "admin" && <IntroOverlay onOpen={handleIntroOpen} />}
        {view !== "admin" && <Header />}
        <main id="main-content" style={{ paddingTop: view === "admin" ? 0 : 64 }}>
          {view === "admin" ? (
            <AdminPanel onBack={handleAdminBack} />
          ) : view === "age" && girlSlug ? (
            <AgePage
              slug={girlSlug}
              onBackToGirl={() => {
                window.location.hash = `#/girl/${girlSlug}`;
              }}
              onBackToHub={handleBack}
            />
          ) : view === "girl" && girlSlug ? (
            <div id="view-girl" className="view">
              <GirlPage key={girlSlug} slug={girlSlug} onBack={handleBack} />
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
        {view !== "admin" && <MusicBar />}
        <Marquee className="marquee-block" />
        <Footer />
        {view !== "admin" && <Achievements />}
      </div>
    </ErrorBoundary>
  );
}
