function WeatherCard({ weather }) {
    return (
        <div className="weather-card">
            <h2>{weather.name}</h2>

            <h1>
                {Math.round(
                    weather.main.temp
                )}
                 °C
            </h1>

            <p>
                {
                    weather.weather[0].description
                }
            </p>
        </div>
    );
}

export default WeatherCard;