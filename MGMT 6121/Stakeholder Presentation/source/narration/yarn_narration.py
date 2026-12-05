"""YarnGPT (v1) narration helpers: padded generation, take scoring, trimming.

Needs: pip install yarngpt==0.2.0 transformers==4.48.2 torch faster-whisper inflect soundfile
and the WavTokenizer decoder files (config yaml + wavtokenizer_large_speech_320_24k.ckpt)
in $NARRATION_WORK/models. Runs on CPU; bf16 is used when YARN_BF16=1 (default).
"""
import os
import re
import sys
import time
from difflib import SequenceMatcher

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402
import torch  # noqa: E402
from audiotokenizer import AudioTokenizer  # noqa: E402  (installed by the yarngpt wheel)
from transformers import AutoModelForCausalLM, StoppingCriteria, StoppingCriteriaList  # noqa: E402
from qa import asr, cer, num_mismatch, wer  # noqa: E402,F401

WORK = os.environ.get("NARRATION_WORK", os.path.join(os.path.dirname(os.path.abspath(__file__)), "work"))
CFG = f"{WORK}/models/wavtokenizer_mediumdata_frame75_3s_nq1_code4096_dim512_kmeans200_attn.yaml"
CKPT = f"{WORK}/models/wavtokenizer_large_speech_320_24k.ckpt"
SR = 24000
SPK, N = "umar", 8  # male Nigerian-accented voice; takes per batch

torch.set_num_threads(os.cpu_count() or 4)
tok = AudioTokenizer("saheedniyi/YarnGPT", CKPT, CFG)
DTYPE = torch.bfloat16 if os.environ.get("YARN_BF16", "1") == "1" else torch.float32
model = AutoModelForCausalLM.from_pretrained("saheedniyi/YarnGPT", torch_dtype=DTYPE).eval()


class StopMost(StoppingCriteria):
    """End the batch once all but two takes have finished: a runaway take is
    never the one we keep, and waiting for it doubles the time."""
    def __init__(self, start):
        self.start = start

    def __call__(self, input_ids, scores, **kw):
        done = (input_ids[:, self.start:] == 0).any(dim=1)
        if done.sum() >= input_ids.shape[0] - 2:
            return torch.ones_like(done)
        return done


def trim(w, thr_db=-42, pad=0.06):
    fr = int(0.02 * SR)
    if len(w) < fr * 3:
        return w
    e = np.array([np.sqrt(np.mean(w[i:i+fr]**2) + 1e-12) for i in range(0, len(w) - fr, fr)])
    db = 20 * np.log10(e / (e.max() + 1e-12))
    on = np.where(db > thr_db)[0]
    if len(on) == 0:
        return w
    a = max(0, on[0] * fr - int(pad * SR)); b = min(len(w), (on[-1] + 1) * fr + int(pad * SR))
    return w[a:b]


def score(text, w):
    n = len(text.split()); d = len(w) / SR
    h = asr(w, max_tokens=2 * n + 12, beam=3) if d > 0.2 else ""
    c = cer(text, h) + 0.25 * num_mismatch(text, h)  # a wrong number is a serious error
    hi, lo = 0.55 * n + 1.2, 0.18 * n
    pen = max(0, d - hi) / hi + max(0, lo - d) / max(lo, 0.1)
    return c + pen, c, d, h


def takes(text, temp, seed, spk=SPK, n_take=N, rp=1.1):
    ids = tok.tokenize_prompt(tok.create_prompt(text, spk))
    n = len(text.split())
    torch.manual_seed(seed)
    s = time.time()
    with torch.inference_mode():
        out = model.generate(input_ids=ids.repeat(n_take, 1), attention_mask=torch.ones_like(ids).repeat(n_take, 1),
                             do_sample=True, temperature=temp, repetition_penalty=rp,
                             max_new_tokens=32 * n + 90, pad_token_id=0, eos_token_id=0,
                             stopping_criteria=StoppingCriteriaList([StopMost(ids.shape[1])]))
    g = time.time() - s
    res = []
    for k in range(n_take):
        codes = tok.extract_integers(tok.tokenizer.decode(out[k][ids.shape[1]:]))
        if not codes:
            continue
        w = trim(tok.get_audio(codes).squeeze().numpy().astype(np.float32))
        sc, c, d, h = score(text, w)
        res.append((sc, w, c, d, h))
    return res, g


LINE = re.compile(r"([a-z]+)<\|t_([\d.]+)\|><\|code_start\|>((?:<\|\d+\|>)*)<\|code_end\|>")


def words_codes(gen_text):
    return [(m.group(1), float(m.group(2)), [int(c) for c in re.findall(r"<\|(\d+)\|>", m.group(3))])
            for m in LINE.finditer(gen_text)]


def takes_padded(text, temp, seed, lead="and", tail="now", spk=SPK, n_take=N, rp=1.1):
    """Generate '<lead> text <tail>', then decode only the codes of the real words."""
    full = f"{lead} {text} {tail}".strip()
    want = tok.process_text(text)
    ids = tok.tokenize_prompt(tok.create_prompt(full, spk))
    n = len(full.split())
    torch.manual_seed(seed)
    s = time.time()
    with torch.inference_mode():
        out = model.generate(input_ids=ids.repeat(n_take, 1), attention_mask=torch.ones_like(ids).repeat(n_take, 1),
                             do_sample=True, temperature=temp, repetition_penalty=rp,
                             max_new_tokens=32 * n + 90, pad_token_id=0, eos_token_id=0,
                             stopping_criteria=StoppingCriteriaList([StopMost(ids.shape[1])]))
    g = time.time() - s
    res = []
    for k in range(n_take):
        wc = words_codes(tok.tokenizer.decode(out[k][ids.shape[1]:]))
        a = 1 if lead else 0
        body = wc[a:a + len(want)]
        if len(body) != len(want) or any(SequenceMatcher(None, w, x).ratio() < 0.5
                                         for (w, _, _), x in zip(body, want)):
            continue  # the model skipped or replaced a word; reject the take
        codes = [c for _, _, cs in body for c in cs]
        if not codes:
            continue
        w = trim(tok.get_audio(codes).squeeze().numpy().astype(np.float32))
        sc, c, d, h = score(text, w)
        res.append((sc, w, c, d, h))
    return res, g
