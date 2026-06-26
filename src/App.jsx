import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("London");

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] =useState(false);

  const [error, setError] = useState("");

  const API_KEY = "31f28f025f8330aab675fbce91677fb9";

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
          await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
          );


        if (!response.ok) {
          throw new Error("City not found");
        }
        const data = await response.json();

        setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="container">
      <h1>Weather App</h1>

      <SearchBar city={city}
                setCity={setCity}
                fetchWeather={fetchWeather}
      />

      {loading && (
        <h2>Loading...</h2>
      )}

      {error && (
        <h2>{error}</h2>
      )}

      {weather && !loading && (
        <WeatherCard weather={weather}
        />
      )}
    </div>
  );
}

export default App;