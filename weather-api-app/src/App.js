import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "89afbd5e41c9ef6f8594577df97ce273"; // from .env.local
  const iconFor = (main) => {
    // Minimal icon map — feel free to expand
    const m = main?.toLowerCase() || "";
    if (m.includes("cloud")) return "☁️";
    if (m.includes("rain")) return "🌧️";
    if (m.includes("drizzle")) return "🌦️";
    if (m.includes("snow")) return "❄️";
    if (m.includes("clear")) return "☀️";
    if (m.includes("thunder")) return "⛈️";
    return "🌤️";
  };

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }
    if (!apiKey) {
      setError("API key missing. Add REACT_APP_WEATHER_API_KEY to .env.local");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${apiKey}&units=metric`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok && data.cod === 200) {
        setWeather(data);
      } else {
        // data.message usually contains human readable error
        setError(data.message || "City not found. Try again.");
      }
    } catch (err) {
      setError("Network error — failed to fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") getWeather();
  };

  return (
    <div className="app">
      <h1>🌦️ React Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={getWeather} disabled={loading}>
          {loading ? "Loading..." : "Get Weather"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys?.country}
          </h2>
          <p className="big">
            {iconFor(weather.weather?.[0]?.main)}{" "}
            {Math.round(weather.main.temp)}°C
          </p>
          <p className="muted">
            {weather.weather?.[0]?.description} — Feels like{" "}
            {Math.round(weather.main.feels_like)}°C
          </p>
          <div className="details">
            <div>Humidity: {weather.main.humidity}%</div>
            <div>Wind: {weather.wind.speed} m/s</div>
            <div>Pressure: {weather.main.pressure} hPa</div>
          </div>
        </div>
      )}

      <footer className="note">
        Try cities: Manila, Cebu, Taguig, Pateros
      </footer>
    </div>
  );
}

export default App;
