"""Illustrative classroom model for Episode 2. NOT research data.

Thirty pupils answer one question. 20 privately know the right answer.
Three hands go up first, and everyone sees them. Each remaining pupil who knows
the answer switches to the early hands' answer with probability FOLLOW.

FOLLOW = 1/3  when the early hands agree with each other. Borrowed from Asch.
FOLLOW = 1/12 when one early hand gives the right answer (a quarter as often, Asch).
FOLLOW = 0    when everyone writes first and shows together.
Assumptions: laboratory rates carry over to a class, pupils look only at the
first three hands, and nobody who is wrong switches to the right answer.
"""
import random
KNOW, RUNS = 20, 20000
def run(follow, early_right):
    rest = KNOW - early_right
    return early_right + sum(random.random() >= follow for _ in range(rest))
if __name__ == "__main__":
    random.seed(2)
    for name, f, e in [("hands up, early three wrong", 1/3, 0), ("hands up, one early ally", 1/12, 1), ("write first, show together", 0, 0)]:
        r = sorted(run(f, e) for _ in range(RUNS))
        print(f"{name:30s} mean right {sum(r)/RUNS:.1f}   middle 90% of runs {r[RUNS//20]} to {r[-RUNS//20]}")
