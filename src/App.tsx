import { useState } from "react";
import WeatherView from "./views/WeatherView";
import PlanView from "./views/PlanView";
import FinanceView from "./views/FinanceView";
import HarvestView from "./views/HarvestView";

type Tab = "weather" | "plan" | "finance" | "harvest";

const TABS: { id: Tab; label: string; ico: string }[] = [
  { id: "weather", label: "天気", ico: "🛰️" },
  { id: "plan", label: "営農計画", ico: "🌱" },
  { id: "finance", label: "収支", ico: "💰" },
  { id: "harvest", label: "収穫・献立", ico: "🧺" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("weather");

  return (
    <div className="app">
      <header className="top">
        <h1>🌻 家庭菜園マネージャー</h1>
        <p>天気・営農計画・収支・収穫を、暮らしとつなぐ</p>
      </header>

      <main>
        {tab === "weather" && <WeatherView />}
        {tab === "plan" && <PlanView />}
        {tab === "finance" && <FinanceView />}
        {tab === "harvest" && <HarvestView />}
      </main>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={tab === t.id ? "active" : ""}
            onClick={() => setTab(t.id)}
          >
            <span className="ico">{t.ico}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
