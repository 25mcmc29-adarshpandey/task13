function WeatherCard({ weather }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 w-80 text-center mb-6">
      <h2 className="text-xl font-semibold">{weather.name}</h2>

      <p className="text-4xl font-bold my-2">{weather.main.temp}°C</p>

      <p className="capitalize">{weather.weather[0].description}</p>

      <div className="mt-4">
        <p>Humidity: {weather.main.humidity}%</p>

        <p>Wind Speed: {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
