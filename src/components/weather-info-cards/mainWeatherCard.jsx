function MainWeatherCard({ weatherData }) {
  return (
    <div className="main-weather-card">
      <h2 className="card-heading">{weatherData.city.name}:</h2>
      <p className="temperature">
        {Math.floor(weatherData.list[0].main.temp)}&#176;
      </p>
      <p className="weather-description">
        <span className="lesser-text">Conditions: </span>
        {weatherData.list[0].weather[0].description}
      </p>
      <p>
        <span className="lesser-text">Feels Like: </span>
        {Math.floor(weatherData.list[0].main.feels_like)}&#176;
      </p>
    </div>
  );
}

export default MainWeatherCard;
