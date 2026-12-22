"""Derushage : python3 derush.py rushs/  -> planche contact + tableau (nettete, bougé, exposition)."""
import sys, os, json, subprocess, glob, numpy as np, cv2
src = sys.argv[1]; out = "proxys"; os.makedirs(out, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__)); rows, sheet = [], []
files = sorted(f for f in glob.glob(f"{src}/**/*", recursive=True) if f.lower().endswith((".mp4", ".mov", ".mxf")))
for f in files:
    p = json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_entries",
        "stream=width,height,r_frame_rate,pix_fmt:format=duration","-of","json",f]))
    s = p["streams"][0]; dur = float(p["format"]["duration"]); num, den = map(int, s["r_frame_rate"].split("/"))
    raw = subprocess.check_output(["ffmpeg","-v","error","-i",f,"-vf","fps=5,scale=480:270:force_original_aspect_ratio=increase,crop=480:270",
        "-pix_fmt","bgr24","-f","rawvideo","-"])
    fr = np.frombuffer(raw, np.uint8).reshape(-1, 270, 480, 3)
    gray = [cv2.cvtColor(x, cv2.COLOR_BGR2GRAY) for x in fr]
    sharp = np.median([cv2.Laplacian(g, cv2.CV_64F).var() for g in gray])
    mv = np.array([cv2.phaseCorrelate(np.float32(a), np.float32(b))[0] for a, b in zip(gray, gray[1:])]) if len(gray) > 2 else np.zeros((2,2))
    shake = float(np.abs(np.diff(mv, axis=0)).mean()) if len(mv) > 1 else 0.   # variation du mouvement, pas le mouvement
    clip = float(np.mean([(g > 238).mean() for g in gray]) * 100)
    rows.append(dict(fichier=f, duree=round(dur,2), ips=round(num/den,2), taille=f'{s["width"]}x{s["height"]}', format=s["pix_fmt"],
                     nettete=round(float(sharp),1), bouge=round(shake,2), cramé_pct=round(clip,2)))
    strip = np.hstack([fr[int(k*(len(fr)-1))] for k in (.1,.37,.63,.9)])
    strip = cv2.resize(strip, (1280,180)); cv2.putText(strip, os.path.basename(f), (10,24), 0, .7, (0,0,0), 4); cv2.putText(strip, os.path.basename(f), (10,24), 0, .7, (255,255,255), 1)
    sheet.append(strip)
for i in range(0, len(sheet), 10): cv2.imwrite(f"{out}/planche_{i//10+1:02d}.jpg", np.vstack(sheet[i:i+10]))
json.dump(rows, open(f"{out}/derush.json","w"), indent=1, ensure_ascii=False)
for r in rows: print(r)
