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
import { ErrorBoundary } from "./components/ErrorBoundary";

export default function App() {
  const [view, setView] = useState<"hub" | "girl">("hub");
  const [girlSlug, setGirlSlug] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      // Нормализация битых хешей: пустой, "#", "#/", "#/girl", "#/girl/" -> главная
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
        // Неизвестный хеш — сбрасываем на главную
        window.location.hash = "";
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

  const handleBack = () => {
    setView("hub");
    setGirlSlug(null);
    window.location.hash = "#/";
  };

  return (
    <ErrorBoundary>
      <div className="app">
        <canvas id="fx-canvas" aria-hidden="true"></canvas>
        <IntroOverlay />
        {/* Контент рендерится всегда; интро-оверлей просто накрывает его поверх */}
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
      </div>
    </ErrorBoundary>
  );
}
