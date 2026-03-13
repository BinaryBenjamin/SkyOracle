function PercipitationCard({ weatherData }) {
  // Calculate total percipitation for next 24 hrs:
  function calculate24HrsPercip(dataList, type) {
    const next24Hrs = dataList.slice(0, 8);

    const totalPercip = next24Hrs.reduce((acc, item) => {
      const percipAmount = item[type]?.["3h"] || 0;
      return acc + percipAmount;
    }, 0);

    return (totalPercip / 25.4).toFixed(2);
  }

  return (
    <div className="weather-card percipitation-card">
      <h2 className="card-heading">Percipitation:</h2>
      <p>
        <span className="lesser-text">Rain:</span>{" "}
        {calculate24HrsPercip(weatherData.list, "rain")}"
      </p>
      <p>
        <span className="lesser-text">Snow:</span>{" "}
        {calculate24HrsPercip(weatherData.list, "snow")}"
      </p>
      <p
        className="lesser-text"
        style={{ fontSize: "15px", marginTop: "-15px" }}
      >
        * next 24 hours
      </p>
    </div>
  );
}

export default PercipitationCard;
