import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { IntroOverlay } from "./components/IntroOverlay";
import { Hero } from "./components/Hero";
import { TreeSection } from "./components/TreeSection";
import { GirlCards } from "./components/GirlCards";
import { Predictions } from "./components/Predictions";
import { MusicPlayer } from "./components/MusicPlayer";
import { ClosingSection } from "./components/ClosingSection";
import { Footer } from "./components/Footer";
import { GirlPage } from "./components/GirlPage";
import { FX } from "./utils/fx";

export default function App() {
  const [view, setView] = useState<"hub" | "girl">("hub");
  const [girlSlug, setGirlSlug] = useState<string | null>(null);
  const [introOpened, setIntroOpened] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const match = /^#\/girl\/([^/?]+)/.exec(window.location.hash);
      if (match) {
        setView("girl");
        setGirlSlug(match[1]);
      } else {
        setView("hub");
        setGirlSlug(null);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();

    // Initialize FX snow
    FX.setSnow(false);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleOpen = () => {
    setIntroOpened(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  useEffect(() => {
    if (introOpened) {
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
    }
  }, [introOpened]);

  const handleBack = () => {
    setView("hub");
    setGirlSlug(null);
    window.location.hash = "#/";
  };

  return (
    <div className="app">
      <canvas id="fx-canvas" aria-hidden="true"></canvas>
      <IntroOverlay onOpen={handleOpen} />
      {!introOpened && (
        <>
          <Header />
          <main id="main-content">
            <div id="view-hub" className={`view${view === "hub" ? "" : " hidden"}`}>
              <Hero />
              <TreeSection />
              <GirlCards />
              <Predictions />
              <MusicPlayer />
              <ClosingSection />
            </div>
            {view === "girl" && girlSlug && (
              <div id="view-girl" className="view">
                <GirlPage slug={girlSlug} onBack={handleBack} />
              </div>
            )}
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
