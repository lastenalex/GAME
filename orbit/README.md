# Orbit Snap

One-tap pixel arcade game. Orbi, a tiny pixel planet, circles a planet. Tap to launch along the orbit, fly straight, and snap into the next planet's orbit. Miss and you drift into space.

- **Easy on purpose:** huge snap zones (the teal dotted ring), slow orbits, an aim guide for the first planets and a generous lap timer. Asteroids and wider swings come in slowly. The game-over screen nudges with "ONLY 2 TO 20!".
- **Video ads (in-house, Duolingo-style):** 3 animated mini cartoons starring Orbi that sell PRO: *Ad Attack*, *So Close* and *Drip*. One plays after every 2nd death for free players and can be skipped after 4s. An end card with "GET PRO" appears in the last seconds. Settings are in `CFG`.
- **Revive:** once per run (score 3+). Free players watch a full reward ad, PRO players revive for free.
- **ORBIT PRO, $2.99/week:** no ads, 2x coins, a free revive every run, and gold + rainbow skins. Billing is a mock (`Billing`). Swap in RevenueCat when wrapping with Capacitor.
- **Retention hooks:** a best-score flag marks your record in the sky, with a celebration when you pass it. There's also a daily gift with a 7-day streak, gold planets worth +5 coins, "close one" bonuses for near misses with asteroids, and drifting planets after 20.
- **Game feel:** a shockwave on every snap, a flight trail, the score pops, combos climb a musical scale, and there's a first-run tutorial and a mute button.
