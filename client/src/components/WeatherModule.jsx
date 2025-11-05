import { useState, useEffect } from "react";
import { api } from "../api";

export default function WeatherModule() {
  const [city, setCity] = useState("Chennai");
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (c = city) => {
    setIsLoading(true);
    setError("");
    setData(null);

    try {
      const res = await api.get("/api/weather", { params: { city: c } });
      setData(res.data);
    } catch {
      setError("❌ Could not fetch weather data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen animate-fadeZoomIn">

      <div
        className="relative rounded-3xl overflow-hidden shadow-2xl w-[700px] h-[400px] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Transparent overlay (no blur) */}
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 text-center p-6 w-full max-w-md text-white">
          <h2 className="text-2xl font-bold mb-4 flex justify-center items-center gap-2">
            🌤️ Weather Info
          </h2>

          <div className="flex gap-2 mb-4 justify-center">
            <input
              className="border rounded-lg px-3 py-2 w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
            />
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              onClick={() => fetchWeather()}
            >
              Get
            </button>
          </div>

          {isLoading && <p>Loading weather data...</p>}
          {error && <p className="text-red-300 font-medium">{error}</p>}

          {data && (
            <div className="space-y-1">
              <p className="text-lg font-semibold">{data.city}</p>
              <p className="text-4xl font-bold">{Math.round(data.tempC)}°C</p>
              <p className="capitalize">{data.condition}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

