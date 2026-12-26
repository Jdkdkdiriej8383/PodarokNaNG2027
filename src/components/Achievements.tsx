import { useState, useEffect } from "react";
import { Icon } from "./Icon";

const STORAGE_KEY = "ny2027_achievements";

type AchievementId =
  | "first_light"
  | "full_tree"
  | "meloman"
  | "predictor"
  | "fireworks"
  | "solidarity_1000";

type Achievement = {
  id: AchievementId;
  title: string;
  desc: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: number;
};

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_light",
    title: "Первый огонёк",
    desc: "Зажгите первую лампочку на ёлке.",
    icon: "sparkle",
    unlocked: false,
  },
  {
    id: "full_tree",
    title: "Новогоднее чудо",
    desc: "Зажгите всю ёлку полностью.",
    icon: "tree",
    unlocked: false,
  },
  {
    id: "meloman",
    title: "Меломан",
    desc: "Включите плейлист Даши.",
    icon: "headphones",
    unlocked: false,
  },
  {
    id: "predictor",
    title: "Предсказатель",
    desc: "Откройте любое предсказание на 2027 год.",
    icon: "moon",
    unlocked: false,
  },
  {
    id: "fireworks",
    title: "Праздничный залп",
    desc: "Запустите главный салют.",
    icon: "sparkle",
    unlocked: false,
  },
  {
    id: "solidarity_1000",
    title: "Уровень солидности +1000",
    desc: "Секретный код 67 активирован.",
    icon: "key",
    unlocked: false,
  },
];

export function Achievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [toast, setToast] = useState<Achievement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        setAchievements(
          ACHIEVEMENTS.map((a) => ({ ...a, unlocked: !!saved[a.id] }))
        );
      } else {
        setAchievements(ACHIEVEMENTS);
      }
    } catch (_) {
      setAchievements(ACHIEVEMENTS);
    }
  }, []);

  const unlockCount = achievements.filter((a) => a.unlocked).length;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <>
      {/* Achievements button in header area */}
      <button
        id="achievements-btn"
        className="btn btn--ghost btn--small"
        type="button"
        aria-label="Достижения"
        onClick={() => setModalOpen(true)}
        style={{ position: "fixed", top: "80px", right: "18px", zIndex: 60 }}
      >
        <Icon name="sparkle" size={16} strokeWidth={2} />
        <span style={{ marginLeft: "6px", fontSize: "12px" }}>{unlockCount}/6</span>
      </button>

      {/* Toast notification */}
      {toast && (
        <div
          className="achievement-toast"
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 1000,
            pointerEvents: "none",
          }}
        >
          <div className="achievement-card">
            <div className="achievement-card__icon">
              <Icon name={toast.icon} size={32} strokeWidth={2} />
            </div>
            <div className="achievement-card__title">{toast.title}</div>
            <div className="achievement-card__desc">{toast.desc}</div>
          </div>
        </div>
      )}

      {/* Modal */}
      <div
        className="achievement-modal"
        style={{
          display: modalOpen ? "flex" : "none",
          position: "fixed",
          inset: 0,
          zIndex: 900,
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(0, 0, 0, 0.6)",
        }}
      >
        <div className="achievement-modal__box">
          <div className="achievement-modal__header">
            <h2>Достижения</h2>
            <button
              className="btn btn--ghost btn--small"
              type="button"
              onClick={() => setModalOpen(false)}
            >
              Закрыть
            </button>
          </div>
          <div className="achievement-modal__list">
            {achievements.map((a) => (
              <div
                key={a.id}
                className={`achievement-item ${a.unlocked ? "unlocked" : "locked"}`}
              >
                <div className="achievement-item__icon">
                  <Icon name={a.icon} size={24} strokeWidth={2} />
                </div>
                <div className="achievement-item__info">
                  <div className="achievement-item__title">{a.title}</div>
                  <div className="achievement-item__desc">{a.desc}</div>
                </div>
                <span
                  className="achievement-item__status"
                >
                  {a.unlocked ? "Открыто" : "Заблокировано"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
