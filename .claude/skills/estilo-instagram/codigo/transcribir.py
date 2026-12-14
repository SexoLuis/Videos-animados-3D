# uso: HF_HUB_DISABLE_XET=1 python3 transcribir.py narracion.mp3 palabras.json  (faster-whisper small, CPU int8)
import subprocess, numpy as np, json, sys
from faster_whisper import WhisperModel
raw = subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout
a = np.frombuffer(raw, np.float32)
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = m.transcribe(a, language="es", word_timestamps=True)
W = [{"w": w.word, "s": round(w.start,2), "e": round(w.end,2)} for s in segs for w in s.words]
json.dump(W, open(sys.argv[2],"w"), ensure_ascii=False); print(" ".join(f"{w['w'].strip()}@{w['s']}" for w in W))
