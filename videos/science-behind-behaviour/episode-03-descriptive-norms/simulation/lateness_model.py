"""Illustrative classroom model for Episode 3. NOT research data.

Thirty pupils, each late on about 1 day in 5 by habit (6 of 30).
What they BELIEVE is normal depends on what the teacher says.
Each pupil's chance of being late next lesson moves a small way (PULL) from
their habit towards the share of the class they believe is late.

Assumptions, chosen by us and not measured:
  "Too many of you are late"     -> pupils picture half the class late (0.50)
  "24 of you were here on time"  -> pupils picture the truth (0.20)
  PULL = 0.2, kept small because real effects of such messages look small.
"""
import random
N, HABIT, PULL, RUNS = 30, 0.20, 0.20, 20000
def run(belief):
    p = HABIT + PULL * (belief - HABIT)
    return sum(random.random() < p for _ in range(N))
if __name__ == "__main__":
    random.seed(3)
    for name, b in [("too many of you are late", .5), ("24 of you were on time", .2)]:
        r = sorted(run(b) for _ in range(RUNS))
        print(f"{name:28s} mean late {sum(r)/RUNS:.1f}   middle 90% of runs {r[RUNS//20]} to {r[-RUNS//20]}")
