import { Routes, Route, Navigate } from "react-router-dom";
import Onboarding from "./pages/Onboarding.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import RouteComparison from "./pages/RouteComparison.jsx";
import LiveNavigation from "./pages/LiveNavigation.jsx";
import Community from "./pages/Community.jsx";
import ReportIssue from "./pages/ReportIssue.jsx";
import EmergencySOS from "./pages/EmergencySOS.jsx";
import Profile from "./pages/Profile.jsx";
import WalkWithMe from "./pages/WalkWithMe.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/routes" element={<RouteComparison />} />
        <Route path="/navigate" element={<LiveNavigation />} />
        <Route path="/community" element={<Community />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/sos" element={<EmergencySOS />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/walk-with-me" element={<WalkWithMe />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
