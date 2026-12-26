# Reflex Arcade

[Launch Reflex Arcade ↗](https://aangell1.github.io/angell-labs/#reflex-arcade)

Test your reactions, aim, memory and precision. Chase your local best or try today’s challenge.

Open index.html in a recent browser. No install, server or network access is required.

## How it works

The daily challenge cycles every UTC day. A seeded random number generator keeps the sequence consistent for that day. The top ten for each mode stay in local browser storage. Display latency and input devices can affect measurements.

## Try a round

| Mode | Goal | Scoring |
| --- | --- | --- |
| Reaction | Wait until the field turns green | Lower milliseconds win. Early clicks cancel the attempt. |
| Aim | Hit shrinking targets for 15 seconds | Count successful hits. Misses are shown separately. |
| Memory | Reproduce the flash sequence | Count fully completed levels. |
| Precision | Click ten bullseyes | Up to 100 per shot. |

Precision uses the distance from the center divided by target radius. The inner 10% earns full credit to account for coordinate rounding. Beyond that, the score falls linearly to zero at the edge. A perfect ten scores 1,000.

## State and timing

Changing modes cancels scheduled work. A countdown uses the browser's monotonic clock. Background tabs can throttle callbacks. Daily games use a UTC date seed and a separate score key. Local results are editable by the device owner, so they suit practice rather than competitive verification.

## Development

The standalone page includes its styles, data and JavaScript. Look between the ENGINE START and ENGINE END comments in [index.html](index.html) for the calculation exercised by [the tests](engine.test.cjs). Run the following from the repository root with Node.js 22 or later.

```sh
node --test engine.test.cjs
```

GitHub Actions runs these tests on pushes and pull requests. The [portfolio browser suite](https://github.com/aangell1/angell-labs/blob/main/smoke.cjs) exercises the embedded version. The portfolio uses a published snapshot, so changing this repository alone does not update the live demo.
