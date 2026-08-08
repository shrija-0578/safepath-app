const express = require("express");
const router = express.Router();
const { getAllLocations, getRowsForLocation } = require("../utils/dataLoader");
const { aggregateLocation, computeDeltaRisk, DYNAMIC_REROUTE_THRESHOLD } = require("../utils/safetyScore");

// GET /api/locations - all 30 locations with their aggregated safety score
router.get("/", (req, res) => {
  const locations = getAllLocations();
  const result = locations.map((loc) => {
    const summary = aggregateLocation(loc.rows);
    return {
      location_id: loc.location_id,
      location_name: loc.location_name,
      latitude: loc.latitude,
      longitude: loc.longitude,
      ...summary,
    };
  });
  res.json({ count: result.length, locations: result });
});

// GET /api/locations/:id - single location detail with full breakdown
router.get("/:id", (req, res) => {
  const rows = getRowsForLocation(req.params.id);
  if (!rows.length) {
    return res.status(404).json({ error: "Location not found or no survey data yet." });
  }
  const summary = aggregateLocation(rows);
  res.json({
    location_id: req.params.id,
    location_name: rows[0].location_name,
    latitude: Number(rows[0].latitude),
    longitude: Number(rows[0].longitude),
    ...summary,
  });
});

// GET /api/locations/:id/delta-risk?currentTime=Night - compares current time-of-day score
// against the daytime baseline for that location. Flags if a dynamic reroute is warranted.
router.get("/:id/delta-risk", (req, res) => {
  const rows = getRowsForLocation(req.params.id);
  if (!rows.length) {
    return res.status(404).json({ error: "Location not found or no survey data yet." });
  }
  const summary = aggregateLocation(rows);
  const currentTime = req.query.currentTime || "Night";
  const baseline = summary.perTimeOfDay.Morning ?? summary.overallScore;
  const current = summary.perTimeOfDay[currentTime] ?? summary.overallScore;

  const deltaRisk = computeDeltaRisk(current, baseline);
  res.json({
    location_id: req.params.id,
    location_name: rows[0].location_name,
    baselineScore: baseline,
    currentScore: current,
    currentTime,
    deltaRiskPercent: deltaRisk,
    shouldReroute: deltaRisk >= DYNAMIC_REROUTE_THRESHOLD,
    rerouteThreshold: DYNAMIC_REROUTE_THRESHOLD,
  });
});

// POST /api/locations/compare-route - compare safety scores across a set of location IDs (a route)
// body: { locationIds: ["loc_01","loc_05","loc_12"], timeOfDay: "Evening" }
router.post("/compare-route", (req, res) => {
  const { locationIds = [], timeOfDay = "Evening" } = req.body;
  if (!Array.isArray(locationIds) || locationIds.length === 0) {
    return res.status(400).json({ error: "locationIds array is required." });
  }

  const segments = locationIds.map((id) => {
    const rows = getRowsForLocation(id);
    if (!rows.length) return { location_id: id, error: "No data" };
    const summary = aggregateLocation(rows);
    return {
      location_id: id,
      location_name: rows[0].location_name,
      score: summary.perTimeOfDay[timeOfDay] ?? summary.overallScore,
      factors: summary.factors,
    };
  });

  const validScores = segments.filter((s) => typeof s.score === "number").map((s) => s.score);
  const routeScore = validScores.length
    ? Math.round((validScores.reduce((a, b) => a + b, 0) / validScores.length) * 10) / 10
    : 0;

  res.json({ routeScore, timeOfDay, segments });
});

module.exports = router;
