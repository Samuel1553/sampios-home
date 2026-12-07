# Tiny frame-by-frame animation helper: scenes are functions of time that return HTML.
import io, os, subprocess, shutil
from base import page, CURSOR

FPS = 24
W, H = 1280, 720

def ease(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)

def path(t, keys):
    """keys: [(time, x, y), ...] -> eased position at time t."""
    if t <= keys[0][0]: return keys[0][1], keys[0][2]
    for (t0, x0, y0), (t1, x1, y1) in zip(keys, keys[1:]):
        if t0 <= t <= t1:
            e = ease((t - t0) / (t1 - t0)) if t1 > t0 else 1
            return x0 + (x1 - x0) * e, y0 + (y1 - y0) * e
    return keys[-1][1], keys[-1][2]

def typed(text, t, t0, cps=12):
    n = int(max(0, (t - t0) * cps))
    return text[:n]

def cursor(x, y, click=False):
    ring = f'<div style="position:absolute;left:{x-16}px;top:{y-16}px;width:32px;height:32px;border-radius:50%;border:3px solid #ffb020;opacity:.9;z-index:19"></div>' if click else ""
    return ring + CURSOR.format(style=f"left:{x-3}px;top:{y-2}px")

def clicking(t, times, dur=0.25):
    return any(c <= t <= c + dur for c in times)

def chrome(inner, caption, step, total, label):
    dots = "".join(f'<span style="display:inline-block;width:{26 if i==step else 10}px;height:10px;border-radius:5px;margin-left:6px;background:{"#ff7a45" if i==step else "#3a4150"}"></span>' for i in range(total))
    cap = f'''<div style="position:absolute;left:0;right:0;bottom:0;height:92px;background:rgba(10,12,16,.92);border-top:1px solid #2c313c;display:flex;align-items:center;padding:0 44px;gap:24px">
      <div style="flex:1;font:700 27px/1.3 Inter;color:#eef0f4">{caption}</div><div>{dots}</div></div>''' if caption else ""
    tag = f'<div style="position:absolute;right:20px;top:14px;font:600 14px Inter;color:#7d8596">{label}</div>'
    return f'<div style="position:absolute;left:0;right:0;top:0;bottom:{92 if caption else 0}px">{inner}</div>{cap}{tag}'

def render(scenes, out_mp4, workdir):
    """scenes: [(seconds, fn(t) -> body_html)]"""
    from playwright.sync_api import sync_playwright
    if os.path.exists(workdir): shutil.rmtree(workdir)
    os.makedirs(workdir)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": W, "height": H})
        n = 0; last_html = None; last_png = None
        for dur, fn in scenes:
            frames = int(round(dur * FPS))
            for i in range(frames):
                body = fn(i / FPS)
                html = page(body, W, H)
                if html != last_html:
                    pg.set_content(html)
                    last_png = pg.screenshot(type="jpeg", quality=92)
                    last_html = html
                with open(f"{workdir}/f{n:05d}.jpg", "wb") as fh: fh.write(last_png)
                n += 1
        b.close()
    tmp = out_mp4 + ".tmp.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(FPS), "-i", f"{workdir}/f%05d.jpg",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p", "-movflags", "+faststart", tmp], check=True)
    os.replace(tmp, out_mp4)
    shutil.rmtree(workdir)
    return n
