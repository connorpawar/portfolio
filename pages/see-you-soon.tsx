import React, { FC, useEffect, useState } from "react";
import Head from "next/head";
import { NextSeo } from "next-seo";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";
import { ManFigure, WomanFigure } from "@components/Countdown/Figures";
import { Cat, Dog } from "@components/Countdown/Pets";

// Unlisted page: nothing on the site links here and it is marked noindex.
// Dates live in the query string (?to=...&from=...) so a shared link carries
// them, with localStorage as a fallback for when the bare URL is typed.

const STORAGE_KEY = "see-you-soon";
const MAN_NAME = "Connor";
const WOMAN_NAME = "Alexa";
const MAN_COLOR = "#3b82c4";
const WOMAN_COLOR = "#e0609a";
const PET_COLOR = "#9ca3af";
const FIG_H = 120;
const FIG_W = FIG_H / 2;
const DOG_H = 58;
const CAT_H = 40;
// Gap from centre to just outside each figure, where the pets stop.
const PET_OFFSET = (FIG_W * 0.42) / 2 + FIG_W * 0.45;
const ARM_REST = 8;
const ARM_RAISED = 150;
const ARM_HUG = 105;
const ARM_HUG_OUTER = 25;

type Dates = { to: string; from: string };

const pad = (n: number) => String(n).padStart(2, "0");

// Format for <input type="datetime-local"> in local time.
const toLocalInput = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;

const parse = (v: string) => {
  const t = new Date(v).getTime();
  return Number.isNaN(t) ? null : t;
};

// Accept "2027-01-15" or "2027-01-15T14:30" from the URL and return the
// datetime-local form. Date-only values mean local midnight (new Date() would
// otherwise read them as UTC).
const fromParam = (v: unknown): string | null => {
  if (typeof v !== "string") return null;
  const m = v.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?$/);
  if (!m) return null;
  const value = `${m[1]}T${m[2] ?? "00:00"}`;
  return parse(value) === null ? null : value;
};

// Keep shared links short: drop the time when it's midnight.
const toParam = (v: string) => v.replace(/T00:00$/, "");

const loadStored = (): Partial<Dates> => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
};

const breakdown = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
};

export const SeeYouSoon: FC = () => {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [dates, setDates] = useState<Dates | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [copied, setCopied] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Initialise once the router has the query: URL > localStorage > defaults.
  useEffect(() => {
    if (!router.isReady || dates) return;
    const stored = loadStored();
    const q = router.query;
    const to =
      fromParam(q.to) ||
      stored.to ||
      toLocalInput(new Date(Date.now() + 30 * 86400000));
    const from = fromParam(q.from) || stored.from || toLocalInput(new Date());
    save({ to, from });
  }, [router.isReady, router.query, dates]);

  // Store locally and mirror into the URL, so the address bar is always a
  // link that reproduces exactly this countdown.
  const save = (next: Dates) => {
    setDates(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    router.replace(
      { query: { from: toParam(next.from), to: toParam(next.to) } },
      undefined,
      { shallow: true }
    );
  };

  const update = (patch: Partial<Dates>) =>
    save({ ...dates, ...patch } as Dates);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  };

  if (!mounted || !dates) return null;

  const light = resolvedTheme === "light";
  const bgColor = light ? "white" : "#152427";
  const textColor = light ? "black" : "white";
  const trackColor = light ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.1)";

  const toMs = parse(dates.to) ?? now;
  const fromMs = parse(dates.from) ?? now;
  const span = toMs - fromMs;
  const progress =
    span > 0 ? Math.min(1, Math.max(0, (now - fromMs) / span)) : 1;
  const together = now >= toMs;
  const armAngle = together
    ? ARM_HUG
    : ARM_REST + (ARM_RAISED - ARM_REST) * progress;
  const outerArmAngle = together ? ARM_HUG_OUTER : armAngle;
  const left = breakdown(toMs - now);

  // Figures ride the leading edge of each fill. At 100% their centres sit a
  // bit less than one body-width apart so the raised arms overlap into a hug.
  const travel = `calc(${progress} * (50% - ${FIG_W * 0.42}px))`;
  // Names sit centred under each figure, then slide to the outside of it as
  // the figures meet so the two labels never overlap.
  const nameShift = 50 + 50 * progress;
  const nameStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    fontSize: "0.95em",
    fontWeight: 600,
    whiteSpace: "nowrap",
    transition: "left 0.8s ease, right 0.8s ease, transform 0.8s ease",
  };

  // Equal-width columns that wrap into a matching stack on phones.
  const labelStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    width: 240,
    maxWidth: "100%",
  };

  const inputStyle: React.CSSProperties = {
    background: "transparent",
    color: textColor,
    border: `1px solid ${light ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.25)"}`,
    borderRadius: 8,
    padding: "6px 10px",
    fontFamily: "inherit",
    fontSize: "1em",
    colorScheme: light ? "light" : "dark",
    boxSizing: "border-box",
    width: "100%",
  };

  return (
    <>
      <NextSeo noindex nofollow />
      <Head>
        <title>See you soon</title>
      </Head>
      <style>{`
        @keyframes heartPop {
          0%   { opacity: 0; transform: translate(-50%, 10px) scale(0.4); }
          60%  { opacity: 1; transform: translate(-50%, -6px) scale(1.15); }
          100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        @keyframes heartBeat {
          0%, 100% { transform: translate(-50%, 0) scale(1); }
          50%      { transform: translate(-50%, 0) scale(1.12); }
        }
        .syn-heart {
          animation: heartPop 0.7s ease-out, heartBeat 1.4s ease-in-out 0.7s infinite;
        }
        .syn-time {
          font-variant-numeric: tabular-nums;
        }
      `}</style>

      <main
        style={{
          background: bgColor,
          color: textColor,
          minHeight: "calc(100vh - 100px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          padding: "48px 24px",
          // the dog runs in from off-screen; don't let it add a scrollbar
          overflowX: "clip",
        }}
      >
        <div style={{ textAlign: "center" }}>
          {!together && (
            <div
              className="syn-time"
              style={{
                display: "flex",
                gap: "clamp(16px, 4vw, 40px)",
                justifyContent: "center",
              }}
            >
              {(
                [
                  ["days", left.days],
                  ["hours", left.hours],
                  ["minutes", left.minutes],
                  ["seconds", left.seconds],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <div
                    style={{
                      fontSize: "clamp(2em, 7vw, 3.5em)",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {label === "days" ? value : pad(value)}
                  </div>
                  <div style={{ fontSize: "0.85em", opacity: 0.55 }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div style={{ fontSize: "1.1em", opacity: 0.6, marginTop: 12 }}>
            {together ? "together at last" : "until we're together"}
          </div>
        </div>

        {/* Progress bar with figures */}
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          aria-label="Time until the next visit"
          style={{
            width: "100%",
            maxWidth: 1100,
            padding: `0 ${FIG_W / 2}px`,
          }}
        >
          <div style={{ position: "relative", height: FIG_H + 8 }}>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: travel,
                transform: "translateX(-50%)",
                transition: "left 0.8s ease",
              }}
            >
              <ManFigure
                color={MAN_COLOR}
                armAngle={armAngle}
                outerArmAngle={outerArmAngle}
                height={FIG_H}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: travel,
                transform: "translateX(50%)",
                transition: "right 0.8s ease",
              }}
            >
              <WomanFigure
                color={WOMAN_COLOR}
                armAngle={armAngle}
                outerArmAngle={outerArmAngle}
                height={FIG_H}
              />
            </div>
            {together && (
              <div
                className="syn-heart"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: -48,
                  fontSize: 40,
                  color: WOMAN_COLOR,
                }}
                aria-hidden
              >
                ♥
              </div>
            )}
            {together && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  // just past Alexa's hem, facing the couple
                  left: `calc(50% + ${PET_OFFSET}px)`,
                }}
              >
                <Dog color={PET_COLOR} height={DOG_H} />
              </div>
            )}
            {together && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  // just outside Connor, facing the couple
                  right: `calc(50% + ${PET_OFFSET}px)`,
                }}
              >
                <Cat color={PET_COLOR} height={CAT_H} />
              </div>
            )}
          </div>
          <div
            style={{
              position: "relative",
              height: 18,
              borderRadius: 9,
              background: trackColor,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "0 auto 0 0",
                width: `${progress * 50}%`,
                background: `linear-gradient(90deg, ${MAN_COLOR}99, ${MAN_COLOR})`,
                transition: "width 0.8s ease",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: "0 0 0 auto",
                width: `${progress * 50}%`,
                background: `linear-gradient(270deg, ${WOMAN_COLOR}99, ${WOMAN_COLOR})`,
                transition: "width 0.8s ease",
              }}
            />
          </div>
          <div style={{ position: "relative", height: 22, marginTop: 8 }}>
            <div
              style={{
                ...nameStyle,
                left: travel,
                transform: `translateX(-${nameShift}%)`,
                color: MAN_COLOR,
              }}
            >
              {MAN_NAME}
            </div>
            <div
              style={{
                ...nameStyle,
                right: travel,
                transform: `translateX(${nameShift}%)`,
                color: WOMAN_COLOR,
              }}
            >
              {WOMAN_NAME}
            </div>
          </div>
          <div
            style={{
              textAlign: "center",
              marginTop: 8,
              opacity: 0.55,
              fontSize: "0.9em",
            }}
          >
            {Math.floor(progress * 100)}% of the way there
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <label style={labelStyle}>
            <span style={{ fontSize: "0.85em", opacity: 0.6 }}>
              Last together
            </span>
            <input
              type="datetime-local"
              value={dates.from}
              max={dates.to}
              onChange={(e) =>
                e.target.value && update({ from: e.target.value })
              }
              style={inputStyle}
            />
          </label>
          <label style={labelStyle}>
            <span style={{ fontSize: "0.85em", opacity: 0.6 }}>Next visit</span>
            <input
              type="datetime-local"
              value={dates.to}
              min={dates.from}
              onChange={(e) => e.target.value && update({ to: e.target.value })}
              style={inputStyle}
            />
          </label>
        </div>

        <button
          onClick={copyLink}
          style={{
            ...inputStyle,
            cursor: "pointer",
            padding: "8px 18px",
            width: "auto",
            marginTop: -24,
          }}
        >
          {copied ? "Link copied ♥" : "Copy link to share"}
        </button>
      </main>
    </>
  );
};

export default SeeYouSoon;
