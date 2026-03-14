import React, { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name.');
      setWeatherData(null);
      return;
    }
    if (!API_KEY) {
      setError('API Key is missing. Please set VITE_WEATHER_API_KEY in your .env file.');
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found.');
        } else {
          throw new Error(`Failed to fetch weather data: ${response.statusText}`);
        }
      }
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Simple Weather App</h1>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-grow p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ease-in-out flex-shrink-0"
          disabled={loading}
        >
          {loading ? 'Fetching...' : 'Get Weather'}
        </button>
      </form>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {weatherData && (
        <div className="text-center bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h2 className="text-4xl font-semibold text-gray-900 mb-2">{weatherData.name}, {weatherData.sys.country}</h2>
          <p className="text-6xl font-extrabold text-blue-600 mb-4">{Math.round(weatherData.main.temp)}°C</p>
          <div className="flex items-center justify-center mb-4">
            {weatherData.weather[0].icon && (
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt={weatherData.weather[0].description}
                className="w-20 h-20"
              />
            )}
            <p className="text-2xl capitalize text-gray-700 font-medium ml-2">{weatherData.weather[0].description}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-gray-600">
            <p><strong className="font-medium">Humidity:</strong> {weatherData.main.humidity}%</p>
            <p><strong className="font-medium">Wind Speed:</strong> {weatherData.wind.speed} m/s</p>
            <p><strong className="font-medium">Feels Like:</strong> {Math.round(weatherData.main.feels_like)}°C</p>
            <p><strong className="font-medium">Pressure:</strong> {weatherData.main.pressure} hPa</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
