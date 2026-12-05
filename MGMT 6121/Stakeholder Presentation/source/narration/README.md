# Narrated video: how it was made

The narrated MP4 next to the deck was produced with these scripts. The voice is
YarnGPT (an open-source, Nigerian-accented English text-to-speech model), speaker "umar", run on CPU.

| File | What it does |
|---|---|
| `script.py` | The single-narrator script, slides 1–13, as phrases of 4–15 words with numbers spelled out |
| `narrate.py` | Generates each phrase (8 takes per batch), keeps the take Whisper transcribes most accurately |
| `redo.py` | Re-voices reworded phrases and weak takes (including any where a number was misheard) with more batches |
| `yarn_narration.py` | Model loading and generation helpers (lead-in and trailing filler words are cut at the code level) |
| `qa.py` | Whisper transcription and word and letter error rates |
| `assemble.py` | Joins the phrases with pauses, normalises loudness, and builds the 1080p MP4 from the slide images |

To rebuild:

1. `pip install yarngpt==0.2.0 transformers==4.48.2 torch faster-whisper inflect soundfile`
2. Put the WavTokenizer config and `wavtokenizer_large_speech_320_24k.ckpt` in `work/models/`.
3. Render the slides with `pdftoppm -r 144 -png deck.pdf work/frames/slide`.
4. Run `python narrate.py`, then `python redo.py`, then `python assemble.py out.mp4 0.94`.

The scripts write to `work/` unless `NARRATION_WORK` points somewhere else. On a 4-core CPU the first pass took about 3¾ hours and the redo pass about another hour.
