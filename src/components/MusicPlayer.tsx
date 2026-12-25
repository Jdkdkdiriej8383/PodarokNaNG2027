import { useState, useEffect, useRef } from "react";
import { PLAYER_TRACKS } from "../data";

export function MusicPlayer() {
  const [currentTime, setCurrentTime] = useState("0:00");
  const [totalTime, setTotalTime] = useState("0:00");
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  let seeking = false;

  const track = PLAYER_TRACKS[0];

  const fmt = (sec: number) => {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  useEffect(() => {
    const audio = document.getElementById("player-audio") as HTMLAudioElement | null;
    audioRef.current = audio;
    if (!audio) return;

    audio.loop = true;
    audio.src = track.src;

    const handleLoadedMetadata = () => {
      setTotalTime(fmt(audio.duration));
      setAudioError(false);
    };

    const handleError = () => {
      setAudioError(true);
    };

    const handleTimeUpdate = () => {
      if (seeking) return;
      setCurrentTime(fmt(audio.currentTime));
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("error", handleError);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    audio.load();

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, [track.src]);

  const handlePlayClick = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const handleProgressInput = (e: React.InputEvent<HTMLInputElement>) => {
    seeking = true;
    const audio = audioRef.current;
    if (!audio || !audio.duration || audioError) return;
    const value = parseFloat((e.target as HTMLInputElement).value);
    setProgress(value);
    audio.currentTime = (value / 100) * audio.duration;
    setCurrentTime(fmt(audio.currentTime));
  };

  const handleProgressChange = () => {
    seeking = false;
  };

  return (
    <section className="section" id="playlist-section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-eyebrow">Включи и листай дальше</span>
          <h2 className="section-title">Зимний плейлист для всех</h2>
          <p className="section-subtitle">
            Плеер прямо на сайте: одна песня — Jingle Bells. Она играет по кругу. Нажмите play и листайте дальше.
          </p>
        </div>
        <div className="player reveal">
          <div className="player__now">
            <div className="player__cover" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06100c" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
              </svg>
            </div>
            <div className="player__meta">
              <span className="player__artist" id="player-artist">{track.artist}</span>
              <span className="player__title" id="player-title">{track.title}</span>
              {audioError ? (
                <span className="player__status" id="player-status" aria-live="polite" style={{ color: "#ffb3a6" }}>
                  Аудиофайл не найден (音乐未加载)
                </span>
              ) : (
                <span className="player__status" id="player-status" aria-live="polite">
                  {isPlaying ? "Играет" : "Готово к воспроизведению"}
                </span>
              )}
            </div>
            <div className="player__controls">
              <button id="player-play" className={`btn btn--primary player__play${audioError ? " disabled" : ""}`} type="button" aria-label="Играть или пауза" disabled={audioError} onClick={handlePlayClick}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#140a00" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {isPlaying ? (
                    <>
                      <rect x="9" y="4" width="2" height="16"></rect>
                      <rect x="13" y="4" width="2" height="16"></rect>
                    </>
                  ) : (
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  )}
                </svg>
              </button>
            </div>
          </div>
          {!audioError && (
            <div className="player__progress-row">
              <span id="player-time-current">{currentTime}</span>
              <input
                id="player-progress"
                className="player__progress"
                type="range"
                min="0"
                max="100"
                value={progress}
                step="0.1"
                aria-label="Прогресс трека"
                onInput={(e: React.InputEvent<HTMLInputElement>) => handleProgressInput(e)}
                onChange={handleProgressChange}
              />
              <span id="player-time-total">{totalTime}</span>
            </div>
          )}
          <audio id="player-audio" preload="metadata"></audio>
        </div>
        <ol className="playlist reveal" id="playlist-list">
          <li className={`playlist__item is-active${audioError ? " opacity-50" : ""}`}>
            <span className="playlist__num" aria-hidden="true">01</span>
            <div className="playlist__info">
              <span className="playlist__artist">{track.artist}</span>
              <span className="playlist__title">{track.title}</span>
              <span className="playlist__note">{track.note}</span>
            </div>
            {!audioError && (
              <button className="btn btn--ghost btn--small playlist__play" type="button">
                {isPlaying ? "|| Пауза" : "> Играть"}
              </button>
            )}
          </li>
        </ol>
        <p className="playlist__hint reveal">
          Jingle Bells — Kevin MacLeod (incompetech.com), лицензия CC BY 4.0.
        </p>
      </div>
    </section>
  );
}
