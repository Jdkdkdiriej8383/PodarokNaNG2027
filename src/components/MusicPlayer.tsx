import { Icon } from "./Icon";
import { audioManager, useAudio, fmtTime } from "../utils/audioManager";
import { PLAYER_TRACKS } from "../data";

export function MusicPlayer() {
  const audio = useAudio();
  const track = PLAYER_TRACKS[0];
  const progress = audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0;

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
              <span className="player__status" id="player-status" aria-live="polite">
                {audio.isPlaying ? "Играет" : "Готово к воспроизведению"}
              </span>
            </div>
            <div className="player__controls">
              <button
                id="player-play"
                className="btn btn--primary player__play"
                type="button"
                aria-label="Играть или пауза"
                onClick={() => audioManager.toggle()}
              >
                <Icon name={audio.isPlaying ? "pause" : "play"} size={18} />
              </button>
            </div>
          </div>
          <div className="player__progress-row">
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
        </div>
        <ol className="playlist reveal" id="playlist-list">
          <li className="playlist__item is-active">
            <span className="playlist__num" aria-hidden="true">01</span>
            <div className="playlist__info">
              <span className="playlist__artist">{track.artist}</span>
              <span className="playlist__title">{track.title}</span>
              <span className="playlist__note">{track.note}</span>
            </div>
            <button className="btn btn--ghost btn--small playlist__play" type="button" onClick={() => audioManager.toggle()}>
              {audio.isPlaying ? "Пауза" : "Играть"}
            </button>
          </li>
        </ol>
        <p className="playlist__hint reveal">
          Jingle Bells — Kevin MacLeod (incompetech.com), лицензия CC BY 4.0.
        </p>
      </div>
    </section>
  );
}
