# Orbit Flip 🌀

One-tap neon arcade game for phones. A dot orbits a ring — tap to flip inside/outside and dodge spikes.
Speed keeps rising. Runs are 20–90 seconds: built for "one more try" and for screen recording.

## Play
Open `index.html` in a phone browser (or host the folder on GitHub Pages / Netlify / Vercel — it's a PWA, so "Add to Home Screen" works offline).

## What's in it
| Viral loop | Monetization |
|---|---|
| **Daily Challenge** — same level for everyone today (seeded), Wordle-style | **PRO $7.99/mo** or **$49.99/yr** (anchor), 3-day free trial |
| **Share button** — emoji result card + link (native share sheet / clipboard) | Free tier: 1 ad-revive per run, interstitial every 3rd death (never after a new best) |
| Daily streak 🔥, PERFECT near-miss bonus, score milestones | PRO: no ads, 3 revives/run, Hardcore mode, 2 exclusive skins, 2× gems |
| Gems → 6 unlockable skins (free path to progress) | Paywall shown at natural moments: Hardcore tap, 2nd revive, ad screen |

## Going live (real money)
The demo uses a mock `Billing` object in `index.html`. To charge real subscriptions:
1. Wrap with **Capacitor** (`npx cap add ios / android`) → real App Store / Play builds.
2. Create subscription products in App Store Connect + Google Play Console (`pro_monthly` $7.99, `pro_yearly` $49.99).
3. Swap `Billing.purchase/restore` for **RevenueCat** (`Purchases.purchasePackage`, `restorePurchases`).
4. Swap the fake ad screen for **AdMob** rewarded + interstitial.
5. Apple dev account $99/yr, Google $25 one-time. Under 18 → a parent/guardian has to own the accounts.
