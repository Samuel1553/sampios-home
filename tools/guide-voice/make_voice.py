"""Adds a spoken voice and captions to the guide videos. Run by .github/workflows/guide-voice.yml.

Each video has a folder tools/guide-voice/<name>/ with
  script.json          the lines to read, per language: {"en": [{"at": 0, "text": "..."}, ...], "pl": [...], "de": [...]}
                       "at"  = the second in the silent video where the line's step starts (first line: 0)
                       "say" = optional: how to read the line aloud when it differs from the caption
  silent-<lang>.mp4    the video without sound
Result: guides/media/<name>-<lang>.mp4 and .vtt, and the video tag and caption on the guide page.
The picture waits where the voice needs more time. made.json remembers what is finished, so only changed
videos are made again. Usage: python make_voice.py [--check] [name ...]
"""
import hashlib, io, json, math, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request, wave
from pathlib import Path
from xml.sax.saxutils import escape

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
MEDIA = ROOT / "guides" / "media"
FPS, RATE = 24, 24000
AZURE = {"pl": "pl-PL-ZofiaNeural", "de": "de-DE-KatjaNeural"}
ENGLISH = "af_heart"  # Kokoro, a free voice that runs inside the job
FOLDER = {"en": "guides", "pl": "pl/poradniki", "de": "de/ratgeber"}
LABEL = {"en": "English", "pl": "Polski", "de": "Deutsch"}
CAPTION = {"en": "({} seconds, with voice and captions)", "pl": "({} sekund, z głosem i napisami)", "de": "({} Sekunden, mit Ton und Untertiteln)"}
SAY = {"en": [("sampios.com/guides", "sampios dot com, slash guides"), ("sampios.com", "sampios dot com"), ("XLOOKUP", "X lookup"), ("PivotTable", "Pivot Table"), ("LMS", "L M S"), ("ZIP", "zip")]}


def run(*cmd):
    return subprocess.run([str(c) for c in cmd], check=True, capture_output=True, text=True).stdout


def load(name):
    """Reads and checks one script. Stops with a clear message when something is wrong."""
    if not re.fullmatch(r"[a-z0-9-]+", name):
        sys.exit(f"{name}: use only small letters, digits and hyphens in the folder name.")
    script = json.loads((HERE / name / "script.json").read_text("utf-8"))
    for lang, lines in script.items():
        where = f"{name} ({lang})"
        if lang not in FOLDER:
            sys.exit(f"{where}: unknown language.")
        if not lines or lines[0]["at"] != 0:
            sys.exit(f"{where}: the first line must start at 0.")
        silent = HERE / name / f"silent-{lang}.mp4"
        if not silent.exists():
            sys.exit(f"{where}: {silent.name} is missing.")
        end = frames(silent) / FPS
        times = [x["at"] for x in lines] + [end]
        if any(b - a < 1 / FPS for a, b in zip(times, times[1:])):
            sys.exit(f"{where}: the times must go up and stay below the video length ({end:.1f} s).")
        for x in lines:
            if not x["text"].strip() or len(x.get("say", x["text"])) > 600 or "\n" in x["text"] or "-->" in x["text"]:
                sys.exit(f"{where}: a line is empty, too long or has a line break: {x['text'][:60]}")
    return script


def frames(video):
    info = json.loads(run("ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries", "stream=nb_read_packets,r_frame_rate", "-of", "json", video))["streams"][0]
    if info["r_frame_rate"] != f"{FPS}/1":
        sys.exit(f"{video}: must have {FPS} pictures a second.")
    return int(info["nb_read_packets"])


def azure(text, lang):
    import numpy as np
    key, region = os.environ.get("AZURE_SPEECH_KEY", "").strip(), os.environ.get("AZURE_SPEECH_REGION", "").strip().lower()
    if not key or not re.fullmatch(r"[a-z0-9]+", region):
        sys.exit("The Azure key or region is missing. Add AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in GitHub: Settings > Secrets and variables > Actions.")
    voice = AZURE[lang]
    ssml = f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="{voice[:5]}"><voice name="{voice}">{escape(text)}</voice></speak>'
    url = os.environ.get("AZURE_TEST_URL") or f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1"
    for attempt in range(4):
        req = urllib.request.Request(url, ssml.encode(), {"Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "riff-24khz-16bit-mono-pcm", "User-Agent": "sampios-guide-voice"})
        try:
            with urllib.request.urlopen(req, timeout=60) as res:
                w = wave.open(io.BytesIO(res.read()))
                return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                sys.exit(f"Azure refused the key (error {e.code}). Check that AZURE_SPEECH_KEY and AZURE_SPEECH_REGION belong to the same Speech resource.")
            if e.code != 429 and e.code < 500 or attempt == 3:
                sys.exit(f"Azure could not read this line (error {e.code}): {text[:60]}")
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt == 3:
                sys.exit(f"Azure could not be reached: {e}. Check AZURE_SPEECH_REGION.")
        time.sleep(5 * (attempt + 1))


_kokoro = None
def speak(text, lang):
    """One line as sound, with the silence at both ends cut off."""
    global _kokoro
    import numpy as np
    for a, b in SAY.get(lang, []):
        text = text.replace(a, b)
    if lang == "en":
        if _kokoro is None:
            from kokoro_onnx import Kokoro
            folder = Path(os.environ.get("KOKORO_DIR", "/tmp/tts"))
            _kokoro = Kokoro(str(folder / "kokoro-v1.0.onnx"), str(folder / "voices-v1.0.bin"))
        x, rate = _kokoro.create(re.sub(r"\b([A-Z])(\d+)\b", r"\1 \2", text), voice=ENGLISH, speed=1.0, lang="en-us")
        assert rate == RATE
    else:
        x = azure(text, lang)
    loud = np.where(np.abs(x) > .008)[0]
    if not len(loud):
        sys.exit(f"The voice came back silent for: {text[:60]}")
    return x[max(0, loud[0] - int(.02 * RATE)):loud[-1] + int(.06 * RATE)]


def make(name, lang, lines):
    import numpy as np
    silent, out = HERE / name / f"silent-{lang}.mp4", MEDIA / f"{name}-{lang}.mp4"
    stamp = lambda s: f"{int(s // 3600):02}:{int(s // 60) % 60:02}:{s % 60:06.3f}"
    cuts = [round(x["at"] * FPS) for x in lines] + [frames(silent)]
    sound, video, vtt, now = [], [], ["WEBVTT", ""], 0
    for i, line in enumerate(lines):
        x = speak(line.get("say", line["text"]), lang)
        length, a, b = len(x) / RATE, cuts[i], cuts[i + 1]
        n = max(b - a, math.ceil((.12 + length + (.38 if i < len(lines) - 1 else 1)) * FPS))
        part = np.zeros(n * RATE // FPS, dtype=np.float32)
        part[int(.12 * RATE):int(.12 * RATE) + len(x)] = x
        sound.append(part)
        video.append(f"[0:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={n - (b - a)}[v{i}]")
        vtt += [f"{stamp(now + .12)} --> {stamp(now + .27 + length)}", line["text"].strip(), ""]
        now += n / FPS
    MEDIA.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "voice.wav"
        with wave.open(str(wav), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE)
            w.writeframes((np.clip(np.concatenate(sound), -1, 1) * 32767).astype(np.int16).tobytes())
        k = len(lines)
        graph = ";".join(video) + ";" + "".join(f"[v{i}]" for i in range(k)) + f"concat=n={k}:v=1:a=0[v];[1:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]"
        run("ffmpeg", "-y", "-v", "error", "-i", silent, "-i", wav, "-filter_complex", graph, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out)
    out.with_suffix(".vtt").write_text("\n".join(vtt), "utf-8")
    print(f"{name}-{lang}: {k} lines, {now:.1f} seconds, {out.stat().st_size // 1024} KB")
    return now


def page_tag(name, lang, seconds):
    """Turns the page's silent video tag into one with voice and captions, and corrects the length in the caption."""
    src, done = f"/guides/media/{name}-{lang}.mp4", 0
    track = f'<track kind="captions" src="/guides/media/{name}-{lang}.vtt" srclang="{lang}" label="{LABEL[lang]}">'
    for page in sorted((ROOT / FOLDER[lang]).glob("*.html")):
        html = page.read_bytes().decode("utf-8")
        def fix(m):
            fig = re.sub(r"(<video[^>]*?) muted(?=[ >])", r"\1", m[0])
            if "<track" not in fig:
                fig = fig.replace("</video>", track + "</video>")
            return re.sub(r"\(\d+ (?:sec|sek|Sek)[^)]*\)(?=[^(]*</figcaption>)", CAPTION[lang].format(math.floor(seconds + .5)), fig)
        new = re.sub(r"<figure[^>]*guide-video[^>]*>(?:(?!</figure>).)*?" + re.escape(src) + r".*?</figure>", fix, html, flags=re.S)
        done += src in html
        if new != html:
            page.write_bytes(new.encode("utf-8"))
    if not done:
        print(f"::warning::No {lang} guide page shows {src} yet.")


def main():
    args = sys.argv[1:]
    check = "--check" in args
    names = [a for a in args if a != "--check"] or sorted(p.parent.name for p in HERE.glob("*/script.json"))
    for name in names:
        script = load(name)
        if check:
            print(f"{name}: fine ({', '.join(f'{k} {len(v)} lines' for k, v in script.items())})")
            continue
        memo = HERE / name / "made.json"
        made = json.loads(memo.read_text()) if memo.exists() else {}
        for lang, lines in script.items():
            mark = hashlib.sha256(json.dumps(lines, sort_keys=True).encode() + (HERE / name / f"silent-{lang}.mp4").read_bytes()).hexdigest()
            if made.get(lang) == mark and (MEDIA / f"{name}-{lang}.vtt").exists():
                continue
            page_tag(name, lang, make(name, lang, lines))
            made[lang] = mark
            memo.write_text(json.dumps(made, indent=1, sort_keys=True) + "\n")


if __name__ == "__main__":
    main()
