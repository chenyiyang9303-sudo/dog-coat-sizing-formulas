# Dog Coat Sizing & Parametric Sewing Formulas (`dog-coat-sizing-formulas`)

Open-source anatomical measurement baselines, garment ease standards, Velcro overlap formulas, and `1:1` PDF print/projector calibration constants for drafting custom-fit dog clothing.

Built and maintained by **[DogCoatPatternMaker](https://dogclothespattern.com/)** — an interactive 4-measurement pet garment CAD studio that exports print-at-home A4/US Letter tiled PDFs and single-sheet **ISO A0 Projector PDFs**.

- **Interactive Online Calculator**: [Free Dog Clothes Size & Yardage Calculator](https://dogclothespattern.com/tools/dog-coat-size-calculator)
- **Single-Sheet A0 Projector Specs**: [Projector Dog Coat Sewing Pattern Guide](https://dogclothespattern.com/patterns-pdf/projector-dog-coat-sewing-pattern-pdf)
- **Live GitHub Pages Reference Sheet & Calculator**: [https://chenyiyang9303-sudo.github.io/dog-coat-sizing-formulas/](https://chenyiyang9303-sudo.github.io/dog-coat-sizing-formulas/)

---

## Why Static S / M / L Dog Coat Charts Fail

Grading dog coats from weight alone breaks across three common anatomical silhouettes:

1. **Long-Spine Breeds** ([Dachshund Coat Pattern](https://dogclothespattern.com/patterns-pdf/dachshund-coat-sewing-pattern-pdf), [Corgi Coat Pattern](https://dogclothespattern.com/patterns-pdf/corgi-coat-sewing-pattern-pdf)): `Back Length / Chest Girth >= 0.90`. Standard Medium fits the ribcage (`440 mm`) but leaves `80-110 mm` of lower spine exposed.
2. **Barrel-Chest / Brachycephalic Breeds** ([French Bulldog Jacket Pattern](https://dogclothespattern.com/patterns-pdf/french-bulldog-jacket-pattern-pdf)): `Back Length / Chest Girth <= 0.65`. Thick `410 mm` neck and `570 mm` chest paired with a compact `330 mm` topline.
3. **Deep-Brisket Sighthounds** ([Greyhound Coat Pattern](https://dogclothespattern.com/patterns-pdf/greyhound-coat-pattern-pdf), [Whippet Coat Pattern](https://dogclothespattern.com/patterns-pdf/whippet-coat-sewing-pattern-pdf)): `Belly Drop / Chest Girth >= 0.37` with narrow waist tuck requiring contoured rump darts so flat coats do not spin sideways.

---

## 11-Breed Anatomical Reference Matrix (`mm`)

| Breed Profile | Neck Girth | Deepest Chest | Back Length | Belly Drop | Back / Chest Ratio |
|---|---:|---:|---:|---:|---:|
| Chihuahua | 220 | 310 | 230 | 105 | `0.74` |
| Dachshund (Std) | 300 | 440 | 430 | 145 | **`0.98`** |
| French Bulldog | 410 | 570 | 330 | 185 | **`0.58`** |
| Pug | 370 | 510 | 315 | 165 | `0.62` |
| Pembroke Welsh Corgi | 400 | 600 | 450 | 180 | `0.75` |
| Miniature/Std Poodle | 340 | 520 | 410 | 175 | `0.79` |
| Beagle | 360 | 550 | 400 | 185 | `0.73` |
| Whippet | 330 | 630 | 510 | 240 | `0.81` |
| Greyhound | 380 | 770 | 660 | 295 | `0.86` |
| Labrador Retriever | 470 | 760 | 580 | 265 | `0.76` |
| Golden Retriever | 490 | 810 | 640 | 280 | `0.79` |

---

## Quick Usage (Node.js / Browser ESM)

```js
import { calculateDogCoatDraftMetrics } from "./index.mjs";

const dachshundDraft = calculateDogCoatDraftMetrics({
  neckGirthMm: 300,
  chestGirthMm: 440,
  backLengthMm: 430,
  bellyDropMm: 145,
  style: "velcro_winter_coat",
});

console.log(dachshundDraft);
// {
//   finishedChestMm: 495,
//   finishedNeckMm: 325,
//   velcroOverlapMm: 62,
//   leashSlitOffsetMm: 120,
//   backToChestRatio: 0.98,
//   proportionProfile: "long-spine (Dachshund / Corgi)",
//   estimatedOuterYards44In: 0.96
// }
```

## License

MIT © [DogCoatPatternMaker](https://dogclothespattern.com/)
