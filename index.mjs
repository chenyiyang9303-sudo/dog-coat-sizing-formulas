/**
 * Open-source Dog Garment Anatomical Proportion, Ease & Print Calibration Formulas
 * Reference implementation derived from https://dogclothespattern.com
 */

export const MM_TO_PT = 72 / 25.4;
export const CALIBRATION_SQUARES = {
  imperial2InPt: 50.8 * MM_TO_PT, // exact 144.00 pt
  metric5CmPt: 50.0 * MM_TO_PT,   // exact 141.7323 pt
  metric10CmPt: 100.0 * MM_TO_PT, // exact 283.4646 pt (ISO/A0 standard)
};

export const BREED_BASELINES_MM = {
  chihuahua:        { name: "Chihuahua",            neck: 220, chest: 310, back: 230, bellyDrop: 105 },
  dachshund:        { name: "Dachshund (Standard)", neck: 300, chest: 440, back: 430, bellyDrop: 145 },
  french_bulldog:   { name: "French Bulldog",       neck: 410, chest: 570, back: 330, bellyDrop: 185 },
  pug:              { name: "Pug",                  neck: 370, chest: 510, back: 315, bellyDrop: 165 },
  corgi:            { name: "Pembroke Welsh Corgi", neck: 400, chest: 600, back: 450, bellyDrop: 180 },
  poodle:           { name: "Miniature/Std Poodle", neck: 340, chest: 520, back: 410, bellyDrop: 175 },
  beagle:           { name: "Beagle",               neck: 360, chest: 550, back: 400, bellyDrop: 185 },
  whippet:          { name: "Whippet",              neck: 330, chest: 630, back: 510, bellyDrop: 240 },
  greyhound:        { name: "Greyhound",            neck: 380, chest: 770, back: 660, bellyDrop: 295 },
  labrador:         { name: "Labrador Retriever",   neck: 470, chest: 760, back: 580, bellyDrop: 265 },
  golden_retriever: { name: "Golden Retriever",     neck: 490, chest: 810, back: 640, bellyDrop: 280 },
};

export const GARMENT_EASE_MM = {
  velcro_winter_coat: { min: 45, default: 55, max: 75, seamAllowanceMm: 10 },
  fleece_pullover:    { min: 25, default: 32, max: 40, seamAllowanceMm: 10 },
  hooded_raincoat:    { min: 45, default: 55, max: 65, seamAllowanceMm: 10 },
  step_in_harness:    { min: 20, default: 25, max: 35, seamAllowanceMm: 10 },
  four_leg_onesie:    { min: 25, default: 35, max: 45, seamAllowanceMm: 10 },
};

export function calculateDogCoatDraftMetrics({
  neckGirthMm,
  chestGirthMm,
  backLengthMm,
  bellyDropMm,
  style = "velcro_winter_coat",
  easeMm,
  seamAllowanceMm = 10,
}) {
  const preset = GARMENT_EASE_MM[style] || GARMENT_EASE_MM.velcro_winter_coat;
  const appliedEase = typeof easeMm === "number" ? easeMm : preset.default;
  const finishedChestMm = chestGirthMm + appliedEase;
  const velcroOverlapMm = Math.max(50, Math.round(chestGirthMm * 0.14));
  const backToChestRatio = Number((backLengthMm / Math.max(1, chestGirthMm)).toFixed(2));
  const leashSlitOffsetMm = Math.round(backLengthMm * 0.28);
  const yardage44In = Number(((backLengthMm + bellyDropMm * 2 + seamAllowanceMm * 4 + 120) / 914.4).toFixed(2));

  let proportionProfile = "balanced";
  if (backToChestRatio >= 0.9) proportionProfile = "long-spine (Dachshund / Corgi)";
  else if (backToChestRatio <= 0.65) proportionProfile = "barrel-chest (French Bulldog / Pug)";
  else if (bellyDropMm / Math.max(1, chestGirthMm) >= 0.37) proportionProfile = "deep-brisket sighthound (Greyhound / Whippet)";

  return {
    finishedChestMm,
    finishedNeckMm: Math.round(neckGirthMm + appliedEase * 0.45),
    velcroOverlapMm,
    leashSlitOffsetMm,
    backToChestRatio,
    proportionProfile,
    estimatedOuterYards44In: Math.max(0.35, yardage44In),
  };
}
