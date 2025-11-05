import { useState } from "react";
import { api } from "../api";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const convert = async () => {
    if (!amount || amount <= 0) {
      setError("Enter a valid positive amount.");
      return;
    }

    setIsLoading(true);
    setError("");
    setData(null);

    try {
      const res = await api.get("/api/currency", { params: { amount } });
      setData(res.data);
    } catch {
      setError("❌ Could not convert currency.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen animate-fadeZoomIn">

      <div
        className="relative rounded-3xl overflow-hidden shadow-2xl w-[700px] h-[400px] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Slight transparent dark overlay for readability */}
        <div className="absolute inset-0 bg-black/25"></div>

        <div className="relative z-10 text-center p-6 w-full max-w-md text-white">
          <h2 className="text-2xl font-bold mb-4 flex justify-center items-center gap-2 text-green-300">
            💱 Currency Converter
          </h2>

          <div className="flex gap-2 mb-4 justify-center">
            <input
              type="number"
              className="border rounded-lg px-3 py-2 w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount in INR"
            />
            <button
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              onClick={convert}
            >
              Convert
            </button>
          </div>

          {isLoading && <p>Converting...</p>}
          {error && <p className="text-red-300 font-medium">{error}</p>}

          {data && (
            <div className="space-y-2">
              <p className="text-lg">
                💰 Base: <b>INR</b> — Amount: <b>{data.amount}</b>
              </p>
              <p>
                🇺🇸 USD: <span className="font-semibold">${data.usd}</span>
              </p>
              <p>
                🇪🇺 EUR: <span className="font-semibold">€{data.eur}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



