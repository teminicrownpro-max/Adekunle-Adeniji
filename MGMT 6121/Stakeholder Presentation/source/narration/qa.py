import re, numpy as np, torch, torchaudio
from faster_whisper import WhisperModel
_asr = None
def asr(w, sr=24000, max_tokens=None, beam=5):
    global _asr
    if _asr is None: _asr = WhisperModel("Systran/faster-whisper-small.en", device="cpu", compute_type="int8", cpu_threads=4)
    a16 = torchaudio.functional.resample(torch.from_numpy(w), sr, 16000).numpy()
    kw = {"max_new_tokens": max_tokens} if max_tokens else {}
    segs, _ = _asr.transcribe(a16, beam_size=beam, language="en", condition_on_previous_text=False,
                              without_timestamps=True, **kw)
    return " ".join(s.text.strip() for s in segs)
import inflect
_ie = inflect.engine()
def _num(m):
    t = m.group().replace(",", "")
    if re.fullmatch(r"(19|20)\d\d", t):
        return " " + _ie.number_to_words(t, group=2) + " "
    return " " + _ie.number_to_words(t) + " "
def _ord(m):
    return " " + _ie.number_to_words(_ie.ordinal(m.group(1))) + " "
def norm(t):
    t = t.lower().replace("%", " percent ").replace("×", " times ")
    t = re.sub(r"(\d+)(?:st|nd|rd|th)\b", _ord, t)  # 4th -> fourth
    t = re.sub(r"\d[\d,]*(\.\d+)?", _num, t)
    t = t.replace("-", " ")
    t = re.sub(r"[^a-z ]", " ", t)
    return [w for w in t.split() if w not in ("and",)]
def wer(ref, hyp):
    r, h = norm(ref), norm(hyp)
    d = list(range(len(h)+1))
    for i in range(1, len(r)+1):
        prev, d[0] = d[0], i
        for j in range(1, len(h)+1):
            cur = min(d[j]+1, d[j-1]+1, prev + (r[i-1]!=h[j-1]))
            prev, d[j] = d[j], cur
    return d[len(h)]/max(1,len(r))
def _lev(a, b):
    d = list(range(len(b)+1))
    for i in range(1, len(a)+1):
        prev, d[0] = d[0], i
        for j in range(1, len(b)+1):
            cur = min(d[j]+1, d[j-1]+1, prev + (a[i-1]!=b[j-1]))
            prev, d[j] = d[j], cur
    return d[len(b)]
def cer(ref, hyp):
    """Letter error rate with spaces removed, so 'trans union' == 'transunion'."""
    r, h = "".join(norm(ref)), "".join(norm(hyp))
    return _lev(r, h)/max(1, len(r))
NUMW = set("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
           "seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand "
           "million point percent".split())
def nums(t):
    return [w for w in norm(t) if w in NUMW]
def num_mismatch(ref, hyp):
    """1 if the numbers heard differ from the numbers in the script, else 0."""
    return int(nums(ref) != nums(hyp))
