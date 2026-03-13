function PressureCard({ weatherData }) {
  // Convert pressure from hPa to inHg.
  function convertPressure() {
    return (weatherData.list[0].main.pressure * 0.02953).toFixed(2);
  }

  function calcPressurePercent(pressure) {
    const min = 25.69;
    const max = 32.03;
    const clamped = Math.min(Math.max(pressure, min), max);
    return ((clamped - min) / (max - min)) * 100;
  }

  const pressure = convertPressure();

  return (
    <div className="weather-card pressure-card">
      <h2 className="card-heading">Pressure:</h2>
      <p className="big-number">{pressure} inHg</p>

      {/* Animated scale based off pressure */}
      <div
        className="pressure-scale"
        style={{ "--pressure-pos": `${calcPressurePercent(pressure)}%` }}
      ></div>
      {/* <div className="lesser-text scale-numbers">
        <span style={{ position: "absolute", left: "20px", right: "auto" }}>
          Low
        </span>
        <span style={{ position: "absolute", left: "auto", right: "20px" }}>
          High
        </span>
      </div> */}
    </div>
  );
}

export default PressureCard;
