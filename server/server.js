import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Mock quotes
const QUOTES = [
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
];

// Quote API
app.get("/api/quote", async (_req, res) => {
  try {
    const random = Math.floor(Math.random() * QUOTES.length);
    res.json(QUOTES[random]);
  } catch {
    res.status(500).json({ error: "Could not fetch quote." });
  }
});

// Weather API
app.get("/api/weather", async (req, res) => {
  const city = req.query.city || process.env.DEFAULT_CITY || "Chennai";
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
;
    const { data } = await axios.get(url);
    res.json({
      city: data.name,
      tempC: data.main?.temp,
      condition: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
    });
  } catch {
    res.status(500).json({ error: "Could not fetch weather data." });
  }
});

// Currency API

// Currency API (Frankfurter backup)
app.get("/api/currency", async (req, res) => {
  const amount = parseFloat(req.query.amount) || 100;
  if (amount < 0) return res.status(400).json({ error: "Invalid amount" });

  try {
    const apiUrl = `${process.env.CURRENCY_API_BASE}?from=INR&to=USD,EUR`;
    console.log("🌐 Fetching from:", apiUrl);

    const { data } = await axios.get(apiUrl);
    console.log("✅ API Response Data:", data);

    if (!data || !data.rates) {
      throw new Error("Invalid API response");
    }

    const usd = (amount * data.rates.USD).toFixed(2);
    const eur = (amount * data.rates.EUR).toFixed(2);

    res.json({
      base: data.base,
      amount,
      usd,
      eur,
      rates: data.rates,
    });
  } catch (error) {
    console.error("❌ Currency fetch failed:", error.message);
    res.status(500).json({ error: "Could not convert currency." });
  }
});







app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
