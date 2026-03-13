function HumidityCard({ weatherData }) {
  // Calculate dew point using Magnus-Tetens Approximation
  function calcDewPoint(tempF, humidity) {
    // Constants for Magnes-Tetens Approximation
    const b = 17.625;
    const c = 243.04;

    // Convert temperature to celsius for more accurate calculation.
    const tempC = (tempF - 32) * (5 / 9);

    const gamma = Math.log(humidity / 100) + (b * tempC) / (c + tempC);
    const dewPointC = (c * gamma) / (b - gamma);
    const dewPointF = dewPointC * (9 / 5) + 32;
    return Math.floor(dewPointF);
  }

  return (
    <div className="weather-card humidity-card">
      <h2 className="card-heading">Humidity:</h2>
      <p className="big-number">{weatherData.list[0].main.humidity}%</p>
      <p className="lesser-text">
        The dew point is{" "}
        {calcDewPoint(
          weatherData.list[0].main.temp,
          weatherData.list[0].main.humidity,
        )}
        &#176; right now
      </p>
    </div>
  );
}

export default HumidityCard;
