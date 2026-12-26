import React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { DASHA_TRACKS } from "../data";
import { Icon } from "./Icon";
import { unlockAchievement } from "../utils/achievements";

const sharedAudio = () => document.getElementById("player-audio") as HTMLAudioElement | null;

const fmt = (sec: number) => {
  if (!isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

export function GirlPlayer({ slug }: { slug: string }) {
  const isDasha = slug === "dasha";
  const [currentTime, setCurrentTime] = useState("0:00");
  const [totalTime, setTotalTime] = useState("0:00");
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [index, setIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  let seeking = false;

  const currentTrack = DASHA_TRACKS[index];

  const pauseShared = useCallback(() => {
    const wa = sharedAudio();
    if (wa && !wa.paused) {
      try { wa.pause(); } catch (_) {}
    }
  }, []);

  const resumeShared = useCallback(() => {
    const wa = sharedAudio();
    if (wa) {
      try {
        wa.loop = true;
        if (wa.paused) wa.play().catch(() => {});
      } catch (_) {}
    }
  }, []);

  useEffect(() => {
    if (!isDasha) return;
    const audio = document.getElementById("girl-audio") as HTMLAudioElement | null;
    audioRef.current = audio;
    if (!audio) return;

    const handleLoadedMetadata = () => setTotalTime(fmt(audio.duration));
    const handleTimeUpdate = () => {
      if (seeking) return;
      setCurrentTime(fmt(audio.currentTime));
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIndex((i) => (i + 1) % DASHA_TRACKS.length);
      play();
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [isDasha]);

  const loadTrack = useCallback((i: number) => {
    const next = ((i % DASHA_TRACKS.length) + DASHA_TRACKS.length) % DASHA_TRACKS.length;
    setIndex(next);
    setLoaded(true);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = DASHA_TRACKS[next].file;
    audio.load();
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    pauseShared();
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [pauseShared]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
    resumeShared();
  }, [resumeShared]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!loaded) {
      loadTrack(0);
      play();
      return;
    }
    if (audio.paused) play(); else pause();
  }, [loaded, loadTrack, play, pause]);

  const nextTrack = useCallback(() => {
    loadTrack(index + 1);
    play();
  }, [index, loadTrack, play]);

  const prevTrack = useCallback(() => {
    loadTrack(index - 1);
    play();
  }, [index, loadTrack, play]);

  const handleProgressInput = (e: React.InputEvent<HTMLInputElement>) => {
    seeking = true;
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const value = parseFloat((e.target as HTMLInputElement).value);
    setProgress(value);
    audio.currentTime = (value / 100) * audio.duration;
    setCurrentTime(fmt(audio.currentTime));
  };

  const handleProgressChange = () => { seeking = false; };

  useEffect(() => {
    if (!isDasha) return;
    loadTrack(0);
    const t = setTimeout(() => {
      const audio = audioRef.current;
      if (!audio) return;
      pauseShared();
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      unlockAchievement("meloman");
    }, 150);
    return () => clearTimeout(t);
  }, [isDasha, loadTrack, pauseShared]);

  useEffect(() => {
    return () => {
      if (!isDasha) return;
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        try { audio.pause(); } catch (_) {}
        setIsPlaying(false);
      }
      resumeShared();
    };
  }, [isDasha, resumeShared]);

  if (!isDasha) return null;

  return (
    <div className="girl-page__block girl-player-block">
      <span className="girl-page__label"><Icon name="headphones" size={16} /> Твой плейлист</span>
      <div className="girl-player">
        <div className="girl-player__now">
          <button id="girl-play-btn" className="btn btn--primary girl-player__play" type="button" onClick={toggle} aria-label="Играть или паузу">
            <Icon name={isPlaying ? "pause" : "play"} size={18} />
            <span>{currentTrack.title}</span>
          </button>
          <span id="girl-player-status" aria-live="polite">
            {isPlaying ? "Играет: " + currentTrack.title : loaded ? "Готово" : "Загрузка…"}
          </span>
        </div>
        <ol id="girl-playlist" className="girl-playlist">
          {DASHA_TRACKS.map((t, i) => (
            <li key={i} className={`playlist__item ${i === index ? "is-active" : ""}`}>
              <span className="playlist__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div className="playlist__info">
                <span className="playlist__artist">{t.artist}</span>
                <span className="playlist__title">{t.title}</span>
              </div>
              <button className="btn btn--ghost btn--small playlist__play" type="button" onClick={() => { loadTrack(i); play(); }} aria-label={`Трек ${i + 1}`}>
                <Icon name={i === index && isPlaying ? "pause" : "play"} size={14} />
              </button>
            </li>
          ))}
        </ol>
        <div className="girl-player__progress-row">
          <span id="player-time-current">{currentTime}</span>
          <input id="player-progress" className="player__progress" type="range" min="0" max="100" value={progress} step="0.1" aria-label="Прогресс трека" onInput={handleProgressInput} onChange={handleProgressChange} />
          <span id="player-time-total">{totalTime}</span>
        </div>
        <div className="girl-player__controls">
          <button className="btn btn--ghost btn--small" type="button" onClick={prevTrack} aria-label="Предыдущий трек"><Icon name="skip-back" size={16} /></button>
          <button className="btn btn--primary" type="button" onClick={toggle} aria-label="Играть или паузу"><Icon name={isPlaying ? "pause" : "play"} size={20} /></button>
          <button className="btn btn--ghost btn--small" type="button" onClick={nextTrack} aria-label="Следующий трек"><Icon name="skip-forward" size={16} /></button>
        </div>
        <audio id="girl-audio" preload="none" />
        <p className="girl-player-hint">Музыка играет дальше, даже если уйдёшь в другой раздел. Остановить — кнопкой внизу экрана.</p>
      </div>
    </div>
  );
}
