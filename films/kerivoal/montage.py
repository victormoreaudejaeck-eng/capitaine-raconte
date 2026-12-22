"""Montage : python3 montage.py montage.json rendus/film.mp4 [--vertical] [--apercu]
montage.json = {"ips":25, "musique":"x.wav", "clips":[{"f":"rushs/a.mp4","in":1.0,"duree":2.5,
  "vitesse":0.5, "cam":"sony"|"dji"|"rec709", "lut":"slog3_kerivoal_expo+1", "expo":0.0, "temp":0, "stab":true,
  "zoom":1.0, "x":0.5, "x_vertical":0.5, "fondu":0.0}]}
"duree" = duree a l'ecran. "fondu" = fondu enchaine avec le clip precedent (s)."""
import sys, json, os, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__))
edl = json.load(open(sys.argv[1])); dst = sys.argv[2]; V = "--vertical" in sys.argv; A = "--apercu" in sys.argv
W, H = (2160, 3840) if V else (3840, 2160)
if A: W, H = W//3, H//3
fps = edl.get("ips", 25); os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
run = lambda c: subprocess.run(["ffmpeg","-y","-v","error","-stats_period","60",*c], check=True)
tmp = tempfile.mkdtemp()
def clip(ic):
    i, c = ic
    v = c.get("vitesse", 1.0); n = round(c["duree"]*fps); src_d = c["duree"]*v + .2; vf = []
    if c.get("stab"):
        t = f"{tmp}/{i}.trf"
        run(["-ss",str(c["in"]),"-t",str(src_d),"-i",c["f"],"-vf",f"vidstabdetect=shakiness=6:result={t}","-f","null","-"])
        vf.append(f"vidstabtransform=input={t}:smoothing=25:optzoom=1:interpol=bicubic")
    vf += [f"setpts=(PTS-STARTPTS)/{v}", f"fps={fps}"]
    z = c.get("zoom", 1.0); x = c.get("x_vertical", .5) if V else c.get("x", .5)
    vf += [f"scale={round(W*z)}:{round(H*z)}:force_original_aspect_ratio=increase:flags=lanczos", f"crop={W}:{H}:(iw-ow)*{x}:(ih-oh)*{c.get('y',.5)}"]
    cam = c.get("cam", "sony"); vf.append("format=gbrp16le")
    if c.get("expo") and cam == "sony": vf.append("lutrgb=" + ":".join(f"{k}='clip(val+{c['expo']*.0889*65535},0,maxval)'" for k in "rgb"))   # 1 diaph ~ 0.089 en S-Log3
    if cam == "sony": vf.append(f"lut3d='{HERE}/luts/{c.get('lut','slog3_kerivoal_expo+1')}.cube':interp=tetrahedral")
    if cam == "dji": vf.append("curves=all='0/0 0.25/0.20 0.5/0.51 0.75/0.80 1/0.985':red='0/0.01 1/1':blue='0/0.02 1/0.955',eq=saturation=1.12")
    if c.get("temp"): vf.append(f"colorbalance=rm={c['temp']/100}:bm={-c['temp']/100}")
    vf.append("format=yuv422p10le"); p = f"{tmp}/{i}.mov"
    run(["-ss",str(c["in"]),"-t",str(src_d),"-i",c["f"],"-an","-vf",",".join(vf)+f",tpad=stop_mode=clone:stop_duration=1","-frames:v",str(n),
         "-c:v","prores_ks","-profile:v","1" if A else "3","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709",p])
    print(f"clip {i+1}/{len(edl['clips'])} ok", flush=True); return p, n/fps, c
with ThreadPoolExecutor(2) as ex: parts = list(ex.map(clip, enumerate(edl["clips"])))
ins, last, t = [], "s0", parts[0][1]
fc = [f"[{i}:v]settb=1/{fps},setpts=N,fps={fps}[s{i}]" for i in range(len(parts))]
for p, _, _ in parts: ins += ["-i", p]
for i, (p, d, c) in enumerate(parts[1:], 1):
    f = c.get("fondu", 0)
    if f: fc.append(f"[{last}][s{i}]xfade=duration={f}:offset={t-f:.4f}[v{i}]"); t += d - f
    else: fc.append(f"[{last}][s{i}]concat=n=2:v=1[c{i}];[c{i}]settb=1/{fps},fps={fps}[v{i}]"); t += d
    last = f"v{i}"
fc.append(f"[{last}]fade=t=out:st={t-1:.3f}:d=1,noise=alls=3:allf=t,format=yuv420p10le[vo]"); a = []
if edl.get("musique"):
    ins += ["-i", edl["musique"]]
    fc.append(f"[{len(parts)}:a]atrim=0:{t:.3f},afade=t=out:st={t-2:.3f}:d=2,loudnorm=I=-14:TP=-1:LRA=11,aresample=48000[ao]"); a = ["-map","[ao]","-c:a","aac","-b:a","320k"]
run([*ins,"-filter_complex",";".join(fc),"-map","[vo]",*a,"-t",f"{t:.3f}","-c:v","libx264","-pix_fmt","yuv420p","-preset","medium" if not A else "veryfast",
     "-crf","16" if not A else "21","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709","-movflags","+faststart",dst])
print("->", dst, f"{t:.2f}s")
