"""Illustrative classroom noise model for Episode 1. NOT research data.

room level (dB) = voice level at 1 m + ROOM + 10*log10(number of voices)
voice level     = 55 + slope * (room level - 45)   (never below 55)

slope : extra dB of voice per extra dB of noise. 0.19 is one estimate for
        primary-age children (Whitlock & Dodd). Adult estimates run from about
        0.13 to 0.7, and we found none for secondary pupils. 0 = reflex off.
55/45 : normal speech level, and the noise level at which the effect starts, in
        Rindel's model of busy rooms.
ROOM  : -3.2 dB. Our assumption: a 200 m3 classroom, 0.6 s reverberation time.
"""
from math import log10
ROOM = -3.2

def rounds(voices, slope, n=12):
    direct = ROOM + 10 * log10(voices)
    level = 55 + direct
    out = [level]
    for _ in range(n):
        level = 55 + slope * max(0, level - 45) + direct
        out.append(level)
    return out

if __name__ == "__main__":
    for label, v, s in [("15 voices, reflex off", 15, 0), ("15 voices, reflex on", 15, .19),
                        ("30 voices, reflex on", 30, .19), ("8 voices, reflex on", 8, .19),
                        ("15 voices, adult slope", 15, .13), ("15 voices, steep slope", 15, .5),
                        ("8 voices, steep slope", 8, .5)]:
        print(f"{label:24}", " ".join(f"{x:5.1f}" for x in rounds(v, s)[:6]), "-> settles", round(rounds(v, s, 60)[-1], 1))
