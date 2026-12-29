import { useEffect } from "react";
import { GIFT_CONFIG, type Track } from "../data";
import { Icon } from "./Icon";
import { audioManager, useAudio, fmtTime } from "../utils/audioManager";
import { unlockAchievement } from "../utils/achievements";

export function GirlPlayer({ slug }: { slug: string }) {
  const girl = GIFT_CONFIG.girls.find((g) => g.slug === slug);
  const tracks: Track[] | undefined = girl?.tracks;
  const hasPlaylist = Boolean(tracks && tracks.length);
  const audio = useAudio();
  const devChoice = audioManager.getDevChoice();

  // Unlock "meloman" once a girl's playlist actually starts playing.
  useEffect(() => {
    if (hasPlaylist && audio.active !== "winter" && audio.isPlaying) {
      unlockAchievement("meloman");
    }
  }, [hasPlaylist, audio.active, audio.isPlaying]);

  if (!hasPlaylist || !tracks) return null;

  const progress = audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0;

  return (
    <div className="girl-page__block girl-player-block">
      <span className="girl-page__label">
        <Icon name="headphones" size={16} /> Твой плейлист
      </span>
      <div className="girl-player">
        <div className="girl-player__now">
          <button
            id="girl-play-btn"
            className="btn btn--primary girl-player__play"
            type="button"
            onClick={() => audioManager.toggle()}
            aria-label="Играть или пауза"
          >
            <Icon name={audio.isPlaying ? "pause" : "play"} size={18} />
            <span>{audio.title}</span>
            {devChoice && <span className="dev-choice-badge">Выбор разраба</span>}
          </button>
          <span id="girl-player-status" aria-live="polite">
            {audio.isPlaying ? "Играет: " + audio.title : "Готово к воспроизведению"}
          </span>
        </div>

        <ol id="girl-playlist" className="girl-playlist girl-playlist--scroll">
          {tracks.map((t, i) => (
            <li key={i} className={`playlist__item ${i === audio.index ? "is-active" : ""}`}>
              <span className="playlist__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="playlist__info">
                <span className="playlist__artist">{t.artist}</span>
                <span className="playlist__title">{t.title}</span>
                {t.devChoice && <span className="dev-choice-badge">Выбор разраба</span>}
              </div>
              <button
                className="btn btn--ghost btn--small playlist__play"
                type="button"
                onClick={() => audioManager.playGirl(slug, i)}
                aria-label={`Играть трек ${i + 1}`}
              >
                <Icon name={i === audio.index && audio.isPlaying ? "pause" : "play"} size={14} />
              </button>
            </li>
          ))}
        </ol>

        <div className="girl-player__progress-row">
          <span id="player-time-current">{fmtTime(audio.currentTime)}</span>
          <input
            id="player-progress"
            className="player__progress"
            type="range"
            min="0"
            max="100"
            value={progress}
            step="0.1"
            aria-label="Прогресс трека"
            onInput={(e) => {
              const value = parseFloat((e.target as HTMLInputElement).value);
              audioManager.seek(value);
            }}
          />
          <span id="player-time-total">{fmtTime(audio.duration)}</span>
        </div>

        <div className="girl-player__controls">
          <button className="btn btn--ghost btn--small" type="button" onClick={() => audioManager.prev()} aria-label="Предыдущий трек">
            <Icon name="skip-back" size={16} />
          </button>
          <button className="btn btn--primary" type="button" onClick={() => audioManager.toggle()} aria-label="Играть или пауза">
            <Icon name={audio.isPlaying ? "pause" : "play"} size={20} />
          </button>
          <button className="btn btn--ghost btn--small" type="button" onClick={() => audioManager.next()} aria-label="Следующий трек">
            <Icon name="skip-forward" size={16} />
          </button>
        </div>

        <p className="girl-player-hint">
          Музыка играет дальше, даже если уйдёшь в другой раздел. Остановить — кнопкой внизу экрана.
        </p>
      </div>
    </div>
  );
}
