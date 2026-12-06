# uso: python3 sonido_mix.py narracion.mp3 salida.wav
# Versión mixta: narración + música sintetizada suave con ducking (estilo barbudo) + efectos: whoosh en cada corte,
# "blips" al aparecer cada nivel, rugido del jefe final, calambre grave, pop del maletín, palmada en la boca,
# pops de la bolsa y el chocolate y un "ding" en el guiño.
import numpy as np, scipy.io.wavfile as w, scipy.signal as sg, subprocess, sys
SR = 48000; DUR = 47.6; N = int(SR * DUR); rng = np.random.default_rng(5)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
voz = np.frombuffer(raw, np.float32).astype(float); voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]
fx = np.zeros(N); t_all = np.arange(N) / SR
def put(a, t, g=1.0):
    i = int(t * SR); a = a[:max(0, N - i)]; fx[i:i + len(a)] += a * g
def whoosh(d=.6):
    n = int(d * SR); t = np.arange(n) / SR; x = sg.lfilter(*sg.butter(2, [300 / (SR / 2), 3000 / (SR / 2)], "band"), rng.standard_normal(n)); return x * np.sin(np.pi * t / d) ** 2 / np.abs(x).max()
def blip(f=880, d=.1):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * f * t)) * .5 + .5 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 28)
def pop(f=520):
    n = int(.15 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t * (1 + 2 * np.exp(-t * 40))) * np.exp(-t * 30)
def palmada():
    n = int(.25 * SR); t = np.arange(n) / SR; x = sg.lfilter(*sg.butter(2, [600 / (SR / 2), 5000 / (SR / 2)], "band"), rng.standard_normal(n)); return x / np.abs(x).max() * np.exp(-t * 35)
def rugido(d=1.2):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 70 * t + 3 * np.sin(2 * np.pi * 9 * t)) + .4 * rng.standard_normal(n) * .3) * np.minimum(1, t / .1) * np.exp(-t * 2.2)
def calambre(d):
    n = int(d * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * 48 * t) * (.6 + .4 * np.sin(2 * np.pi * .7 * t)) + .3 * np.sin(2 * np.pi * 96.5 * t); return x * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
def ding():
    n = int(.8 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1568 * t) + .5 * np.sin(2 * np.pi * 2349 * t)) * np.exp(-t * 5)
START = [0, 5.3, 10.5, 15.9, 21.7, 29.1, 32.6, 35.35, 38.75, 42.6]
for c in START[1:]: put(whoosh(), c - .3, .2)
put(whoosh(.4), 1.6, .3); put(whoosh(.4), 3.42, .3)                                   # sorpresa "¡no es drama!"
for k, tt in enumerate([5.6, 6.5, 7.3, 8.1]): put(blip(660 + 120 * k), tt, .35)
put(rugido(), 8.9, .45)                                      # jefe final
put(calambre(5.6), 15.95, .5)
put(pop(440), 37.85, .45)                                    # maletín
put(palmada(), 40.96, .6); put(rugido(.8), 41.3, .3)   # mirada asesina + el útero se enoja
put(pop(620), 43.6, .4); put(pop(760), 44.75, .4); put(ding(), 45.55, .3)
fx = sg.lfilter(*sg.butter(2, 7000 / (SR / 2)), fx); fx /= max(1e-9, np.abs(fx).max())
# música: acordes suaves (la m - fa - do - sol) con pulso ligero
chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [130.8, 164.8, 196], [196, 246.9, 293.7]]; mus = np.zeros(N)
for i in range(int(DUR / 2) + 1):
    t0 = i * 2.0; n = int(2.0 * SR); t = np.arange(n) / SR; ch = chords[i % 4]
    pad = sum(np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t) for f in ch) * np.minimum(1, t / .3) * np.minimum(1, (2.0 - t) / .3)
    pl = sum(np.sin(2 * np.pi * ch[(k) % 3] * 2 * (t - k * .5)) * np.exp(-np.maximum(0, t - k * .5) * 6) * (t >= k * .5) for k in range(4))
    a = int(t0 * SR); seg = (pad * .5 + pl * .35)[:max(0, N - a)]; mus[a:a + len(seg)] += seg
mus /= np.abs(mus).max()
env = np.sqrt(sg.lfilter(*sg.butter(1, 4 / (SR / 2)), voz ** 2).clip(0)); env /= env.max(); duck = 1 - .6 * np.clip(env * 4, 0, 1)
vmax = np.abs(voz).max(); mix = voz + fx * .3 * vmax + mus * duck * .11 * vmax
mix[-int(.6 * SR):] *= np.linspace(1, 0, int(.6 * SR)); mix /= np.abs(mix).max() / .9
w.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print("ok", sys.argv[2])
