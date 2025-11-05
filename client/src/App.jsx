import { useState } from "react";
import WeatherModule from "./components/WeatherModule.jsx";
import CurrencyConverter from "./components/CurrencyConverter.jsx";
import QuoteGenerator from "./components/QuoteGenerator.jsx";

export default function App() {
  const [tab, setTab] = useState("Weather");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="p-4 shadow bg-white">
        <h1 className="text-2xl font-bold">InfoHub</h1>
      </header>

      <nav className="p-4 flex gap-2">
        {["Weather", "Currency", "Quote"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded border ${
              tab === t ? "bg-black text-white" : "bg-white"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <main className="max-w-xl mx-auto">
        {tab === "Weather" && <WeatherModule />}
        {tab === "Currency" && <CurrencyConverter />}
        {tab === "Quote" && <QuoteGenerator />}
      </main>
    </div>
  );
}
