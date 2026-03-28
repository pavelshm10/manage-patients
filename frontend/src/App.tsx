import { useState } from "react";
import HighHeartRateEvents from "./components/HighHeartRateEvents/HighHeartRateEvents";
import HeartRateAnalytics from "./components/HeartRateAnalytics/HeartRateAnalytics";
import RequestTracking from "./components/RequestTracking/RequestTracking";
import "./App.css";

type Tab = "high-hr" | "analytics" | "tracking";

const TABS: { id: Tab; label: string }[] = [
  { id: "high-hr", label: "High Heart Rate Events" },
  { id: "analytics", label: "Heart Rate Analytics" },
  { id: "tracking", label: "Request Tracking" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("high-hr");

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div>
              <h1 className="brand-title">Patient Heart Rate Manager</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <nav className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? "tab-btn--active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="card">
          {activeTab === "high-hr" && <HighHeartRateEvents />}
          {activeTab === "analytics" && <HeartRateAnalytics />}
          {activeTab === "tracking" && <RequestTracking />}
        </div>
      </main>
    </div>
  );
}
