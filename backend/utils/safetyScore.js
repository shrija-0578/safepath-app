/**
 * Dynamic Safety Score Engine
 * ----------------------------
 * Based on: Safety Score = (wL.L + wH.H + wc.C - wR.R) x Mtime
 *
 * Where, mapped onto our survey form fields:
 *   L  (Lighting Index)      <- street_lighting            (1-5)
 *   H  (Safe Havens Density) <- cctv_present + police_presence + public_transport_available
 *   C  (Crowd/Activity)      <- crowd_level + women_seen_walking + open_shops_after_8pm
 *   R  (Risk factor)         <- inverse of road_condition + visibility (lower = riskier)
 *   Mtime (Time multiplier)  <- time_of_observation lookup
 *
 * Weights (defaults, tunable): wL=0.35, wH=0.35, wc=0.15, wR=0.15
 *
 * Output is normalized to 0-100.
 */

const WEIGHTS = {
  wL: 0.35, // lighting
  wH: 0.35, // safe havens (cctv/police/transport)
  wc: 0.15, // crowd/activity
  wR: 0.15, // risk (subtracted)
};

const TIME_MULTIPLIER = {
  Morning: 1.0,
  Afternoon: 1.0,
  Evening: 0.85,
  Night: 0.55,
};

function toNum(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function yesNoToScore(v) {
  return String(v).trim().toLowerCase() === "yes" ? 1 : 0;
}

/**
 * Normalize a single survey row into the four core sub-scores (each 0-1 scale).
 */
function computeSubScores(row) {
  // Lighting: form scale 1-5 -> 0-1
  const L = toNum(row.street_lighting, 3) / 5;

  // Safe Havens Density: blend of CCTV, police presence, and public transport (binary each)
  const cctv = yesNoToScore(row.cctv_present);
  const police = yesNoToScore(row.police_presence);
  const transport = yesNoToScore(row.public_transport_available);
  const H = (cctv + police + transport) / 3;

  // Crowd / Activity Index: blend of crowd level, women seen walking, shops open after 8pm
  const crowdLevel = toNum(row.crowd_level, 3) / 5;
  const womenWalking = toNum(row.women_seen_walking, 2) / 5;
  const shopsOpen = toNum(row.open_shops_after_8pm, 2) / 5;
  const C = (crowdLevel + womenWalking + shopsOpen) / 3;

  // Risk factor: derived from poor visibility + poor road condition (both 1-5, inverted)
  const visibility = toNum(row.visibility, 3) / 5;
  const roadCondition = toNum(row.road_condition, 3) / 5;
  const R = 1 - (visibility + roadCondition) / 2; // higher R = more risk

  return { L, H, C, R };
}

/**
 * Compute the raw weighted safety score (0-1 scale) for one survey row, before time multiplier.
 */
function computeBaseScore(row) {
  const { L, H, C, R } = computeSubScores(row);
  const raw = WEIGHTS.wL * L + WEIGHTS.wH * H + WEIGHTS.wc * C - WEIGHTS.wR * R;
  return Math.max(0, Math.min(1, raw));
}

/**
 * Compute the final Safety Score (0-100) for one survey row, including time-of-day multiplier.
 */
function computeSafetyScore(row) {
  const base = computeBaseScore(row);
  const mtime = TIME_MULTIPLIER[row.time_of_observation] ?? 1.0;
  const score = base * mtime * 100;
  return Math.round(score * 10) / 10; // one decimal place
}

/**
 * Aggregate multiple survey rows for the same location into one location-level summary.
 * Returns overall score, per-time-of-day breakdown, and factor breakdown (for UI bars).
 */
function aggregateLocation(rows) {
  if (!rows.length) return null;

  const perTime = {};
  for (const t of Object.keys(TIME_MULTIPLIER)) {
    const rowsForTime = rows.filter((r) => r.time_of_observation === t);
    if (rowsForTime.length) {
      const avgScore =
        rowsForTime.reduce((sum, r) => sum + computeSafetyScore(r), 0) / rowsForTime.length;
      perTime[t] = Math.round(avgScore * 10) / 10;
    }
  }

  const overallScore =
    Object.values(perTime).length > 0
      ? Math.round((Object.values(perTime).reduce((a, b) => a + b, 0) / Object.values(perTime).length) * 10) / 10
      : Math.round((rows.reduce((sum, r) => sum + computeSafetyScore(r), 0) / rows.length) * 10) / 10;

  // Average sub-scores across all rows, for the "safety factors" breakdown bars in the UI
  const subs = rows.map(computeSubScores);
  const avgSub = (key) => Math.round((subs.reduce((s, x) => s + x[key], 0) / subs.length) * 100);

  // "Feeling of safety" ground truth, for validating the computed score (Option A)
  const avgFeeling =
    rows.reduce((sum, r) => sum + toNum(r.feeling_of_safety, 5), 0) / rows.length;
  const feelingNormalized = Math.round((avgFeeling / 10) * 100);

  return {
    overallScore,
    perTimeOfDay: perTime,
    factors: {
      streetLighting: avgSub("L"),
      crowdDensity: avgSub("C"),
      safeHavens: avgSub("H"),
      riskLevel: avgSub("R"),
    },
    feelingOfSafety: {
      averageRaw: Math.round(avgFeeling * 10) / 10, // 1-10 scale
      normalized: feelingNormalized, // 0-100 scale, comparable to overallScore
      deltaFromComputed: Math.round((feelingNormalized - overallScore) * 10) / 10,
    },
    responseCount: rows.length,
  };
}

/**
 * Delta Risk % — how much has current conditions deviated from the baseline (e.g. daytime) score.
 * Delta Risk % = (1 - currentSegmentScore / initialBaselineScore) x 100
 * If Delta Risk >= 25%, an immediate dynamic reroute should be triggered (per spec).
 */
function computeDeltaRisk(currentScore, baselineScore) {
  if (!baselineScore) return 0;
  const delta = (1 - currentScore / baselineScore) * 100;
  return Math.round(delta * 10) / 10;
}

const DYNAMIC_REROUTE_THRESHOLD = 25; // percent

module.exports = {
  WEIGHTS,
  TIME_MULTIPLIER,
  computeSubScores,
  computeBaseScore,
  computeSafetyScore,
  aggregateLocation,
  computeDeltaRisk,
  DYNAMIC_REROUTE_THRESHOLD,
};
