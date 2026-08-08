import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lightbulb, Users, Camera, ShieldCheck } from "lucide-react";
import { api } from "../api";
import ScoreRing from "../components/ScoreRing.jsx";
import BottomNav from "../components/BottomNav.jsx";

// A demo "route" through a few surveyed locations. In production this would come
// from a routing API (Mapbox/Google Directions) snapped to nearest surveyed points.
const DEMO_ROUTES = [
  { id: "A", label: "Route A", locationIds: ["loc_01", "loc_21", "loc_24"], distanceKm: 1.4, minutes: 18 },
  { id: "B", label: "Route B", locationIds: ["loc_01", "loc_13", "loc_18"], distanceKm: 1.2, minutes: 12 },
  { id: "C", label: "Route C", locationIds: ["loc_01", "loc_08", "loc_04"], distanceKm: 1.6, minutes: 15 },
];

function currentTimeOfDay() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "Morning";
  if (h >= 12 && h < 17) return "Afternoon";
  if (h >= 17 && h < 20) return "Evening";
  return "Night";
}

export default function RouteComparison() {
  const navigate = useNavigate();
  const [results, setResults] = useState({});
  const [selected, setSelected] = useState("A");
  const [loading, setLoading] = useState(true);
  const timeOfDay = currentTimeOfDay();

  useEffect(() => {
    Promise.all(
      DEMO_ROUTES.map((r) => api.compareRoute(r.locationIds, timeOfDay).then((res) => [r.id, res]))
    )
      .then((entries) => setResults(Object.fromEntries(entries)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [timeOfDay]);

  const best = Object.entries(results).sort((a, b) => b[1].routeScore - a[1].routeScore)[0]?.[0];
  const current = results[selected];
  const routeMeta = DEMO_ROUTES.find((r) => r.id === selected);

  const factorIcons = {
    streetLighting: Lightbulb,
    crowdDensity: Users,
    safeHavens: Camera,
    riskLevel: ShieldCheck,
  };
  const factorLabels = {
    streetLighting: "Street Lighting",
    crowdDensity: "Crowd Density",
    safeHavens: "CCTV & Police",
    riskLevel: "Risk Level",
  };

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center gap-3 mb-1">
        <button onClick={() => navigate("/home")} className="w-9 h-9 rounded-full bg-bg-card flex items-center justify-center">
          <ArrowLeft size={18} />
        </button>
        <h1 className="font-display text-lg font-bold">Route Comparison</h1>
      </div>
      <p className="text-xs text-text-muted mb-5 ml-12">Ghaziabad · {timeOfDay}</p>

      {/* route score chips */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {DEMO_ROUTES.map((r) => {
          const score = results[r.id]?.routeScore ?? 0;
          const isSelected = selected === r.id;
          return (
            <button
              key={r.id}
              onClick={() => setSelected(r.id)}
              className={`bg-bg-card rounded-xl p-3 flex flex-col items-center gap-1 border ${
                isSelected ? "border-accent-cyan" : "border-transparent"
              }`}
            >
              <ScoreRing score={score} size={44} strokeWidth={4} />
              <span className="text-[11px] text-text-secondary mt-1">{r.minutes} min</span>
            </button>
          );
        })}
      </div>

      {best === selected && (
        <div className="bg-status-safe/10 border border-status-safe/30 rounded-full px-3 py-1 inline-flex items-center gap-1 mb-3">
          <ShieldCheck size={12} className="text-status-safe" />
          <span className="text-[11px] text-status-safe font-medium">RECOMMENDED · SAFEST</span>
        </div>
      )}

      <div className="bg-bg-card rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <p className="font-semibold text-sm">Route {selected} {best === selected && "— Safest"}</p>
          <ScoreRing score={current?.routeScore ?? 0} size={40} strokeWidth={4} />
        </div>
        <div className="flex gap-4 text-xs text-text-secondary">
          <span>{routeMeta.minutes} min</span>
          <span>{routeMeta.distanceKm} km</span>
        </div>
      </div>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">SAFETY FACTORS</p>
      <div className="flex flex-col gap-3 mb-5">
        {current?.segments?.[0]?.factors &&
          Object.entries(current.segments[0].factors).map(([key, value]) => {
            const Icon = factorIcons[key];
            return (
              <div key={key} className="flex items-center gap-3">
                <Icon size={15} className="text-accent-cyan shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-secondary">{factorLabels[key]}</span>
                    <span className="text-text-primary font-medium">{value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-gradient rounded-full"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      <div className="bg-accent-purple/10 border border-accent-purple/20 rounded-xl p-4">
        <p className="text-xs font-semibold text-accent-purple mb-1">WHY THIS ROUTE?</p>
        <p className="text-xs text-text-secondary leading-relaxed">
          {best === selected
            ? "Better lighting, higher pedestrian activity, and more police/CCTV coverage along this route compared to the alternatives."
            : "This route is shorter but passes through segments with lower lighting or crowd density at this time of day."}
        </p>
      </div>

      {!loading && (
        <button
          onClick={() => navigate("/navigate")}
          className="w-full bg-brand-gradient text-white font-semibold py-4 rounded-xl mt-5 shadow-glow"
        >
          Navigate this route
        </button>
      )}

      <BottomNav />
    </div>
  );
}
