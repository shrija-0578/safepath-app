import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Headphones, Footprints, TriangleAlert, Clock, Sparkles } from "lucide-react";
import BottomNav from "../components/BottomNav.jsx";

export default function WalkWithMe() {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);

  const monitors = [
    { icon: Headphones, label: "Headphones disconnected unexpectedly" },
    { icon: Footprints, label: "Running detected or sudden stop" },
    { icon: TriangleAlert, label: "Unusual route deviation" },
    { icon: Clock, label: "No response when the app checks in" },
  ];

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate("/profile")} className="w-9 h-9 rounded-full bg-bg-card flex items-center justify-center">
          <ArrowLeft size={18} />
        </button>
        <h1 className="font-display text-lg font-bold">Walk with Me</h1>
      </div>

      <div className="flex flex-col items-center mb-8">
        <div
          className={`w-32 h-32 rounded-full flex items-center justify-center mb-4 transition-colors ${
            active ? "bg-brand-gradient shadow-glow" : "bg-bg-card border border-white/10"
          }`}
        >
          <Sparkles size={36} className={active ? "text-white" : "text-text-muted"} />
        </div>
        <p className="font-semibold mb-1">{active ? "Companion mode is on" : "Companion mode is off"}</p>
        <p className="text-xs text-text-secondary text-center max-w-[240px]">
          {active
            ? "NaviSafe is quietly watching over your walk. No need to touch your phone."
            : "Turn this on before you start walking, and NaviSafe keeps watch in the background."}
        </p>
      </div>

      <button
        onClick={() => setActive(!active)}
        className={`w-full py-4 rounded-xl font-semibold mb-6 ${
          active ? "bg-status-danger/15 text-status-danger" : "bg-brand-gradient text-white shadow-glow"
        }`}
      >
        {active ? "End Companion Mode" : "Start Walking"}
      </button>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">WHAT WE MONITOR</p>
      <div className="flex flex-col gap-2 mb-6">
        {monitors.map(({ icon: Icon, label }) => (
          <div key={label} className="bg-bg-card rounded-xl p-3.5 flex items-center gap-3">
            <Icon size={16} className="text-accent-cyan" />
            <span className="text-sm text-text-secondary">{label}</span>
          </div>
        ))}
      </div>

      <div className="bg-accent-purple/10 border border-accent-purple/20 rounded-xl p-4">
        <p className="text-xs font-semibold text-accent-purple mb-1">IF SOMETHING SEEMS OFF</p>
        <p className="text-xs text-text-secondary leading-relaxed">
          NaviSafe asks "Are you okay?" If there's no reply within 15 seconds, your trusted
          contacts get your live location, last known route, and battery level automatically.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
