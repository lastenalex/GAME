# Pixel Pip: Viral Tokyo 🏙️🥤

A cute isometric (45°) pixel-art town builder set in Tokyo at night, combined with a one-tap viral chain reaction.

## How it plays
1. **Build** vending machines, konbini stores and **ad billboards** on empty lots. Upgrade each one up to level 5.
2. Shops earn coins every second, **even while the app is closed** (away earnings).
3. Tap **LAUNCH TREND**, then tap **one person**. The trend spreads person to person in a chain reaction. Billboards make it spread farther near them.
4. Everyone who caught it walks to your nearest shop and buys. Reach **80% = VIRAL** and every sale is doubled.
5. Expand the city for more streets, more people and bigger trends.

You get one tap per launch, so it can't be spammed: where and when you tap is the skill, and how you lay out your billboards is the strategy.

Also included: missions with levels, a 7-day daily gift, a Daily City challenge (same crowd for everyone), sharing, and keyboard, TV remote and controller support (arrows pan, Enter launches or picks).

## Where it runs
- iPhone, iPad, Mac: in the browser today (Add to Home Screen / Add to Dock).
- Apple TV: needs a native tvOS build. AirPlay works for now.
- Apple Watch: skipped.

## FREE vs PRO ($7.99/mo or $49.99/yr)
| | FREE | PRO |
|---|---|---|
| Trend launches | 5, +1 every 15 min (3 extra/day via ads) | Unlimited |
| City income | 1× | 2× |
| Away earnings | 50%, up to 4h | 100%, up to 12h |
| Trend reach | normal | +25% |
| Gold vending machines | — | ✓ |
| Ads | optional | none |

## Going live (real money)
The demo uses a mock `Billing` object in `index.html`.
1. Wrap the game with **Capacitor** for iOS and Mac (iPad app on Mac). For Apple TV, plan a native SwiftUI/SpriteKit port.
2. Create the subscriptions `pro_monthly` and `pro_yearly` in App Store Connect.
3. Swap `Billing.purchase` for **RevenueCat**, and swap the placeholder ad screen for **AdMob** rewarded ads.
4. You'll need an Apple developer account ($99/yr). If you're under 18, a parent has to own it.
