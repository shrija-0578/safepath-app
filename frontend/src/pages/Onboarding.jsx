import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 text-center bg-bg relative overflow-hidden">
      {/* ambient glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-accent-purple/20 rounded-full blur-3xl" />

      <div className="relative w-24 h-24 rounded-3xl bg-brand-gradient shadow-glow flex items-center justify-center mb-8">
        <ShieldCheck size={44} className="text-white" strokeWidth={2.2} />
      </div>

      <h1 className="font-display text-4xl font-extrabold tracking-tight mb-2">NaviSafe</h1>
      <p className="text-text-secondary text-sm mb-1">YOUR SAFETY, OUR MISSION</p>
      <p className="text-text-secondary text-sm max-w-xs mb-12">
        Navigate with confidence. Every route, every time.
      </p>

      <button
        onClick={() => navigate("/login")}
        className="w-full max-w-xs bg-brand-gradient text-white font-semibold py-4 rounded-2xl shadow-glow active:scale-[0.98] transition-transform"
      >
        Get Started
      </button>

      <div className="flex gap-2 mt-8">
        <span className="w-6 h-1.5 rounded-full bg-accent-purple" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
      </div>
    </div>
  );
}
