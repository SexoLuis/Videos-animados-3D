# uso: python3 sonido.py narracion.mp3 salida.wav
# Narración + efectos sintetizados suaves por debajo: whoosh en cada corte de lámina, latidos que se frenan
# (FIG. 3, misma curva de frecuencia que la animación) y un golpe sordo en el "¡pum!" del desmayo. Sin música.
import numpy as np, scipy.io.wavfile as w, scipy.signal as sg, subprocess, sys
SR = 48000; DUR = 51.0; N = int(SR * DUR); rng = np.random.default_rng(7)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
voz = np.frombuffer(raw, np.float32).astype(float); voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]
fx = np.zeros(N)
def put(a, t, g=1.0):
    i = int(t * SR); a = a[:max(0, N - i)]; fx[i:i + len(a)] += a * g
def whoosh(d=.7):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n)
    b, a = sg.butter(2, [300 / (SR / 2), 3000 / (SR / 2)], "band"); x = sg.lfilter(b, a, x)
    env = np.sin(np.pi * t / d) ** 2; return x * env / np.abs(x).max()
def latido(f=52, d=.16):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t * (1 - .3 * t / d)) * np.exp(-t * 28)
def golpe():
    n = int(.9 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 45 * t) + .4 * np.sin(2 * np.pi * 70 * t)) * np.exp(-t * 6)
START = [0, 5.2, 12.8, 21.7, 27.6, 34.5, 42.4]
for c in START[1:]: put(whoosh(), c - .35, .22)
# latidos de la FIG. 3 (fase idéntica a beatPhase() de sincope.mjs)
HR0, HR1, A, B = 75, 42, .8, 4.3; k = (HR0 - HR1) / (B - A)
def fase(u):
    if u < A: return HR0 / 60 * u
    P1 = HR0 / 60 * A
    if u < B: s = u - A; return P1 + (HR0 * s - k * s * s / 2) / 60
    s = B - A; return P1 + (HR0 * s - k * s * s / 2) / 60 + HR1 / 60 * (u - B)
prev = 0; u = 0
while u < START[4] - START[3]:
    p = fase(u)
    if int(p) > int(prev) or u == 0:
        put(latido(), START[3] + u + .02, .5); put(latido(44, .14), START[3] + u + .2, .3)
    prev = p; u += 1 / 600
put(golpe(), START[4] + 4.0, .55)
fx = sg.lfilter(*sg.butter(2, 6000 / (SR / 2)), fx)
mix = voz + fx * 0.35 / max(1e-9, np.abs(fx).max()) * np.abs(voz).max()
mix[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))
mix /= np.abs(mix).max() / .9
w.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print("ok", sys.argv[2])
