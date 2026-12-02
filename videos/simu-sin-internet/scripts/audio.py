"""Regenerate the Spanish performance and the original music. python scripts/audio.py /path/to/voice.onnx"""
import json
import math
import sys
import wave
from pathlib import Path
import numpy as np
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parents[1]
RATE = 22050
FPS = 30
phrases = [
    ("¿Te quedaste sin internet?", .27),
    ("¡Tranqui! Ahora podés usar Simu sin conexión.", .30),
    ("Buscá tu línea de micro,", .18),
    ("mirá su recorrido", .21),
    ("y navegá de un punto a otro de la ciudad.", .30),
    ("¡Así de fácil!", .16),
    ("Con Simu, seguís en camino incluso sin internet.", 1.8),
]
voice = PiperVoice.load(sys.argv[1])
parts = [np.zeros(round(.32 * RATE))]
cues = []
for text, pause in phrases:
    chunks = list(voice.synthesize(text, syn_config=SynthesisConfig(length_scale=0.98, noise_scale=.55, noise_w_scale=.68)))
    samples = np.concatenate([c.audio_float_array for c in chunks])
    active = np.flatnonzero(np.abs(samples) > .009)
    samples = samples[max(0, active[0]-330): active[-1]+440]
    cues.append({"text":text, "from":round(sum(map(len,parts))*FPS/RATE),
                 "duration":max(1,round(len(samples)*FPS/RATE))})
    parts.extend([samples, np.zeros(round(pause*RATE))])
speech = np.concatenate(parts)
frames = math.ceil(len(speech)*FPS/RATE)
n = int(frames*RATE/FPS)
speech = np.pad(speech, (0,n-len(speech)))
def save(name, samples):
    with wave.open(str(ROOT/"public"/name),"wb") as f:
        f.setparams((1,2,RATE,0,"NONE","not compressed"))
        f.writeframes((np.clip(samples,-1,1)*32767).astype("<i2").tobytes())
save("voz.wav",speech*.90/max(np.abs(speech)))
# Original plucked syncopation in D major. Leave a clear center for speech.
music = np.zeros(n)
beat = 60/109
def note(start, midi, duration, gain, decay):
    a = round(start*RATE)
    if a>=n: return
    t=np.arange(min(round(duration*RATE),n-a))/RATE
    f=440*2**((midi-69)/12)
    env=np.minimum(t/.008,1)*np.exp(-t*decay)*np.minimum((duration-t)/.035,1)
    music[a:a+len(t)] += gain*env*(np.sin(2*np.pi*f*t)+.32*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))
harmony=[(50,66,69,73),(47,62,66,69),(43,62,67,71),(45,64,69,73)]
for bar in range(math.ceil(n/RATE/(4*beat))):
    bass,*ch=harmony[bar%4]
    for b in [0,2.5]: note((4*bar+b)*beat,bass,.48,.40,6)
    for b in [.5,1.5,3.5]:
        for pitch in ch: note((4*bar+b)*beat,pitch,.27,.09,10)
    for b,i in [(0.75,2),(2,0),(3,1)]: note((4*bar+b)*beat,ch[i]+12,.30,.14,8)
time=np.arange(n)/RATE
music *= np.minimum(time/.3,1)*np.minimum((n/RATE-time)/.8,1)
save("musica.wav", music*.62/max(np.abs(music)))
levels=[round(min(1,float(np.sqrt(np.mean(a*a)))*9),3) for a in np.array_split(speech,frames)]
(ROOT/"src"/"timing.json").write_text(json.dumps(dict(frames=frames,cues=cues,energy=levels), ensure_ascii=False))
print(frames, cues)
