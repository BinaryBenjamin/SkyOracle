function VisibilityCard({ weatherData }) {
  // Calculate visibility in miles based off measurement in meters.
  // function exists for a possible future addition of units option
  function convertVisibility() {
    return Math.floor(weatherData.list[0].visibility * 0.000621371);
  }

  // Determines visibility message based on current visibility.
  function determineMessage() {
    const visibility = convertVisibility();

    if (visibility >= 6) return "Perfectly clear view";
    else if (visibility >= 3) return "Fair visibility";
    else if (visibility >= 1) return "Hazy conditions";
    else if (visibility >= 0.5) return "Foggy / Low visibility";
    else return "Extreme low visibility!";
  }

  return (
    <div className="weather-card visibility-card">
      <h2 className="card-heading">Visibility:</h2>
      <p className="big-number">{convertVisibility()} mi</p>
      <p className="lesser-text">{determineMessage()}</p>
    </div>
  );
}

export default VisibilityCard;
