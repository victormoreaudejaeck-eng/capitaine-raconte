"""Genere les LUT .cube : S-Log3/S-Gamut3.Cine -> Rec.709, en version neutre et 'Kerivoal'.
Formule S-Log3 et primaires S-Gamut3.Cine : specification publique Sony."""
import warnings; warnings.filterwarnings("ignore")
import os, numpy as np, colour
N = 33
HERE = os.path.dirname(os.path.abspath(__file__))
M = colour.matrix_RGB_to_RGB(colour.RGB_COLOURSPACES["S-Gamut3.Cine"],
                             colour.RGB_COLOURSPACES["ITU-R BT.709"])
LUMA = np.array([.2126, .7152, .0722])

def tone(x, contrast=1.5):
    """Courbe filmique : gris 18 % -> 0.18 lineaire affichage, epaule douce, blanc vers 6 diaphs."""
    x = np.maximum(x, 0); w, g = 0.18 * 2**6, .18
    a, d = contrast, .97
    b = (-g**a + w**a * g) / ((w**(a*d) - g**(a*d)) * g)
    c = (w**(a*d) * g**a - w**a * g**(a*d) * g) / ((w**(a*d) - g**(a*d)) * g)
    return np.clip(x**a / (x**(a*d) * b + c), 0, 1)

def base(slog, stops):
    lin = colour.models.log_decoding_SLog3(slog) * 2.0**-stops
    rgb = lin @ M.T
    # compression douce du gamut : ramene les couleurs hors Rec.709 sans casser la teinte
    y = np.maximum(rgb @ LUMA, 1e-6)[..., None]
    lo = rgb.min(-1, keepdims=True)
    k = np.where(lo < 0, y / (y - lo), 1.0)
    rgb = y + (rgb - y) * k
    return tone(rgb) ** (1/2.4)

def look(v):
    """Look Kerivoal : ombres legerement bleu-ardoise, lumieres dorees, verts calmes, noirs decolles."""
    y = (v @ LUMA)[..., None]
    v = v + (1-y)**2 * y * np.array([-.045, .000, .060]) * 1.1 + y**2 * (1-y) * np.array([.060, .020, -.050]) * 1.0
    g = np.clip(v[..., 1:2] - np.maximum(v[..., 0:1], v[..., 2:3]), 0, 1)     # a quel point c'est vert
    v = v + g * np.array([.30, -.28, .0])
    y = (v @ LUMA)[..., None]
    v = y + (v - y) * .80
    return np.clip(v * .975 + .018, 0, 1)

g = np.linspace(0, 1, N)
b_, g_, r_ = np.meshgrid(g, g, g, indexing="ij")
grid = np.stack([r_, g_, b_], -1).reshape(-1, 3)          # rouge varie le plus vite (.cube)
os.makedirs(f"{HERE}/luts", exist_ok=True)
for stops in (0, 1, 1.7):
    n = base(grid, stops)
    for name, t in (("neutre", n), ("kerivoal", look(n))):
        f = f"{HERE}/luts/slog3_{name}_expo+{stops}.cube"
        np.savetxt(f, t, fmt="%.6f", header=f'TITLE "SLog3 {name} +{stops}"\nLUT_3D_SIZE {N}', comments="")
        print(os.path.basename(f))
