import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config(); // ✅ Loads .env file

const app = express();
app.use(cors());
app.use(express.json());



// =============== WEATHER API ====================
app.get("/api/weather", async (req, res) => {
  const city = req.query.city || "Chennai";

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
    const response = await axios.get(url);

    const weather = response.data;
    res.json({
      city: weather.name,
      tempC: weather.main.temp,
      condition: weather.weather[0].description,
    });
  } catch (error) {
    console.error("Weather API Error:", error.message);
    res.status(500).json({ error: "Could not fetch weather data." });
  }
});

// =============== CURRENCY API ====================
app.get("/api/currency", async (req, res) => {
  const amount = Number(req.query.amount) || 1;

  try {
    const response = await axios.get(
      `${process.env.CURRENCY_API_BASE}?from=INR&to=USD,EUR`
    );
    const rates = response.data.rates;

    if (!rates) throw new Error("Invalid API response");

    res.json({
      amount,
      usd: (amount * rates.USD).toFixed(2),
      eur: (amount * rates.EUR).toFixed(2),
    });
  } catch (error) {
    console.error("Currency API Error:", error.message);
    res.status(500).json({ error: "Could not convert currency." });
  }
});


// =============== QUOTE API ====================
app.get("/api/quote", async (req, res) => {
  try {
    // Try live API first
    const response = await axios.get("https://api.quotable.io/random", {
      timeout: 5000, // wait max 5 sec
    });

    // If API works, return its result
    if (response.data && response.data.content) {
      return res.json({
        text: response.data.content,
        author: response.data.author || "Unknown",
      });
    }

    throw new Error("Invalid quote response");
  } catch (error) {
    console.log("⚠️ Quote API failed:", error.message);

    // Automatically generate a random local quote
    const quotes = [
      { text: "Dream big. Start small. Act now.", author: "Simon Sinek" },
      { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
      { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
      { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
      { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
      { text: "Push yourself, because no one else will do it for you.", author: "Unknown" },
      { text: "Your limitation—it's only your imagination.", author: "Unknown" },
      { text: "Success doesn’t just find you; you have to go out and get it.", author: "Unknown" }
    ];

    const random = quotes[Math.floor(Math.random() * quotes.length)];
    res.json(random);
  }
});
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("========================================");
  console.log(`🚀 InfoHub Backend is live!`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log("========================================");
});

