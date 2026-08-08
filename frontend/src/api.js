const BASE_URL = "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getLocations: () => request("/locations"),
  getLocation: (id) => request(`/locations/${id}`),
  getDeltaRisk: (id, currentTime) => request(`/locations/${id}/delta-risk?currentTime=${currentTime}`),
  compareRoute: (locationIds, timeOfDay) =>
    request("/locations/compare-route", {
      method: "POST",
      body: JSON.stringify({ locationIds, timeOfDay }),
    }),
  triggerSOS: (payload) =>
    request("/sos/trigger", { method: "POST", body: JSON.stringify(payload) }),
  getContacts: () => request("/sos/contacts"),
  addContact: (payload) =>
    request("/sos/contacts", { method: "POST", body: JSON.stringify(payload) }),
  getReports: () => request("/sos/reports"),
  addReport: (payload) =>
    request("/sos/reports", { method: "POST", body: JSON.stringify(payload) }),
};
