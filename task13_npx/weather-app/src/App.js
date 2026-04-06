import { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";

const API_KEY = "5e6dd2df84e06a2891185e3f7d9fd8ad";

function App() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (cityName) => {
    try {
      setError("");

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`,
      );

      if (!weatherRes.ok) throw new Error("City not found");

      const weatherData = await weatherRes.json();
      setWeather(weatherData);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`,
      );

      const forecastData = await forecastRes.json();

      const daily = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00"),
      );

      setForecast(daily);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Weather App</h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter city"
          className="p-2 border rounded"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {weather && <WeatherCard weather={weather} />}

      {forecast.length > 0 && <Forecast forecast={forecast} />}
    </div>
  );
}

export default App;
