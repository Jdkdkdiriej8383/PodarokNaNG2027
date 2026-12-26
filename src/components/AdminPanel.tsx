import { useState, useEffect, useCallback } from "react";
import { FLAG_URL, OWNER_ID } from "../data";

type TgUser = { id?: number | string };
type TgWebApp = {
  ready: () => void;
  expand: () => void;
  initDataUnsafe?: { user?: TgUser };
};

function readTelegramAuth(): { isOwner: boolean; hasTg: boolean; userId: string | null } {
  const w = window as unknown as { Telegram?: { WebApp?: TgWebApp } };
  const tg = w.Telegram?.WebApp;
  if (!tg) return { isOwner: false, hasTg: false, userId: null };
  try {
    tg.ready();
    tg.expand();
  } catch {
    // ignore
  }
  const rawId = tg.initDataUnsafe?.user?.id;
  const userId = rawId !== undefined && rawId !== null ? String(rawId) : null;
  return {
    isOwner: rawId !== undefined && Number(rawId) === OWNER_ID,
    hasTg: true,
    userId,
  };
}

export function AdminPanel({ onBack }: { onBack: () => void }) {
  const [auth, setAuth] = useState(() => readTelegramAuth());
  const isOwner = auth.isOwner;
  const gateLocked = !isOwner;
  const [status, setStatus] = useState("Загрузка…");
  const [msg, setMsg] = useState("");
  const [bansList, setBansList] = useState<string[]>([]);
  const [ipsList, setIpsList] = useState<string[]>([]);
  const [visitorsList, setVisitorsList] = useState<string[]>([]);
  const [bannerText, setBannerText] = useState("");
  const [snowToggle, setSnowToggle] = useState(true);
  const [animToggle, setAnimToggle] = useState(true);

  const renderStatus = useCallback((flag: Record<string, unknown>) => {
    const snow = flag.snow === false ? "выкл" : "вкл";
    const anim = flag.on === false ? "выключена" : "включена";
    const banner = typeof flag.banner === "string" && flag.banner ? ` Надпись: «${flag.banner}».` : "";
    setStatus(`${anim}. Снег: ${snow}.${banner}`);
    setSnowToggle(flag.snow !== false);
    setAnimToggle(flag.on !== false);
    setBannerText((prev) => (prev === "" && typeof flag.banner === "string" ? flag.banner : prev));
  }, []);

  const renderLists = useCallback((flag: Record<string, unknown>) => {
    const bans = flag.bans && typeof flag.bans === "object" ? (flag.bans as Record<string, unknown>) : {};
    const banIps = flag.banIps && typeof flag.banIps === "object" ? (flag.banIps as Record<string, unknown>) : {};
    const vis =
      flag.visitors && typeof flag.visitors === "object"
        ? (flag.visitors as Record<string, { last?: number; ip?: string }>)
        : {};

    setBansList(Object.keys(bans));
    setIpsList(Object.keys(banIps));

    const items: string[] = [];
    Object.keys(vis)
      .slice(0, 40)
      .forEach((k) => {
        const r = vis[k] || {};
        const when = r.last ? new Date(r.last).toLocaleString("ru-RU") : "?";
        items.push(`${k} | IP: ${r.ip || "?"} | ${when}`);
      });
    setVisitorsList(items);
  }, []);

  const loadEverything = useCallback(async () => {
    try {
      const res = await fetch(FLAG_URL, { cache: "no-store" });
      if (!res.ok) throw new Error("bad " + res.status);
      const flag = (await res.json()) as Record<string, unknown>;
      renderStatus(flag);
      renderLists(flag);
    } catch {
      setStatus("Не удалось загрузить данные.");
    }
  }, [renderStatus, renderLists]);

  useEffect(() => {
    if (isOwner) return;
    const t = window.setTimeout(() => {
      const next = readTelegramAuth();
      if (next.isOwner || next.hasTg !== auth.hasTg || next.userId !== auth.userId) {
        setAuth(next);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [isOwner, auth.hasTg, auth.userId]);

  useEffect(() => {
    if (!isOwner) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(FLAG_URL, { cache: "no-store" });
        if (!res.ok) throw new Error("bad " + res.status);
        const flag = (await res.json()) as Record<string, unknown>;
        if (!cancelled) {
          renderStatus(flag);
          renderLists(flag);
        }
      } catch {
        if (!cancelled) setStatus("Не удалось загрузить данные.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOwner, renderStatus, renderLists]);

  const apiCall = async (patch: Record<string, unknown>, doneText: string) => {
    if (!isOwner) {
      setMsg("Доступ только для владельца.");
      return;
    }
    setMsg("Секунду…");
    try {
      const freshRes = await fetch(FLAG_URL, { cache: "no-store" });
      const fresh = await freshRes.json();
      const payload = Object.assign({}, fresh, { src: "admin", v: Date.now() }, patch || {});
      if (patch && patch.cmd) payload.cmdV = Date.now();
      const res = await fetch(FLAG_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("bad " + res.status);
      await loadEverything();
      setMsg(doneText || "Готово.");
    } catch {
      setMsg("Не получилось. Проверьте интернет.");
    }
  };

  return (
    <section className="section" style={{ paddingTop: 24, paddingBottom: 48 }}>
      <div className="container" style={{ maxWidth: 500 }}>
        {gateLocked && (
          <div style={{ position: "fixed", inset: 0, zIndex: 10, background: "#071a18", color: "#fff6ec", padding: "32px 20px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ fontSize: 24, fontFamily: "var(--font-serif)", marginBottom: 10 }}>Доступ закрыт</h1>
            <p style={{ color: "#b7c9c2", maxWidth: 320, margin: "0 0 6px" }}>Админка работает только внутри бота и только для владельца.</p>
            <p style={{ color: "#b7c9c2", maxWidth: 320, margin: 0 }}>Открой её кнопкой «Админка» в боте.</p>
            <p style={{ color: "#6e877f", fontSize: 12, marginTop: 20 }}>
              TG: {auth.hasTg ? "да" : "нет"} · ID: {auth.userId ?? "нет"}
            </p>
          </div>
        )}

        {!gateLocked && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <button className="btn btn--ghost btn--small" type="button" onClick={onBack}>
                ← Назад на сайт
              </button>
              <span style={{ fontSize: 12, color: "var(--ink-muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                v40
              </span>
            </div>

            <div style={{ textAlign: "center", marginBottom: 4 }}>
              <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 34, lineHeight: 1.1, margin: "0 0 4px" }}>
                Админка
              </h1>
              <p style={{ color: "var(--ink-muted)", fontSize: 13, margin: 0 }}>
                Сайт «Новый год 2027»
              </p>
            </div>

            <div
              style={{
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-accent)",
                background: "rgba(201, 164, 76, 0.08)",
                textAlign: "center",
                fontSize: 14,
                color: "var(--ink)",
              }}
            >
              {status}
            </div>

            {msg && (
              <div
                aria-live="polite"
                style={{
                  textAlign: "center",
                  color: "var(--accent)",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {msg}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                className="btn btn--primary"
                style={{ width: "100%" }}
                type="button"
                onClick={() =>
                  apiCall(
                    { on: !animToggle, cmd: "" },
                    !animToggle ? "Анимация включена у всех." : "Анимация выключена у всех."
                  )
                }
              >
                {animToggle ? "Выключить анимацию у всех" : "Включить анимацию у всех"}
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <button
                  className="btn btn--ghost"
                  style={{ width: "100%" }}
                  type="button"
                  onClick={() => apiCall({ cmd: "fireworks" }, "Салют у всех!")}
                >
                  Салют у всех
                </button>
                <button
                  className="btn btn--ghost"
                  style={{ width: "100%" }}
                  type="button"
                  onClick={() => apiCall({ snow: !snowToggle }, `Снег ${!snowToggle ? "включён" : "выключен"}`)}
                >
                  {snowToggle ? "Выкл. снег" : "Вкл. снег"}
                </button>
              </div>

              <button
                className="btn btn--ghost"
                style={{ width: "100%" }}
                type="button"
                onClick={() => apiCall({ cmd: "stopMusic" }, "Музыка остановлена у всех.")}
              >
                Остановить музыку у всех
              </button>
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "rgba(255, 255, 255, 0.03)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <label htmlFor="banner-input" style={{ fontSize: 13, color: "var(--ink-muted)", fontWeight: 500 }}>
                Надпись на сайте
              </label>
              <input
                id="banner-input"
                type="text"
                placeholder="Новый год 2027"
                maxLength={120}
                value={bannerText}
                onChange={(e) => setBannerText(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-accent)",
                  background: "rgba(0, 0, 0, 0.28)",
                  color: "var(--ink)",
                  font: "inherit",
                  fontSize: 15,
                  boxSizing: "border-box",
                }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <button
                  className="btn btn--primary btn--small"
                  style={{ width: "100%" }}
                  type="button"
                  onClick={() => apiCall({ banner: bannerText }, "Надпись показана.")}
                >
                  Показать
                </button>
                <button
                  className="btn btn--ghost btn--small"
                  style={{ width: "100%" }}
                  type="button"
                  onClick={() => {
                    setBannerText("");
                    apiCall({ banner: "" }, "Надпись скрыта.");
                  }}
                >
                  Скрыть
                </button>
              </div>
            </div>

            <p style={{ fontSize: 12, color: "var(--ink-muted)", textAlign: "center", margin: 0 }}>
              Команды доходят до открытых сайтов за 5 секунд.
            </p>

            <div
              style={{
                padding: 16,
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "rgba(255, 255, 255, 0.03)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 22, margin: "0 0 4px" }}>Баны</h2>
                <p style={{ fontSize: 12, color: "var(--ink-muted)", margin: 0 }}>
                  Забаненные по ID устройства или по IP.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: 13, color: "var(--accent)", margin: "0 0 6px" }}>По устройству:</h3>
                {bansList.length === 0 ? (
                  <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: 0 }}>— пока никого —</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {bansList.map((k) => (
                      <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, fontSize: 13 }}>
                        <span style={{ wordBreak: "break-all" }}>{k}</span>
                        <button className="btn btn--ghost btn--small" type="button" onClick={() => apiCall({ device: k, on: false }, "Бан устройства снят.")}>Снять</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 style={{ fontSize: 13, color: "var(--accent)", margin: "0 0 6px" }}>По IP:</h3>
                {ipsList.length === 0 ? (
                  <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: 0 }}>— пока никого —</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {ipsList.map((k) => (
                      <div key={k} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, fontSize: 13 }}>
                        <span style={{ wordBreak: "break-all" }}>{k}</span>
                        <button className="btn btn--ghost btn--small" type="button" onClick={() => apiCall({ ip: k, on: false }, "Бан IP снят.")}>Снять</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 style={{ fontSize: 13, color: "var(--accent)", margin: "0 0 6px" }}>Кто заходил:</h3>
                {visitorsList.length === 0 ? (
                  <p style={{ fontSize: 13, color: "var(--ink-muted)", margin: 0 }}>— пока пусто —</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 220, overflowY: "auto" }}>
                    {visitorsList.map((v, i) => (
                      <div
                        key={i}
                        style={{
                          fontSize: 12,
                          color: "var(--ink-muted)",
                          padding: "6px 10px",
                          borderRadius: 8,
                          background: "rgba(0, 0, 0, 0.22)",
                          wordBreak: "break-all",
                        }}
                      >
                        {v}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
