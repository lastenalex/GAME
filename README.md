# Pixel Pip: Sleepwalk Tokyo 😴🏙️

Pip is sleepwalking across the rooftops of Tokyo at night. **You don't control Pip. You control the city.**
Pip can only step one floor up or down. When a building ahead is the wrong height (it glows **red**), **tap it** and it snaps level with the building before it.
Empty lots (red dotted outline) get a new building when you tap them.

- One rule to learn: tap the red buildings. The first run has a slow-motion tutorial with a pointing hand.
- **CLUTCH**: fix a building right before Pip steps on it for bonus coins.
- **Fix combos**, plus **rising buildings** that keep growing on their own.
- **DREAM FEVER**: Pip floats on a cloud, every building auto-levels, and coins are doubled.
- **Events**: Coin Rain, Earthquake (buildings shift), Dream Rush.
- **Districts**: Shinjuku, Shibuya (Mt. Fuji), Akihabara (rain), Asakusa (cherry blossoms).
- Keyboard, TV remote or controller: Space / Enter / A fixes the next red building.

## Play
Open `index.html` in a phone browser, or host the folder (GitHub Pages / Netlify). It's a PWA, so "Add to Home Screen" makes it feel like an app.

## Where it runs
| Device | How | Controls |
|---|---|---|
| Phone / tablet | Browser, or Add to Home Screen | Tap |
| MacBook / PC | Browser (Safari: File → Add to Dock) | Space, ↑, W, Enter, or click |
| Smart TV (Android/Google TV, Samsung, LG) | TV browser | Remote OK/arrows; back key returns to menu |
| Any screen + controller | Xbox / PlayStation / Switch pad | A = jump, D-pad = menus, B = back |
| Apple TV | No browser — AirPlay from iPhone/Mac, or a native tvOS build later | — |
| Apple Watch | Can't run web games — needs a native watchOS app | — |

## Hooks that keep people playing
- **3 missions at a time**: finish 3 → level up, and the missions get harder.
- **Daily gift**: a 7-day reward ladder that resets if you skip a day.
- **Daily Run**: the same seeded level for everyone today, plus a streak.
- **BEST flag** placed in the world at your record, and "ONLY 23M FROM YOUR BEST!" after a run.
- **Stomp combos**: coins and pitch climb with the combo.
- **4 biomes** that unlock as you run (Green Hills → Sunset Valley → Night Woods → Candy Land).
- **8 heroes** to unlock with coins (2 are PRO-only).
- Forgiving controls: 3 hearts, coyote time, jump buffering, double jump, and pits only cost a heart.

## Ads (light by design)
No forced ads. There are only two optional "watch ad" buttons after a run: **Revive** (once per run) and **2X coins**.

## FREE vs PRO ($7.99/mo or $49.99/yr)
| | FREE | PRO |
|---|---|---|
| Runs | 5, +1 every 15 min (3 extra/day via ads) | Unlimited |
| Daily Run | 1 try | Unlimited tries |
| Coins | 1× | 2× |
| Hearts | 3 | 4 |
| Fever time | 6s | 10s |
| Revives | 1 (watch ad) | 2 free |
| ⚡ Boost | 150 coins | Free |
| Heroes | 6 | All 8 |
| Gold trail + ★PRO badge | — | ✓ |
| Ads | Optional | None |

After every run, free players see exactly what PRO would have given them on that run.

## Going live (real money)
The demo uses a mock `Billing` object in `index.html`.
1. Wrap the game with **Capacitor** for iOS and Android builds.
2. Create the subscriptions `pro_monthly` and `pro_yearly` in App Store Connect and the Google Play Console.
3. Swap `Billing.purchase` for **RevenueCat**, and swap the placeholder ad screen for **AdMob** rewarded ads.
4. You'll need an Apple developer account ($99/yr) and a Google Play account ($25). If you're under 18, a parent has to own them.
