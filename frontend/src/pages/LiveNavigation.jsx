import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPinned, TriangleAlert, ShieldAlert } from "lucide-react";
import { api } from "../api";
import BottomNav from "../components/BottomNav.jsx";

function currentTimeOfDay() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "Morning";
  if (h >= 12 && h < 17) return "Afternoon";
  if (h >= 17 && h < 20) return "Evening";
  return "Night";
}

export default function LiveNavigation() {
  const navigate = useNavigate();
  const [deltaRisk, setDeltaRisk] = useState(null);
  const timeOfDay = currentTimeOfDay();

  useEffect(() => {
    // Demo: monitor loc_08 (a historically riskier segment) for live deviation
    api.getDeltaRisk("loc_08", timeOfDay).then(setDeltaRisk).catch(() => {});
  }, [timeOfDay]);

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/routes")} className="w-9 h-9 rounded-full bg-bg-card flex items-center justify-center">
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-display text-lg font-bold">Live Navigation</h1>
        </div>
        <span className="flex items-center gap-1 text-[11px] text-status-safe bg-status-safe/10 px-2 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-status-safe" /> LIVE
        </span>
      </div>

      {/* map placeholder area matching the mockup's minimal grid map */}
      <div className="relative bg-bg-card rounded-2xl h-72 mb-4 overflow-hidden border border-white/5">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute top-8 left-10 w-3 h-3 rounded-full bg-status-danger shadow-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent-cyan shadow-glow-cyan animate-pulse" />
        <div className="absolute bottom-10 right-12 w-3 h-3 rounded-full bg-accent-purple shadow-glow" />
        <span className="absolute top-6 left-16 text-[10px] text-text-secondary">CCTV Zone</span>
        <span className="absolute bottom-8 right-16 text-[10px] text-text-secondary">Police Post</span>
      </div>

      {deltaRisk?.shouldReroute && (
        <div className="bg-status-danger/10 border border-status-danger/30 rounded-xl p-4 mb-4 flex gap-3">
          <ShieldAlert size={20} className="text-status-danger shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-status-danger mb-1">
              Risk increased {deltaRisk.deltaRiskPercent}% ahead
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              {deltaRisk.location_name} is significantly less safe than usual right now.
              We recommend rerouting.
            </p>
          </div>
        </div>
      )}

      <div className="bg-bg-card rounded-xl p-4 flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-accent-cyan/15 flex items-center justify-center">
          <MapPinned size={18} className="text-accent-cyan" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">Turn right onto Brigade Road</p>
          <p className="text-xs text-text-muted">In 180m · 6 min remaining</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button className="bg-bg-card rounded-xl py-3 text-xs text-text-secondary flex flex-col items-center gap-1">
          <MapPinned size={16} /> Share Location
        </button>
        <button onClick={() => navigate("/report")} className="bg-bg-card rounded-xl py-3 text-xs text-text-secondary flex flex-col items-center gap-1">
          <TriangleAlert size={16} /> Report
        </button>
        <button onClick={() => navigate("/sos")} className="bg-status-danger/10 rounded-xl py-3 text-xs text-status-danger flex flex-col items-center gap-1">
          <ShieldAlert size={16} /> Emergency
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
