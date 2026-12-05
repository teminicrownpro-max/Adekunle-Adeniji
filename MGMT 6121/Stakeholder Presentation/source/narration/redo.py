"""Re-voice weak or reworded phrases with more takes.

A phrase is redone when its saved text differs from script.py, its score is
above LIMIT, or the numbers Whisper heard differ from the script. A redo replaces the saved take only if the text changed or the new
best take scores better. Usage: python redo.py [LIMIT] [SS_PP ...]
"""
import json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yarn_narration import WORK, SR, sf, takes_padded, wer, num_mismatch
from script import SLIDES

OUT = f"{WORK}/narr"
LIMIT = float(sys.argv[1]) if len(sys.argv) > 1 else 0.15
keys = set(sys.argv[2:])
TEMPS, GOOD = [0.4, 0.5, 0.45, 0.55], 0.12

t0 = time.time()
for si, phrases in enumerate(SLIDES, 1):
    for pi, text in enumerate(phrases, 1):
        key = f"{si:02d}_{pi:02d}"
        jp, wp = f"{OUT}/s{key}.json", f"{OUT}/s{key}.wav"
        old = json.load(open(jp)) if os.path.exists(jp) else None
        changed = old is None or old["text"] != text
        if old is not None and not changed:  # put the old take on the same scale (wrong numbers penalised)
            old["score"] = old["score"] + 0.25 * num_mismatch(text, old["asr"]) * (not old.get("redo"))
        if keys and key not in keys:
            continue
        if not keys and not changed and old["score"] <= LIMIT:
            continue
        best, tries = None, []
        for r, temp in enumerate(TEMPS):
            res, g = takes_padded(text, temp, seed=50000 + 1000 * si + 10 * pi + r)
            for sc, w, c, d, h in res:
                tries.append({"round": r, "score": round(sc, 3), "cer": round(c, 3), "dur": round(d, 2), "asr": h})
                if best is None or sc < best[0]:
                    best = (sc, w, c, d, h)
            if best is not None:
                print(f"[{time.time()-t0:6.0f}s] {key} redo r{r} n={len(res)} best {best[0]:.3f} "
                      f"(was {old['score'] if old else '-'}) | {text} -> {best[4]}", flush=True)
                if best[0] <= GOOD:
                    break
        if best is None or (not changed and best[0] >= old["score"]):
            print(f"           {key} kept the earlier take", flush=True)
            continue
        sf.write(wp, best[1], SR, subtype="FLOAT")
        json.dump({"text": text, "score": best[0], "cer": best[2], "wer": wer(text, best[4]), "dur": best[3],
                   "asr": best[4], "tries": tries, "redo": True}, open(jp, "w"), indent=1)
print("redo done", round(time.time() - t0), flush=True)
