function WindCard({ weatherData }) {
  const windData = weatherData.list[0].wind;

  return (
    <div className="weather-card wind-card">
      <h2 className="card-heading">Wind:</h2>
      <p>
        <span className="lesser-text">Speed: </span>
        {Math.floor(windData.speed)} mph
      </p>
      <p>
        <span className="lesser-text">Gusts: </span>
        {Math.floor(windData.gust)} mph
      </p>

      {/* Animated Compass */}
      <div className="compass-container">
        <img
          className="compass-image"
          src="./src/assets/compassimage.png"
          alt="compass"
        ></img>
        <img
          className="compass-needle"
          src="./src/assets/compassneedle.png"
          alt="compass-needle"
          style={{ "--compass-deg": `${windData.deg}deg` }}
        ></img>
      </div>
    </div>
  );
}

export default WindCard;
