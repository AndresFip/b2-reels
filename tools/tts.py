"""Generate the app's pre-recorded voice clips with Kokoro (Apache 2.0, runs locally, free).

Every text the app speaks (tools/tts-texts.mjs) becomes au/<hash>.mp3, where <hash> is the
32-bit FNV-1a of the text in hex: the same hash as auName() in index.html. Clips that already
exist are skipped, so after adding expressions just run it again.

One-time setup (outside the repo):
  T=~/.local/share/b2reels-tts; mkdir -p $T && cd $T
  uv venv --python 3.12 .venv && VIRTUAL_ENV=$T/.venv uv pip install kokoro-onnx soundfile
  curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
  curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin

Run from the repo root:
  ~/.local/share/b2reels-tts/.venv/bin/python tools/tts.py          # new clips only
  ~/.local/share/b2reels-tts/.venv/bin/python tools/tts.py --prune  # also delete clips no longer used
"""
import json, os, subprocess, sys, tempfile
from pathlib import Path

import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "au"
MODEL = Path(os.environ.get("B2_TTS", "~/.local/share/b2reels-tts")).expanduser()
VOICES = {"main": "af_heart", "quote": "am_michael"}  # quote = direct speech of reporting verbs


def fnv1a(text: str) -> str:
    h = 0x811C9DC5
    for ch in text:  # UTF-16 code units, like charCodeAt() in JS
        b = ch.encode("utf-16-le")
        for i in range(0, len(b), 2):
            h ^= b[i] | (b[i + 1] << 8)
            h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def main():
    items = json.loads(subprocess.check_output(["node", str(ROOT / "tools/tts-texts.mjs")]))
    names = {}
    for it in items:
        n = fnv1a(it["text"])
        if n in names and names[n] != it["text"]:
            sys.exit(f"hash collision: {names[n]!r} / {it['text']!r}")
        names[n] = it["text"]
    OUT.mkdir(exist_ok=True)
    todo = [it for it in items if not (OUT / f"{fnv1a(it['text'])}.mp3").exists()]
    print(f"{len(items)} texts, {len(todo)} to generate")
    if todo:
        k = Kokoro(str(MODEL / "kokoro-v1.0.onnx"), str(MODEL / "voices-v1.0.bin"))
        with tempfile.TemporaryDirectory() as tmp:
            for i, it in enumerate(todo, 1):
                samples, rate = k.create(it["text"], voice=VOICES[it["voice"]], speed=0.95, lang="en-us")
                wav = Path(tmp) / "a.wav"
                sf.write(wav, samples, rate)
                dst = OUT / f"{fnv1a(it['text'])}.mp3"
                # trim the model's leading/trailing silence, mono 48 kbps mp3 (plays everywhere, ~6 KB/s)
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-af",
                                "silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                                "silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.08",
                                "-ac", "1", "-b:a", "48k", str(dst)], check=True)
                print(f"[{i}/{len(todo)}] {dst.name}  {it['text']}")
    if "--prune" in sys.argv:
        for f in OUT.glob("*.mp3"):
            if f.stem not in names:
                f.unlink()
                print("removed", f.name)


if __name__ == "__main__":
    main()
