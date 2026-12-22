#!/usr/bin/env python3
"""Regenerate lib/waveforms.json from the MP3s in public/audio.

Run after adding or replacing audio:  python3 scripts/generate-waveforms.py
Needs: python3 with numpy, and ffmpeg on the PATH.
"""
import json, pathlib, subprocess
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[1]
AUDIO = ROOT / "public" / "audio"
OUT = ROOT / "lib" / "waveforms.json"
HERO_TRACK = "days-gone-by"   # drawn as the fine line under the homepage hero
STRIP_TRACK = "spin"          # small bar strip on the Full Song Production card

def samples(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", "8000", "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768

def rms(a, n):
    return np.array([np.sqrt(np.mean(s * s)) if len(s) else 0 for s in np.array_split(a, n)])

tracks, hero, strip = {}, "", []
for mp3 in sorted(AUDIO.glob("*.mp3")):
    a = samples(mp3)
    # Warn about silent tails: the player shows the file's full length.
    loud = np.nonzero(np.abs(a) > 10 ** (-55 / 20))[0]
    tail = (len(a) - (loud[-1] if len(loud) else 0)) / 8000
    if tail > 1.5:
        print(f"WARNING: {mp3.name} ends with {tail:.1f}s of silence - trim it, e.g. "
              f"ffmpeg -i in.mp3 -t <seconds> -c copy out.mp3")
    r = rms(a, 56); lo = r.min() * 0.6; r = (r - lo) / max(r.max() - lo, 1e-9)
    tracks[mp3.stem] = {"duration": int(len(a) / 8000), "peaks": [round(0.2 + 0.8 * float(x) ** 0.85, 2) for x in r]}
    if mp3.stem == HERO_TRACK:
        p = rms(a, 240); p = (p / max(p.max(), 1e-9)) ** 0.8
        step = 1160 / (len(p) - 1)
        hero = " ".join(f"M{i*step:.1f} {36 - v*33:.1f}V{36 + v*33:.1f}" for i, v in enumerate(p))
    if mp3.stem == STRIP_TRACK:
        s = rms(a, 64); strip = [round(float(x / max(s.max(), 1e-9)), 2) for x in s]

OUT.write_text(json.dumps({"tracks": tracks, "hero": hero, "strip": strip}, separators=(",", ":")))
print(f"Wrote {OUT} for {len(tracks)} tracks")
