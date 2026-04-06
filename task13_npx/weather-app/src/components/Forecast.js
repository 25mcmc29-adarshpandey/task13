function Forecast({ forecast }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {forecast.map((day, index) => (
        <div key={index} className="bg-white p-4 rounded shadow text-center">
          <p className="font-semibold">{new Date(day.dt_txt).toDateString()}</p>

          <p className="text-xl">{day.main.temp}°C</p>

          <p className="capitalize text-sm">{day.weather[0].description}</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;
