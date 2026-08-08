import { useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Bell, EyeOff, MapPin, Lock, ChevronRight, PersonStanding } from "lucide-react";
import BottomNav from "../components/BottomNav.jsx";
import ScoreRing from "../components/ScoreRing.jsx";

const settings = [
  { icon: Bell, label: "Notifications", sub: "All alerts on" },
  { icon: EyeOff, label: "Privacy Mode", sub: "Profile hidden" },
  { icon: MapPin, label: "Location Sharing", sub: "Contacts only" },
  { icon: Lock, label: "App Lock", sub: "Biometric" },
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/home")} className="w-9 h-9 rounded-full bg-bg-card flex items-center justify-center">
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-display text-lg font-bold">Profile</h1>
        </div>
        <button className="bg-bg-card text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
          <Pencil size={12} /> Edit
        </button>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-brand-gradient flex items-center justify-center font-display font-bold text-xl">
          PS
        </div>
        <div>
          <p className="font-semibold">Priya Sharma</p>
          <p className="text-xs text-text-muted">+91 98765 78234</p>
          <span className="text-[11px] text-status-safe flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-status-safe" /> Verified Member · 1 year
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-bg-card rounded-xl p-3 text-center">
          <p className="font-display text-lg font-bold">142</p>
          <p className="text-[11px] text-text-muted mt-1">Routes</p>
        </div>
        <div className="bg-bg-card rounded-xl p-3 text-center">
          <p className="font-display text-lg font-bold">28</p>
          <p className="text-[11px] text-text-muted mt-1">Reports</p>
        </div>
        <div className="bg-bg-card rounded-xl p-3 text-center">
          <p className="font-display text-lg font-bold">365</p>
          <p className="text-[11px] text-text-muted mt-1">Days Active</p>
        </div>
      </div>

      <div className="bg-bg-card rounded-2xl p-4 flex items-center gap-4 mb-6">
        <ScoreRing score={91} size={56} strokeWidth={5} />
        <div>
          <p className="text-sm font-semibold">Your Safety Score</p>
          <p className="text-xs text-text-muted">Excellent contributor · Top 8% in your city</p>
        </div>
      </div>

      <button
        onClick={() => navigate("/walk-with-me")}
        className="w-full bg-accent-purple/10 border border-accent-purple/25 rounded-xl p-4 flex items-center gap-3 mb-6"
      >
        <PersonStanding size={18} className="text-accent-purple" />
        <div className="text-left flex-1">
          <p className="text-sm font-medium">Safety Companion Mode</p>
          <p className="text-xs text-text-muted">Set up "Walk with Me"</p>
        </div>
        <ChevronRight size={16} className="text-text-muted" />
      </button>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">SETTINGS</p>
      <div className="flex flex-col gap-2">
        {settings.map(({ icon: Icon, label, sub }) => (
          <button key={label} className="bg-bg-card rounded-xl p-3.5 flex items-center gap-3">
            <Icon size={17} className="text-text-secondary" />
            <div className="text-left flex-1">
              <p className="text-sm">{label}</p>
              <p className="text-[11px] text-text-muted">{sub}</p>
            </div>
            <ChevronRight size={15} className="text-text-muted" />
          </button>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
