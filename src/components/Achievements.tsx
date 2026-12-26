import { useState, useEffect } from "react";
import { Icon } from "./Icon";
import { onUnlock, isUnlocked } from "../utils/achievements";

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
  secret?: boolean;
};

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_light",
    title: "Первый огонёк",
    desc: "Зажгите первую лампочку на ёлке.",
    icon: "sparkle",
  },
  {
    id: "full_tree",
    title: "Новогоднее чудо",
    desc: "Зажгите всю ёлку полностью.",
    icon: "tree",
  },
  {
    id: "meloman",
    title: "Меломан",
    desc: "Включите плейлист Даши.",
    icon: "headphones",
  },
  {
    id: "predictor",
    title: "Предсказатель",
    desc: "Откройте любое предсказание на 2027 год.",
    icon: "moon",
  },
  {
    id: "fireworks",
    title: "Праздничный залп",
    desc: "Запустите главный салют.",
    icon: "sparkle",
  },
  {
    id: "solidarity_1000",
    title: "Уровень солидности +1000",
    desc: "Секретный код активирован.",
    icon: "key",
    secret: true,
  },
];

const SECRET_PLACEHOLDER_DESC = "Откройте секрет в одном из разделов...";

export function Achievements() {
  const [unlockedMap, setUnlockedMap] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    ACHIEVEMENTS.forEach((a) => {
      map[a.id] = isUnlocked(a.id);
    });
    return map;
  });
  const [toast, setToast] = useState<Achievement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Subscribe to unlock events so the counter and toast update live.
  useEffect(() => {
    const unsub = onUnlock((id) => {
      setUnlockedMap((prev) => ({ ...prev, [id]: true }));
      const ach = ACHIEVEMENTS.find((a) => a.id === id);
      if (ach) setToast(ach);
    });
    return unsub;
  }, []);

  // Close modal on Escape.
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  // Auto-hide toast.
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const unlockCount = ACHIEVEMENTS.filter((a) => unlockedMap[a.id]).length;

  const displayTitle = (a: Achievement) => {
    if (a.secret && !unlockedMap[a.id]) return "???";
    return a.title;
  };
  const displayDesc = (a: Achievement) => {
    if (a.secret && !unlockedMap[a.id]) return SECRET_PLACEHOLDER_DESC;
    return a.desc;
  };

  return (
    <>
      <button
        id="achievements-btn"
        className="btn btn--ghost btn--small"
        type="button"
        aria-label="Достижения"
        onClick={() => setModalOpen(true)}
        style={{ position: "fixed", top: "80px", right: "18px", zIndex: 60 }}
      >
        <Icon name="sparkle" size={16} strokeWidth={2} />
        <span style={{ marginLeft: "6px", fontSize: "12px" }}>{unlockCount}/{ACHIEVEMENTS.length}</span>
      </button>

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

      <div
        className="achievement-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Достижения"
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalOpen(false);
        }}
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
            {ACHIEVEMENTS.map((a) => {
              const unlocked = !!unlockedMap[a.id];
              return (
                <div
                  key={a.id}
                  className={`achievement-item ${unlocked ? "unlocked" : "locked"}`}
                >
                  <div className="achievement-item__icon">
                    <Icon name={a.icon} size={24} strokeWidth={2} />
                  </div>
                  <div className="achievement-item__info">
                    <div className="achievement-item__title">{displayTitle(a)}</div>
                    <div className="achievement-item__desc">{displayDesc(a)}</div>
                  </div>
                  <span className="achievement-item__status">
                    {unlocked ? "Открыто" : "Заблокировано"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
