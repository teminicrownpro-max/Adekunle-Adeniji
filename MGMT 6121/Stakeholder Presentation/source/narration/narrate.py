"""Generate the narration, phrase by phrase, with YarnGPT v1 + the 'umar' voice.

Each phrase is generated as 'and <phrase> now' and only the codes of the real
words are decoded: the model blurs the first word after the voice prompt and
rushes the last word before it stops. Per phrase: 8 takes in one bf16 batch,
each transcribed by Whisper; keep the lowest letter error rate (plus a
duration sanity penalty); sample another batch while the best is poor.
Writes $NARRATION_WORK/narr/sSS_PP.wav (24 kHz float) and narr/sSS_PP.json; resumable.
Usage: python narrate.py [SS_PP ...]   (keys to redo; default: all missing)
"""
import json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yarn_narration import WORK, SR, sf, takes, takes_padded, wer
from script import SLIDES

OUT = f"{WORK}/narr"; os.makedirs(OUT, exist_ok=True)
TEMPS, GOOD, RETRY3 = [0.4, 0.5, 0.45], 0.12, 0.25
only = set(sys.argv[1:])

t0 = time.time()
for si, phrases in enumerate(SLIDES, 1):
    for pi, text in enumerate(phrases, 1):
        key = f"{si:02d}_{pi:02d}"
        jp, wp = f"{OUT}/s{key}.json", f"{OUT}/s{key}.wav"
        if (only and key not in only) or (not only and os.path.exists(jp)):
            continue
        best, tries = None, []
        for r, temp in enumerate(TEMPS):
            res, g = takes_padded(text, temp, seed=1000 * si + 10 * pi + r)
            for sc, w, c, d, h in res:
                tries.append({"round": r, "score": round(sc, 3), "cer": round(c, 3), "dur": round(d, 2), "asr": h})
                if best is None or sc < best[0]:
                    best = (sc, w, c, d, h)
            if best is None:
                print(f"[{time.time()-t0:6.0f}s] {key} r{r} no usable take", flush=True)
                continue
            print(f"[{time.time()-t0:6.0f}s] {key} r{r} gen {g:3.0f}s n={len(res)} best {best[0]:.3f} "
                  f"{best[3]:.1f}s | {text} -> {best[4]}", flush=True)
            if best[0] <= GOOD or (r == 1 and best[0] <= RETRY3):
                break
        if best is None:  # padded takes never matched the script: fall back to plain generation
            res, g = takes(text, 0.4, seed=1000 * si + 10 * pi + 9)
            for sc, w, c, d, h in res:
                tries.append({"round": 9, "score": round(sc, 3), "cer": round(c, 3), "dur": round(d, 2), "asr": h})
            best = min(res, key=lambda r: r[0])
            print(f"[{time.time()-t0:6.0f}s] {key} fallback best {best[0]:.3f} | {text} -> {best[4]}", flush=True)
        sf.write(wp, best[1], SR, subtype="FLOAT")
        json.dump({"text": text, "score": best[0], "cer": best[2], "wer": wer(text, best[4]), "dur": best[3],
                   "asr": best[4], "tries": tries}, open(jp, "w"), indent=1)
print("done", round(time.time() - t0), flush=True)
