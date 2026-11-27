# Pixel Pip: Vending Empire 🥤🏙️ (3D)

A 3D neon night-time Tokyo built with three.js: lit skyscrapers, giant animated LED screens, vertical neon signs, a red lattice tower, scramble crossings and crowds on the sidewalks. Glow (bloom) post-processing, and buildings fade when they block your view.

Controls: drag to move, pinch or scroll to zoom, two fingers or right-drag to rotate, plus the + / − buttons. Vending machines only go against building walls, facing the street, like in real Tokyo (never in parks).

## How it plays
- **Tap a pink + on any sidewalk** to place a vending machine. It earns coins every second, even while the app is closed.
- **Upgrade each spot**: Vending Machine → Double Machine → Vending Corner → Vending Kiosk → Vending Store.
- **Trendy drinks**: unlock Ramune Soda, Matcha Latte, Bubble Tea, White Peach Tea, Melon Cream Soda, Sakura Milk, Yuzu Sparkling (plus Galaxy Energy for PRO), and choose what each machine stocks.
- **Rent billboards**: tap any rooftop billboard or giant LED screen on Tokyo's skyscrapers and rent it for 30 minutes (60 with PRO). It runs your drink ad, blasts trends to the people around it, and boosts nearby machines. Posters and Influencers are global ad upgrades.
- **Tokyo**: glass skyscrapers, stepped towers with helipads and red blinking lights, a red lattice tower landmark, scramble crossings and neon signs. Buildings in front of the middle of the screen fade so you can always see the street.
- **LAUNCH TREND (social media)**: pick a drink and tap who posts it first. The post reaches their followers all over Tokyo (glowing arcs), and some of them share it again. ★ Influencers (gold stars) reach far more people. A live counter shows views, likes and shares on "PipTok". The old rule: tap one person. Everyone passes it to their 2 nearest neighbours, and everyone who catches it walks to your machines that stock that drink and buys. **80% = VIRAL** = 2× sales.
- **Unlock districts**: Shibuya → Harajuku → Akihabara → Shinjuku, each with more sidewalks and more people.
- **Zoom**: pinch, mouse wheel, +/− buttons, or LB/RB on a controller. Drag to move around.
- Real-life scale: a vending machine is just a bit taller than a person.

- **Next city**: own all 4 districts, 12 machine spots and 3 Vending Stores, then open Osaka → Seoul → Paris → New York → Dubai → London. Each new city restarts your empire with +75% income forever.

Also included: missions with levels, a 7-day daily gift, a daily challenge, away earnings, sharing, and keyboard, TV remote and controller support.

## Where it runs
- iPhone, iPad, Mac: in the browser today (Add to Home Screen / Add to Dock).
- Apple TV: needs a native tvOS build. AirPlay works for now.
- Apple Watch: skipped.

## FREE vs PRO ($7.99/mo or $49.99/yr)
| | FREE | PRO |
|---|---|---|
| Trend launches | 5, +1 every 15 min (3 extra/day via ads) | Unlimited |
| Machine income | 1× | 2× |
| Away earnings | 50%, up to 4h | 100%, up to 12h |
| Trend reach | normal | +25% |
| Galaxy Energy drink + gold machines | — | ✓ |
| Ads | optional | none |

## Going live (real money)
The demo uses a mock `Billing` object in `index.html`.
1. Wrap the game with **Capacitor** for iOS and Mac (iPad app on Mac). For Apple TV, plan a native SwiftUI/SpriteKit port.
2. Create the subscriptions `pro_monthly` and `pro_yearly` in App Store Connect.
3. Swap `Billing.purchase` for **RevenueCat**, and swap the placeholder ad screen for **AdMob** rewarded ads.
4. You'll need an Apple developer account ($99/yr). If you're under 18, a parent has to own it.
