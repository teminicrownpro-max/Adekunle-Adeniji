"""Join the phrase WAVs into one narration track and build the MP4.

Usage: python assemble.py <out.mp4> [tempo]
tempo < 1 slows the speech (ffmpeg atempo keeps the pitch).
"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
S = os.environ.get("NARRATION_WORK", os.path.join(os.path.dirname(os.path.abspath(__file__)), "work"))  # holds narr/ and frames/
import numpy as np, soundfile as sf
from script import SLIDES

SR = 24000
out_mp4 = sys.argv[1]
tempo = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
LEAD, TAIL, COMMA, STOP, LIST = 0.45, 0.9, 0.28, 0.5, 0.35
TARGET_RMS = 10 ** (-21 / 20)

work = f"{S}/video"; os.makedirs(work, exist_ok=True)
sil = lambda s: np.zeros(int(s * SR), np.float32)

track, bounds = [], []
for si, phrases in enumerate(SLIDES, 1):
    parts = [sil(LEAD)]
    for pi, text in enumerate(phrases, 1):
        w, sr = sf.read(f"{S}/narr/s{si:02d}_{pi:02d}.wav", dtype="float32")
        assert sr == SR
        w = w - w.mean()
        rms = np.sqrt(np.mean(w ** 2)) + 1e-9
        w = w * min(TARGET_RMS / rms, 0.95 / (np.abs(w).max() + 1e-9))
        f = int(0.01 * SR)  # 10 ms fades against clicks
        w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f)
        parts.append(w)
        if pi < len(phrases):
            last = text.rstrip()[-1]
            short = len(text.split()) <= 2 and last == "."  # "One." "Two." list markers
            parts.append(sil(LIST if short else COMMA if last in ",:" else STOP))
    parts.append(sil(TAIL + (1.0 if si == len(SLIDES) else 0)))
    seg = np.concatenate(parts)
    bounds.append(len(seg) / SR)
    track.append(seg)

raw = f"{work}/narration_raw.wav"
sf.write(raw, np.concatenate(track), SR, subtype="PCM_16")

# tempo + loudness (EBU R128, -16 LUFS for speech on laptops/phones)
af = (f"atempo={tempo}," if tempo != 1.0 else "") + "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000"
nar = f"{work}/narration.wav"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", af, "-ar", "48000", nar], check=True)

# slide durations scaled by the tempo change
durs = [b / tempo for b in bounds]
lst = f"{work}/slides.txt"
with open(lst, "w") as fh:
    for si, d in enumerate(durs, 1):
        fh.write(f"file '{S}/frames/slide-{si:02d}.png'\nduration {d:.3f}\n")
    fh.write(f"file '{S}/frames/slide-{len(durs):02d}.png'\n")

subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", lst, "-i", nar,
    "-vf", "scale=1920:1080:flags=lanczos,format=yuv420p,fps=30",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-tune", "stillimage",
    "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out_mp4], check=True)

t = 0
for si, d in enumerate(durs, 1):
    print(f"slide {si:2d}: {int(t//60)}:{t%60:04.1f} +{d:5.1f}s")
    t += d
print(f"total {int(t//60)}:{t%60:04.1f}")
json.dump({"tempo": tempo, "slide_durations": durs, "total": t}, open(f"{work}/timing.json", "w"), indent=1)
