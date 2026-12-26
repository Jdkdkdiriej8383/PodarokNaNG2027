import { useState, useEffect, useCallback, useRef } from "react";
import { FLAG_URL, OWNER_ID } from "../data";

type TgUser = { id?: number | string };
type TgWebApp = {
  ready: () => void;
  expand: () => void;
  initDataUnsafe?: { user?: TgUser };
};

interface VisitorEntry {
  id: string;
  ip: string;
  when: string;
}

function ipKey(ip: string): string {
  return String(ip || "").replace(/[^a-zA-Z0-9]/g, "_") || "unknown";
}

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
  const [busy, setBusy] = useState(false);
  const [bansList, setBansList] = useState<string[]>([]);
  const [ipsList, setIpsList] = useState<string[]>([]);
  const [visitorsList, setVisitorsList] = useState<VisitorEntry[]>([]);
  const [bannerText, setBannerText] = useState("");
  const [snowToggle, setSnowToggle] = useState(true);
  const [cdLeft, setCdLeft] = useState(0);
  const animCdUntilRef = useRef(0);

  const renderStatus = useCallback((flag: Record<string, unknown>) => {
    const snow = flag.snow === false ? "выкл" : "вкл";
    const anim = flag.on ? "Анимация включена у всех." : "Анимация выключена.";
    const banner = typeof flag.banner === "string" && flag.banner ? ` Надпись: «${flag.banner}».` : "";
    setStatus(`${anim} Снег: ${snow}.${banner}`);
    setSnowToggle(flag.snow !== false);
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

    const items: VisitorEntry[] = Object.keys(vis)
      .slice(0, 40)
      .map((k) => {
        const r = vis[k] || {};
        return {
          id: k,
          ip: r.ip || "?",
          when: r.last ? new Date(r.last).toLocaleString("ru-RU") : "?",
        };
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
    const initial = window.setTimeout(() => {
      if (!cancelled) void loadEverything();
    }, 0);
    const statusTimer = window.setInterval(() => {
      if (!cancelled) void loadEverything();
    }, 5000);
    return () => {
      cancelled = true;
      clearTimeout(initial);
      clearInterval(statusTimer);
    };
  }, [isOwner, loadEverything]);

  useEffect(() => {
    if (cdLeft <= 0) return;
    const t = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((animCdUntilRef.current - Date.now()) / 1000));
      setCdLeft(left);
    }, 500);
    return () => clearInterval(t);
  }, [cdLeft]);

  const writeState = async (patch: Record<string, unknown>, doneText: string) => {
    if (!isOwner) {
      setMsg("Доступ только для владельца в боте.");
      return;
    }
    if (busy) return;
    setBusy(true);
    setMsg("Секунду…");
    try {
      const freshRes = await fetch(FLAG_URL, { cache: "no-store" });
      const fresh = (await freshRes.json()) as Record<string, unknown>;
      const payload: Record<string, unknown> = { ...fresh, src: "admin", v: Date.now(), ...patch };
      if (patch.cmd) {
        payload.cmdV = Date.now();
      } else if (payload.cmd) {
        payload.cmd = "";
        payload.cmdV = 0;
      }
      const res = await fetch(FLAG_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("bad " + res.status);
      await loadEverything();
      setMsg(doneText || "Готово.");
    } catch {
      setMsg("Не получилось. Проверь интернет и попробуй ещё раз.");
    } finally {
      setBusy(false);
    }
  };

  const patchBans = async (patch: { device?: string; ip?: string; on: boolean }, doneText: string) => {
    if (!isOwner || busy) return;
    setBusy(true);
    setMsg("Секунду…");
    try {
      const freshRes = await fetch(FLAG_URL, { cache: "no-store" });
      const fresh = (await freshRes.json()) as Record<string, unknown>;
      const bans = fresh.bans && typeof fresh.bans === "object" ? { ...(fresh.bans as Record<string, unknown>) } : {};
      const banIps = fresh.banIps && typeof fresh.banIps === "object" ? { ...(fresh.banIps as Record<string, unknown>) } : {};
      if (patch.device) {
        if (patch.on) bans[patch.device] = { by: "owner", at: Date.now() };
        else delete bans[patch.device];
      }
      if (patch.ip) {
        if (patch.on) banIps[patch.ip] = { by: "owner", at: Date.now() };
        else delete banIps[patch.ip];
      }
      const res = await fetch(FLAG_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fresh, bans, banIps, v: Date.now() }),
      });
      if (!res.ok) throw new Error("bad " + res.status);
      await loadEverything();
      setMsg(doneText);
    } catch {
      setMsg("Не получилось обновить баны.");
    } finally {
      setBusy(false);
    }
  };

  const handleToggleAnim = () => {
    if (Date.now() < animCdUntilRef.current) {
      setMsg("Подожди, ещё не время.");
      return;
    }
    animCdUntilRef.current = Date.now() + 60000;
    setCdLeft(60);
    void writeState(
      { on: true, animV: Date.now(), cmd: "" },
      "Анимация включена у всех. Выключить её кнопкой нельзя."
    );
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
                disabled={busy || cdLeft > 0}
                onClick={handleToggleAnim}
              >
                {cdLeft > 0 ? `Анимацию включили (${cdLeft} сек)` : "Включить анимацию у всех"}
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <button
                  className="btn btn--ghost"
                  style={{ width: "100%" }}
                  type="button"
                  disabled={busy}
                  onClick={() => void writeState({ cmd: "fireworks" }, "Салют у всех!")}
                >
                  Салют у всех
                </button>
                <button
                  className="btn btn--ghost"
                  style={{ width: "100%" }}
                  type="button"
                  disabled={busy}
                  onClick={() => void writeState({ snow: !snowToggle }, `Снег ${!snowToggle ? "включён" : "выключен"}.`)}
                >
                  {snowToggle ? "Выкл. снег" : "Вкл. снег"}
                </button>
              </div>

              <button
                className="btn btn--ghost"
                style={{ width: "100%" }}
                type="button"
                disabled={busy}
                onClick={() => void writeState({ cmd: "stopMusic" }, "Музыка остановлена у всех.")}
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
                  disabled={busy}
                  onClick={() => void writeState({ banner: bannerText.trim() }, "Надпись показана.")}
                >
                  Показать
                </button>
                <button
                  className="btn btn--ghost btn--small"
                  style={{ width: "100%" }}
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setBannerText("");
                    void writeState({ banner: "" }, "Надпись скрыта.");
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
                  Забанить можно по ID устройства или по IP из списка ниже.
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
                        <button className="btn btn--ghost btn--small" type="button" disabled={busy} onClick={() => void patchBans({ device: k, on: false }, "Бан устройства снят.")}>Снять</button>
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
                        <button className="btn btn--ghost btn--small" type="button" disabled={busy} onClick={() => void patchBans({ ip: k, on: false }, "Бан IP снят.")}>Снять</button>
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
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 260, overflowY: "auto" }}>
                    {visitorsList.map((v) => (
                      <div
                        key={v.id}
                        style={{
                          fontSize: 12,
                          color: "var(--ink-muted)",
                          padding: "8px 10px",
                          borderRadius: 8,
                          background: "rgba(0, 0, 0, 0.22)",
                          display: "flex",
                          flexDirection: "column",
                          gap: 6,
                        }}
                      >
                        <div style={{ wordBreak: "break-all", color: "var(--ink)" }}>
                          {v.id} · IP: {v.ip} · {v.when}
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <button
                            className="btn btn--ghost btn--small"
                            type="button"
                            disabled={busy}
                            onClick={() => void patchBans({ device: v.id, on: true }, "Устройство забанено.")}
                          >
                            Забанить устройство
                          </button>
                          {v.ip && v.ip !== "?" && (
                            <button
                              className="btn btn--ghost btn--small"
                              type="button"
                              disabled={busy}
                              onClick={() => void patchBans({ ip: ipKey(v.ip), on: true }, "IP забанен.")}
                            >
                              Забанить IP
                            </button>
                          )}
                        </div>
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
