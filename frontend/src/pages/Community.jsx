import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, BadgeCheck } from "lucide-react";
import { api } from "../api";
import BottomNav from "../components/BottomNav.jsx";

const FILTERS = ["All", "Lighting", "Harassment", "Safety", "Infrastructure"];

export default function Community() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    api.getReports().then((d) => setReports(d.reports)).catch(() => {});
  }, []);

  const severityColor = {
    high: "border-status-danger text-status-danger",
    moderate: "border-status-warning text-status-warning",
    low: "border-status-safe text-status-safe",
  };

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/home")} className="w-9 h-9 rounded-full bg-bg-card flex items-center justify-center">
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-display text-lg font-bold">Community</h1>
        </div>
        <button
          onClick={() => navigate("/report")}
          className="bg-brand-gradient text-xs font-semibold px-3 py-2 rounded-full flex items-center gap-1"
        >
          <Plus size={14} /> Report
        </button>
      </div>
      <p className="text-xs text-text-muted mb-4 ml-12">{reports.length} reports in your area</p>

      <div className="flex gap-2 overflow-x-auto mb-5 -mx-5 px-5 no-scrollbar">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full ${
              filter === f ? "bg-accent-cyan text-bg font-semibold" : "bg-bg-card text-text-secondary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {reports.map((r) => (
          <div
            key={r.id}
            className={`bg-bg-card rounded-xl p-4 border-l-2 ${severityColor[r.severity] || severityColor.moderate}`}
          >
            <div className="flex items-start justify-between mb-1">
              <span className="text-xs font-semibold uppercase tracking-wide">{r.issue_type}</span>
              {r.verified && (
                <span className="flex items-center gap-1 text-[10px] text-status-safe">
                  <BadgeCheck size={12} /> Verified
                </span>
              )}
            </div>
            <p className="text-sm text-text-primary mb-2">{r.description}</p>
            <p className="text-xs text-text-muted">
              {r.location_name} · {Math.round((Date.now() - new Date(r.reported_at)) / 60000)}m ago
            </p>
          </div>
        ))}
        {reports.length === 0 && (
          <p className="text-center text-text-muted text-sm py-10">No reports yet in this area.</p>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
