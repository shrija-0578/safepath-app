const fs = require("fs");
const path = require("path");

const CSV_PATH = path.join(__dirname, "..", "data", "survey_data.csv");

/**
 * Minimal CSV parser (no external dependency needed for a hackathon build).
 * Assumes no embedded commas/quotes within fields, which matches our Google Form export.
 */
function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).filter(Boolean).map((line) => {
    const values = line.split(",");
    const row = {};
    headers.forEach((h, i) => {
      row[h] = (values[i] ?? "").trim();
    });
    return row;
  });
}

let cache = null;
let cacheLoadedAt = 0;
const CACHE_TTL_MS = 5000; // re-read file at most every 5s, so a fresh CSV drop shows up quickly

function loadAllRows() {
  const now = Date.now();
  if (cache && now - cacheLoadedAt < CACHE_TTL_MS) return cache;

  if (!fs.existsSync(CSV_PATH)) {
    console.warn(`[dataLoader] No CSV found at ${CSV_PATH}`);
    cache = [];
    cacheLoadedAt = now;
    return cache;
  }

  const text = fs.readFileSync(CSV_PATH, "utf-8");
  cache = parseCSV(text);
  cacheLoadedAt = now;
  return cache;
}

function getAllLocations() {
  const rows = loadAllRows();
  const byId = {};
  for (const row of rows) {
    if (!byId[row.location_id]) {
      byId[row.location_id] = {
        location_id: row.location_id,
        location_name: row.location_name,
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
        rows: [],
      };
    }
    byId[row.location_id].rows.push(row);
  }
  return Object.values(byId);
}

function getRowsForLocation(locationId) {
  return loadAllRows().filter((r) => r.location_id === locationId);
}

module.exports = { loadAllRows, getAllLocations, getRowsForLocation, CSV_PATH };
