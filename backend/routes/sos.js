const express = require("express");
const router = express.Router();

// In-memory stores for the hackathon demo. Swap for Firestore/Mongo later without
// changing the route contracts below.
let sosAlerts = [];
let communityReports = [
  {
    id: "rep_1",
    location_name: "Raj Nagar Extension",
    issue_type: "Poor lighting",
    description: "Street lights out from Ashoka Hotel to the main signal. Very dark at night.",
    severity: "moderate",
    verified: true,
    reported_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: "rep_2",
    location_name: "Kavi Nagar",
    issue_type: "Suspicious activity",
    description: "A person following lone women near the metro exit. Reported twice today.",
    severity: "high",
    verified: true,
    reported_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
];
let trustedContacts = [
  { id: "c1", name: "Ammo", relation: "Mother", phone: "+91-90000-00001" },
  { id: "c2", name: "Arun", relation: "Brother", phone: "+91-90000-00002" },
  { id: "c3", name: "Kavitha", relation: "Friend", phone: "+91-90000-00003" },
];

// ---- SOS ----

// POST /api/sos/trigger - body: { userId, latitude, longitude, batteryPercent, method }
// method: "button" | "voice"
router.post("/trigger", (req, res) => {
  const { userId = "demo_user", latitude, longitude, batteryPercent, method = "button" } = req.body;

  const alert = {
    id: `sos_${Date.now()}`,
    userId,
    latitude,
    longitude,
    batteryPercent,
    method,
    triggeredAt: new Date().toISOString(),
    notifiedContacts: trustedContacts.map((c) => c.id),
    status: "active",
  };
  sosAlerts.push(alert);

  // In production: trigger SMS/push to trustedContacts here (Twilio / FCM / etc.)
  res.status(201).json({
    message: "SOS triggered. Trusted contacts notified with live location.",
    alert,
  });
});

// GET /api/sos/active - list active SOS alerts (for a "guardian" view, if built)
router.get("/active", (req, res) => {
  res.json({ alerts: sosAlerts.filter((a) => a.status === "active") });
});

// POST /api/sos/:id/resolve
router.post("/:id/resolve", (req, res) => {
  const alert = sosAlerts.find((a) => a.id === req.params.id);
  if (!alert) return res.status(404).json({ error: "Alert not found." });
  alert.status = "resolved";
  alert.resolvedAt = new Date().toISOString();
  res.json({ message: "Alert marked resolved.", alert });
});

// ---- Trusted Contacts ----

router.get("/contacts", (req, res) => {
  res.json({ contacts: trustedContacts });
});

router.post("/contacts", (req, res) => {
  const { name, relation, phone } = req.body;
  if (!name || !phone) return res.status(400).json({ error: "name and phone are required." });
  const contact = { id: `c${Date.now()}`, name, relation: relation || "", phone };
  trustedContacts.push(contact);
  res.status(201).json({ contact });
});

router.delete("/contacts/:id", (req, res) => {
  trustedContacts = trustedContacts.filter((c) => c.id !== req.params.id);
  res.json({ message: "Contact removed." });
});

// ---- Community Reports ----

router.get("/reports", (req, res) => {
  res.json({ reports: communityReports });
});

// POST /api/sos/reports - body: { location_name, issue_type, description, severity }
router.post("/reports", (req, res) => {
  const { location_name, issue_type, description, severity = "moderate" } = req.body;
  if (!location_name || !issue_type) {
    return res.status(400).json({ error: "location_name and issue_type are required." });
  }
  const report = {
    id: `rep_${Date.now()}`,
    location_name,
    issue_type,
    description: description || "",
    severity,
    verified: false,
    reported_at: new Date().toISOString(),
  };
  communityReports.unshift(report);
  res.status(201).json({ report });
});

module.exports = router;
