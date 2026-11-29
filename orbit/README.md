# Orbit Snap

One-tap pixel game. Tap to switch between two rings around a planet and dodge the red blocks.

- **Easy on purpose:** it starts slow, the gaps are wide, the speed ramps up gently and the hitbox is a little forgiving. The game-over screen says things like "ONLY 3 TO 25!" to pull you into one more try.
- **Ads:** an in-house ad promoting PRO shows after every 2nd death for free players. You can skip it after 4s. Settings are in `CFG` at the top of the script.
- **Revive:** once per run (score 5+). Free players watch an ad, PRO players revive for free.
- **ORBIT PRO, $2.99/week:** no ads, 2x coins, a free revive every run, and 2 exclusive skins. Billing is a mock (`Billing` object). Swap in RevenueCat when wrapping with Capacitor for iOS/Android.
