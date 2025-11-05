import { useEffect, useState } from "react";
import { api } from "../api";

export default function QuoteGenerator() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchQuote = async () => {
    setIsLoading(true);
    setError("");
    setData(null);

    try {
      const res = await api.get("/api/quote");
      setData(res.data);
    } catch {
      setError("❌ Could not load quote.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen animate-fadeZoomIn">

      <div
        className="relative rounded-3xl overflow-hidden shadow-2xl w-[700px] h-[400px] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Gentle transparent overlay for readability */}
        <div className="absolute inset-0 bg-black/15"></div>

        <div className="relative z-10 text-center p-6 w-full max-w-md text-white">
          <h2 className="text-2xl font-bold mb-4 flex justify-center items-center gap-2 text-purple-300">
            💬 Motivational Quote
          </h2>

          {isLoading && <p>Loading quote...</p>}
          {error && <p className="text-red-300 font-medium">{error}</p>}

          {data && (
            <blockquote className="italic space-y-4">
              <p className="text-lg leading-relaxed">“{data.text}”</p>
              <footer className="text-sm opacity-80">— {data.author}</footer>
            </blockquote>
          )}

          <button
            className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            onClick={fetchQuote}
          >
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

