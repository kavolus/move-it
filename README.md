# Move It

**Move it… or chance it.** A fast, honest answer to the question every NYC driver asks twice a week: *do I need to move my car?*

Pick a block, see the alternate-side-parking window, and get a risk estimate for getting ticketed, blending a historical enforcement baseline with live neighbor reports.

<p>
  <img src="docs/home.png" width="260" alt="Home: streets with live risk">
  <img src="docs/street-detail.png" width="260" alt="Street detail: risk, confidence, schedule and live reports">
</p>

## What's in the demo
- **Home:** searchable blocks, with schedule and risk at a glance
- **Street detail:** risk %, confidence, the baseline vs. live-report adjustment, schedule, recent reports
- **Report:** one-tap crowd reports (enforcement here, street looks clear, …) that move the estimate
- **Saved:** the blocks you care about

Risk logic is deterministic: `baseline risk + recent live-report adjustment`, weighted by recency (see `src/services/riskEngine.ts`). The demo ships with Williamsburg / Greenpoint mock data.

## Stack
Expo · React Native · TypeScript · React Navigation. No backend; the data layer is isolated so it can be swapped for a real API.

## Run it
```bash
npm install
npx expo start        # press i (iOS), a (Android) or w (web)
```

## Roadmap
- Replace mock data with enforcement rates derived from NYC Open Data
- Live push alerts the night before your block's window
- Backend for crowd reports

> Risk estimates only. Always check the posted signs.

© Stephen Kavolus
