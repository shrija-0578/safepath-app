import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Phone, Lock, ArrowRight } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [phone, setPhone] = useState("");

  function handleContinue(e) {
    e.preventDefault();
    // Hackathon demo: skip real OTP/auth flow, go straight in.
    navigate("/home");
  }

  return (
    <div className="min-h-screen bg-bg px-6 pt-16 pb-10 flex flex-col">
      <div className="w-14 h-14 rounded-2xl bg-brand-gradient flex items-center justify-center mb-6">
        <ShieldCheck size={26} className="text-white" />
      </div>

      <h1 className="font-display text-2xl font-bold mb-1">
        {mode === "login" ? "Welcome back" : "Create your account"}
      </h1>
      <p className="text-text-secondary text-sm mb-8">
        {mode === "login"
          ? "Sign in to continue to your safe routes."
          : "Join NaviSafe to start navigating safer."}
      </p>

      <form onSubmit={handleContinue} className="flex flex-col gap-4">
        {mode === "signup" && (
          <div className="bg-bg-card rounded-xl px-4 py-3 flex items-center gap-3">
            <input
              type="text"
              placeholder="Full name"
              className="bg-transparent outline-none w-full text-sm placeholder:text-text-muted"
            />
          </div>
        )}

        <div className="bg-bg-card rounded-xl px-4 py-3 flex items-center gap-3">
          <Phone size={18} className="text-text-muted" />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
            className="bg-transparent outline-none w-full text-sm placeholder:text-text-muted"
          />
        </div>

        <div className="bg-bg-card rounded-xl px-4 py-3 flex items-center gap-3">
          <Lock size={18} className="text-text-muted" />
          <input
            type="password"
            placeholder={mode === "login" ? "Password" : "Create password"}
            className="bg-transparent outline-none w-full text-sm placeholder:text-text-muted"
          />
        </div>

        <button
          type="submit"
          className="mt-2 bg-brand-gradient text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 shadow-glow active:scale-[0.98] transition-transform"
        >
          {mode === "login" ? "Sign In" : "Create Account"}
          <ArrowRight size={18} />
        </button>
      </form>

      <button
        onClick={() => navigate("/home")}
        className="text-text-muted text-xs mt-4 underline self-center"
      >
        Skip for now (demo mode)
      </button>

      <p className="text-center text-sm text-text-secondary mt-auto pt-8">
        {mode === "login" ? "New to NaviSafe?" : "Already have an account?"}{" "}
        <button
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
          className="text-accent-cyan font-medium"
        >
          {mode === "login" ? "Sign up" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
