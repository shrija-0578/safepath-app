import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Shield, Navigation2, MessageSquareWarning, TriangleAlert, ChevronRight } from "lucide-react";
import { api } from "../api";
import ScoreRing from "../components/ScoreRing.jsx";
import BottomNav from "../components/BottomNav.jsx";

function currentTimeOfDay() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "Morning";
  if (h >= 12 && h < 17) return "Afternoon";
  if (h >= 17 && h < 20) return "Evening";
  return "Night";
}

export default function Home() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const timeOfDay = currentTimeOfDay();

  useEffect(() => {
    Promise.all([api.getLocations(), api.getReports()])
      .then(([locData, repData]) => {
        setLocations(locData.locations);
        setReports(repData.reports.slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Pick a "current area" - for the demo, the first location. In a real build this
  // comes from device geolocation matched to the nearest surveyed location.
  const currentArea = locations[0];
  const currentScore = currentArea?.perTimeOfDay?.[timeOfDay] ?? currentArea?.overallScore ?? 0;

  const activeUsers = 347;
  const reportsToday = 12;

  const quickActions = [
    { label: "Safe Route", icon: Shield, to: "/routes", color: "text-accent-purple" },
    { label: "Navigate", icon: Navigation2, to: "/navigate", color: "text-accent-cyan" },
    { label: "Reports", icon: MessageSquareWarning, to: "/community", color: "text-status-warning" },
    { label: "SOS", icon: TriangleAlert, to: "/sos", color: "text-status-danger" },
  ];

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-text-secondary text-xs">Good {timeOfDay.toLowerCase()},</p>
          <h1 className="font-display text-xl font-bold flex items-center gap-1">
            Priya <span className="text-accent-cyan">✦</span>
          </h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-bg-card flex items-center justify-center relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-status-danger" />
        </button>
      </div>

      {/* Current area score card */}
      <div className="bg-bg-card rounded-2xl p-4 flex items-center gap-4 mb-6 border border-white/5">
        {loading ? (
          <div className="w-16 h-16 rounded-full bg-white/5 animate-pulse" />
        ) : (
          <div className="relative">
            <ScoreRing score={currentScore} size={64} label={null} />
          </div>
        )}
        <div className="flex-1">
          <p className="text-xs text-text-muted mb-0.5">CURRENT AREA</p>
          <p className="font-semibold text-sm">{currentArea?.location_name || "Locating…"}</p>
          <p className="text-xs text-text-secondary mt-0.5">
            Ghaziabad · {timeOfDay} score
          </p>
        </div>
      </div>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">QUICK ACTIONS</p>
      <div className="grid grid-cols-4 gap-3 mb-6">
        {quickActions.map(({ label, icon: Icon, to, color }) => (
          <button
            key={label}
            onClick={() => navigate(to)}
            className="bg-bg-card rounded-xl py-4 flex flex-col items-center gap-2 active:scale-95 transition-transform"
          >
            <Icon size={20} className={color} />
            <span className="text-[11px] text-text-secondary">{label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-bg-card rounded-xl p-3 text-center">
          <p className="font-display text-lg font-bold text-accent-cyan">{currentScore.toFixed ? Math.round(currentScore) : currentScore}/100</p>
          <p className="text-[11px] text-text-muted mt-1">Area Score</p>
        </div>
        <div className="bg-bg-card rounded-xl p-3 text-center">
          <p className="font-display text-lg font-bold text-status-warning">{reportsToday}</p>
          <p className="text-[11px] text-text-muted mt-1">Reports Today</p>
        </div>
        <div className="bg-bg-card rounded-xl p-3 text-center">
          <p className="font-display text-lg font-bold text-accent-purple">{activeUsers}</p>
          <p className="text-[11px] text-text-muted mt-1">Active Users</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold text-text-secondary tracking-wide">NEARBY ALERTS</p>
        <button onClick={() => navigate("/community")} className="text-accent-cyan text-xs flex items-center">
          View all <ChevronRight size={14} />
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {reports.map((r) => (
          <div
            key={r.id}
            className={`bg-bg-card rounded-xl p-3 border-l-2 ${
              r.severity === "high" ? "border-status-danger" : "border-status-warning"
            }`}
          >
            <p className="text-sm font-medium">{r.issue_type} near {r.location_name}</p>
            <p className="text-xs text-text-muted mt-0.5">
              {Math.round((Date.now() - new Date(r.reported_at)) / 60000)}m ago
            </p>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
