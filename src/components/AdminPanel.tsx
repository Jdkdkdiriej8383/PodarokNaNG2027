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
    <section className="section" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <div className="container">
        <button className="btn btn--ghost" type="button" onClick={onBack}>
          ← Назад на сайт
        </button>
        <h1 style={{ textAlign: "center", marginBottom: 8 }}>Админка v40</h1>
        <p className="sub" style={{ textAlign: "center", marginBottom: 16 }}>Сайт «Новый год 2027»</p>

        {gateLocked && (
          <div style={{ position: "fixed", inset: 0, zIndex: 10, background: "#071a18", color: "#fff6ec", padding: "32px 20px", textAlign: "center" }}>
            <h1 style={{ fontSize: 22 }}>Доступ закрыт</h1>
            <p style={{ color: "#b7c9c2" }}>Админка работает только внутри бота и только для владельца.</p>
            <p style={{ color: "#b7c9c2" }}>Открой её кнопкой «Админка» в боте.</p>
            <p style={{ color: "#6e877f", fontSize: 12, marginTop: 20 }}>
              TG: {auth.hasTg ? "да" : "нет"} · ID: {auth.userId ?? "нет"}
            </p>
          </div>
        )}

        {!gateLocked && (
          <>
            <div className="status" style={{ textAlign: "center" }}>{status}</div>
            <div className="msg" style={{ textAlign: "center", color: "#f2c76e", marginBottom: 16 }}>{msg}</div>

            <button
              className="btn btn--primary"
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
            <button className="btn" type="button" onClick={() => apiCall({ cmd: "fireworks" }, "Салют у всех!")}>Салют у всех</button>
            <button className="btn" type="button" onClick={() => apiCall({ cmd: "stopMusic" }, "Музыка остановлена у всех.")}>Остановить музыку у всех</button>
            <button className="btn" type="button" onClick={() => apiCall({ snow: !snowToggle }, `Снег ${!snowToggle ? "включён" : "выключен"}`)}>Снег вкл / выкл у всех</button>

            <label style={{ display: "block", fontSize: 13, color: "#b7c9c2", margin: "16px 0 6px" }}>Надпись на сайте</label>
            <input
              id="banner-input"
              type="text"
              placeholder="Новый год 2027"
              maxLength={120}
              value={bannerText}
              onChange={(e) => setBannerText(e.target.value)}
              style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(242,199,110,.45)", background: "rgba(255,255,255,.07)", color: "#fff6ec", font: "inherit", fontSize: 16, marginBottom: 10 }}
            />
            <button className="btn" type="button" onClick={() => apiCall({ banner: bannerText }, "Надпись показана.")}>Показать надпись</button>
            <button className="btn" type="button" onClick={() => { setBannerText(""); apiCall({ banner: "" }, "Надпись скрыта."); }}>Скрыть надпись</button>

            <p style={{ fontSize: 12, color: "#8fa79d", textAlign: "center", marginTop: 14 }}>
              Команды доходят до открытых сайтов за 5 секунд.
            </p>

            <h2 style={{ fontSize: 17, margin: "22px 0 6px" }}>Баны</h2>
            <p className="sub" style={{ marginBottom: 10 }}>Забанить можно по id устройства или по IP из списка внизу. Разбан — кнопкой рядом.</p>

            <h3 style={{ fontSize: 14, marginBottom: 6 }}>Забанены по устройству:</h3>
            {bansList.length === 0 ? <p>— пока никого —</p> : (
              <div>
                {bansList.map((k) => (
                  <div key={k} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                    <span>{k}</span>
                    <button className="btn btn--ghost btn--small" type="button" onClick={() => apiCall({ device: k, on: false }, "Бан устройства снят.")}>Снять</button>
                  </div>
                ))}
              </div>
            )}

            <h3 style={{ fontSize: 14, margin: "14px 0 6px" }}>Забанены по IP:</h3>
            {ipsList.length === 0 ? <p>— пока никого —</p> : (
              <div>
                {ipsList.map((k) => (
                  <div key={k} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                    <span>{k}</span>
                    <button className="btn btn--ghost btn--small" type="button" onClick={() => apiCall({ ip: k, on: false }, "Бан IP снят.")}>Снять</button>
                  </div>
                ))}
              </div>
            )}

            <h3 style={{ fontSize: 14, margin: "14px 0 6px" }}>Кто заходил:</h3>
            {visitorsList.length === 0 ? <p>— пока пусто —</p> : (
              <div>
                {visitorsList.map((v, i) => (
                  <div key={i} style={{ marginBottom: 6 }}>{v}</div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
