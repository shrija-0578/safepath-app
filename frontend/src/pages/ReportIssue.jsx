import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lightbulb, Camera, Eye, Wrench, Construction, CircleAlert } from "lucide-react";
import { api } from "../api";
import BottomNav from "../components/BottomNav.jsx";

const ISSUE_TYPES = [
  { label: "Poor Lighting", icon: Lightbulb },
  { label: "Broken CCTV", icon: Camera },
  { label: "Suspicious", icon: Eye },
  { label: "Road Block", icon: Wrench },
  { label: "Unsafe Area", icon: CircleAlert },
  { label: "Construction", icon: Construction },
];

export default function ReportIssue() {
  const navigate = useNavigate();
  const [issueType, setIssueType] = useState("Poor Lighting");
  const [location, setLocation] = useState("Koramangala, 5th Block");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("moderate");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setSubmitting(true);
    try {
      await api.addReport({ location_name: location, issue_type: issueType, description, severity });
    } catch (e) {
      // proceed anyway for demo continuity
    } finally {
      setSubmitting(false);
      navigate("/community");
    }
  }

  return (
    <div className="min-h-screen bg-bg pb-24 px-5 pt-6">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-bg-card flex items-center justify-center">
          <ArrowLeft size={18} />
        </button>
        <h1 className="font-display text-lg font-bold">Report an Issue</h1>
      </div>
      <p className="text-xs text-text-muted mb-5">Help improve safety in your community</p>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">ISSUE TYPE</p>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {ISSUE_TYPES.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setIssueType(label)}
            className={`rounded-xl py-4 flex flex-col items-center gap-2 border ${
              issueType === label ? "bg-accent-purple/15 border-accent-purple" : "bg-bg-card border-transparent"
            }`}
          >
            <Icon size={18} className={issueType === label ? "text-accent-purple" : "text-text-secondary"} />
            <span className="text-[11px] text-text-secondary text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">LOCATION</p>
      <div className="bg-bg-card rounded-xl p-3 flex items-center justify-between mb-6">
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="bg-transparent outline-none text-sm w-full"
        />
        <button className="text-accent-cyan text-xs font-medium shrink-0 ml-2">Update</button>
      </div>

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">DESCRIPTION</p>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Describe the issue in detail..."
        rows={4}
        className="bg-bg-card rounded-xl p-3 text-sm w-full outline-none mb-6 placeholder:text-text-muted"
      />

      <p className="text-xs font-semibold text-text-secondary mb-3 tracking-wide">SEVERITY</p>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {["low", "moderate", "high"].map((s) => (
          <button
            key={s}
            onClick={() => setSeverity(s)}
            className={`rounded-xl py-2.5 text-sm capitalize ${
              severity === s
                ? s === "high"
                  ? "bg-status-danger text-white"
                  : s === "moderate"
                  ? "bg-status-warning text-bg"
                  : "bg-status-safe text-bg"
                : "bg-bg-card text-text-secondary"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <button className="w-full bg-bg-card text-text-secondary text-sm py-3.5 rounded-xl mb-3">
        Add Photo (Optional)
      </button>
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full bg-brand-gradient text-white font-semibold py-4 rounded-xl shadow-glow disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit Report"}
      </button>

      <BottomNav />
    </div>
  );
}
