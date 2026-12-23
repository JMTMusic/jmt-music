"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { portfolio, DEFAULT_TRACK } from "@/lib/tracks";

const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const PlayIcon = ({ size }) => (
  <svg width={size[0]} height={size[1]} viewBox="0 0 12 14" aria-hidden="true"><path d="M2 1.5v11l9-5.5z" fill="currentColor" /></svg>
);
const SkipIcon = ({ back }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M1.5 1.5v11l8-5.5z" fill="currentColor" /><rect x="10.5" y="1.5" width="2" height="11" fill="currentColor" />
  </svg>
);
const PauseIcon = ({ size }) => (
  <svg width={size[0]} height={size[1]} viewBox="0 0 14 16" aria-hidden="true"><rect x="1" y="1" width="4" height="14" fill="currentColor" /><rect x="9" y="1" width="4" height="14" fill="currentColor" /></svg>
);

export function Player({ variant = "home" }) {
  const work = variant === "work";
  const [currentId, setCurrentId] = useState(portfolio.some((t) => t.id === DEFAULT_TRACK) ? DEFAULT_TRACK : portfolio[0]?.id);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [genre, setGenre] = useState("All");
  const audioRef = useRef(null);

  useEffect(() => () => { audioRef.current?.pause(); audioRef.current = null; }, []);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = "none";
      a.addEventListener("timeupdate", () => setT(a.currentTime));
      a.addEventListener("ended", () => { setPlaying(false); setT(0); });
      a.addEventListener("pause", () => setPlaying(false));
      a.addEventListener("play", () => setPlaying(true));
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const toggle = (track) => {
    const a = getAudio();
    if (currentId === track.id && playing) { a.pause(); return; }
    if (currentId !== track.id || !a.src) { a.src = track.audio; setT(0); }
    setCurrentId(track.id);
    setPlaying(true);
    a.play().catch(() => setPlaying(false));
  };

  // Start a track from the beginning and play it.
  const go = (track) => {
    const a = getAudio();
    if (currentId !== track.id || !a.src) a.src = track.audio;
    a.currentTime = 0; setT(0);
    setCurrentId(track.id);
    setPlaying(true);
    a.play().catch(() => setPlaying(false));
  };

  const current = portfolio.find((x) => x.id === currentId) ?? portfolio[0];
  const genres = useMemo(() => ["All", ...new Set(portfolio.map((x) => x.genre))], []);
  const shown = genre === "All" ? portfolio : portfolio.filter((x) => x.genre === genre);
  const dur = current.duration || 1;
  const frac = t / dur;
  const isPlaying = playing;

  const chips = (
    <div role="group" aria-label="Filter by genre" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: work ? 0 : "16px" }}>
      {genres.map((n) => {
        const on = n === genre;
        return (
          <button key={n} type="button" className="chip" onClick={() => setGenre(n)} aria-pressed={on}
            style={{ minHeight: work ? 34 : 32, padding: work ? "0 15px" : "0 14px", borderRadius: 999, border: `1px solid ${on ? "#0b0b0b" : "#d4d4cf"}`, background: on ? "#0b0b0b" : "transparent", color: on ? "#ffffff" : "#0b0b0b", font: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            {n}
          </button>
        );
      })}
    </div>
  );

  const wave = (
    <div aria-hidden="true" style={{ marginTop: work ? 40 : 20, height: work ? 120 : 48, display: "flex", alignItems: "center", gap: work ? 3 : 2 }}>
      {current.peaks.map((v, i) => (
        <i key={i} style={{ display: "block", flex: 1, minWidth: 0, height: `${Math.round(v * 100)}%`, borderRadius: 2, background: (i + 0.5) / current.peaks.length <= frac ? "#2559B8" : "#d6d6d0" }} />
      ))}
    </div>
  );

  // Skip within the tracks currently listed (respects the genre filter).
  const queue = shown.some((x) => x.id === current.id) ? shown : portfolio;
  const step = (dir) => {
    const i = queue.findIndex((x) => x.id === current.id);
    go(queue[(i + dir + queue.length) % queue.length]);
  };
  // Back: restart if more than 3 seconds in, otherwise go to the previous track.
  const back = () => {
    const a = audioRef.current;
    if (a && a.src && a.currentTime > 3) { a.currentTime = 0; setT(0); return; }
    step(-1);
  };
  const skipButton = (dir) => (
    <button type="button" className="skip" onClick={dir < 0 ? back : () => step(1)}
      aria-label={dir < 0 ? "Restart or previous track" : "Next track"} title={dir < 0 ? "Restart / previous" : "Next"}
      style={{ width: 40, height: 40, flex: "none", borderRadius: "50%", border: "1px solid #d4d4cf", background: "transparent", color: "#0b0b0b", display: "grid", placeItems: "center", cursor: "pointer" }}>
      <SkipIcon back={dir < 0} />
    </button>
  );
  const controls = (size) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
      {skipButton(-1)}{bigButton(size, [11, 13])}{skipButton(1)}
    </div>
  );

  const bigButton = (size, icon) => (
    <button type="button" onClick={() => toggle(current)} aria-label={`${isPlaying ? "Pause" : "Play"} ${current.title}`}
      style={{ width: size, height: size, flex: "none", borderRadius: "50%", border: 0, background: "#0b0b0b", color: "#ffffff", display: "grid", placeItems: "center", cursor: "pointer" }}>
      {isPlaying ? <PauseIcon size={icon} /> : <PlayIcon size={icon} />}
    </button>
  );

  const list = (
    <div style={{ marginTop: work ? 20 : 22, borderTop: "1px solid #e4e4e0" }}>
      {shown.map((tr) => {
        const on = tr.id === current.id;
        const trPlaying = on && isPlaying;
        const ring = work ? 36 : 32;
        return (
          <button key={tr.id} type="button" className="tr" onClick={() => toggle(tr)} aria-label={`${trPlaying ? "Pause" : "Play"} ${tr.title}`} aria-pressed={trPlaying}
            style={{ width: "100%", display: "grid", gridTemplateColumns: `${ring}px minmax(0, 1fr) auto`, alignItems: "center", gap: 16, padding: work ? "16px 8px" : "14px 8px", border: 0, borderBottom: "1px solid #ececE8", background: "transparent", color: "#0b0b0b", font: "inherit", textAlign: "left", cursor: "pointer" }}>
            <span style={{ width: ring, height: ring, borderRadius: "50%", border: `1px solid ${on ? "#2559B8" : "#d4d4cf"}`, background: on ? "#2559B8" : "transparent", color: on ? "#ffffff" : "#0b0b0b", display: "grid", placeItems: "center" }}>
              {trPlaying ? <PauseIcon size={work ? [11, 13] : [9, 11]} /> : <PlayIcon size={work ? [11, 13] : [9, 11]} />}
            </span>
            <span style={{ minWidth: 0 }}>
              <span style={{ fontSize: work ? 18 : 16, fontWeight: 500, color: on ? "#2559B8" : "#0b0b0b" }}>{tr.title}</span>
              <span style={{ marginLeft: 10, fontSize: 13, color: "#8a8a85" }}>{tr.genre}</span>
            </span>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#6b6b6b" }}>{fmt(tr.duration)}</span>
          </button>
        );
      })}
    </div>
  );

  const times = (fs) => (
    <>
      <span>{fmt(t)}</span><span>{fmt(current.duration)}</span>
    </>
  );

  if (work) {
    return (
      <div className="card" style={{ background: "#ffffff", borderRadius: 24, border: "1px solid rgba(11,11,11,0.06)", padding: "clamp(24px, 5vw, 48px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "40px 56px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#6b6b6b" }}>Now playing</p>
          <p style={{ margin: "14px 0 0", fontSize: "clamp(34px, 5vw, 52px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{current.title}</p>
          <p style={{ margin: "10px 0 0", fontSize: 15, color: "#6b6b6b" }}>Produced by JMT Music <span style={{ color: "#2559B8" }}>· {current.genre}</span></p>
          {wave}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 24 }}>
            {controls(64)}
            <div style={{ flex: 1, display: "flex", justifyContent: "space-between", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "#6b6b6b" }}>{times()}</div>
          </div>
        </div>
        <div>
          {chips}
          {list}
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ background: "#ffffff", borderRadius: 20, padding: "clamp(20px, 5vw, 36px)", border: "1px solid rgba(11,11,11,0.06)" }}>
      <p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>Recent work</p>
      {chips}
      <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 24 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: "-0.01em" }}>{current.title}</p>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "#6b6b6b" }}>Produced by JMT Music <span style={{ color: "#2559B8" }}>· {current.genre}</span></p>
        </div>
        {controls(56)}
      </div>
      {wave}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#6b6b6b" }}>{times()}</div>
      {list}
    </div>
  );
}
