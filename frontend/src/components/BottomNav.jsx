import { NavLink } from "react-router-dom";
import { Home, Navigation2, MessageSquareWarning, UserRound } from "lucide-react";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/routes", label: "Routes", icon: Navigation2 },
  { to: "/community", label: "Reports", icon: MessageSquareWarning },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 mx-auto max-w-[430px] bg-bg-card/95 backdrop-blur border-t border-white/5 flex justify-between px-6 py-3 z-40">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-xs transition-colors ${
              isActive ? "text-accent-cyan" : "text-text-muted"
            }`
          }
        >
          <Icon size={20} strokeWidth={2} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
