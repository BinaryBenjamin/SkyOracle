import { useState } from "react";
import SearchBar from "./components/searchBar";
import DropdownMenu from "./components/dropdownMenu";
import MainWeatherCard from "./components/weather-info-cards/mainWeatherCard";
import PercipitationCard from "./components/weather-info-cards/percipitationCard";
import HumidityCard from "./components/weather-info-cards/humidityCard";
import WindCard from "./components/weather-info-cards/windCard";
import VisibilityCard from "./components/weather-info-cards/visibilityCard";
import PressureCard from "./components/weather-info-cards/pressureCard";
import Footer from "./components/weather-info-cards/footer";

function App() {
  const [cityName, setCityName] = useState("Charlotte");
  const [topCitiesData, setTopCitiesData] = useState({});
  const [weatherData, setWeatherData] = useState({});
  const [showWeatherInfo, setShowWeatherInfo] = useState(false);
  const [errorMessage, setErrorMessage] = useState([false, ""]);
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  // function/handler to grab possible cities from the API that match user's input.
  async function handleGetPossibleCities(cityName) {
    try {
      setCityName(cityName);
      // Geocoder API to get top 5 city matches for the search query, these are displayed to the user.
      const apiUrL = `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=5&appid=${apiKey}`;
      const response = await fetch(apiUrL);
      if (!response.ok) {
        throw new Error("Failed to fetch cities!");
      }

      // Store response of top cities that match user inquiry
      const possibleCities = await response.json();

      // Check for empty return due to invalid city name
      if (possibleCities.length === 0) {
        throw new Error("City not found/Invalid city name!");
      }

      setTopCitiesData(possibleCities);
      // Remove any error message from previous attempt.
      setErrorMessage([false, ""]);
    } catch (error) {
      // Hide weather info components if there's an error fetching cities.
      setShowWeatherInfo(false);
      // Show error notification with appropriate message
      setErrorMessage([true, `❌ Error: ${error.message} Please try again!`]);
    }
  }

  // function/handler to grab weather data for the selected city from the API.
  async function handleGetCityWeather(city) {
    try {
      // Hide weather info components while fetching new data.
      setShowWeatherInfo(false);

      const apiUrL = `https://api.openweathermap.org/data/2.5/forecast?lat=${city.lat}&lon=${city.lon}&appid=${apiKey}&units=imperial`;
      const response = await fetch(apiUrL);

      if (!response.ok) {
        throw new Error("Failed to fetch weather data!");
      }

      // Remove any error message from previous attempt.
      setErrorMessage([false, ""]);
      // Convert response to json and store.
      const weatherData = await response.json();
      // Stores weather data for the selected city, used in weather info components.
      setWeatherData(weatherData);
      // Show weather info components after fetching data.
      setShowWeatherInfo(true);
    } catch (error) {
      // Show error notification with appropriate message.
      setErrorMessage([true, `❌ Error: ${error.message}`]);
    }
  }

  return (
    <div className="weather-app-layout">
      {/* Div below contains title and search bar & dropdown. */}
      <div className="title-search">
        <header className="the-header">
          <h1>SkyOracle</h1>
        </header>
        <SearchBar onSearch={handleGetPossibleCities} error={errorMessage} />
        {Object.keys(topCitiesData).length > 0 ? (
          <DropdownMenu
            cities={topCitiesData}
            onSelectCity={handleGetCityWeather}
          />
        ) : null}
      </div>

      {/* Conditionally render weather info components only when showWeatherInfo is true. */}
      {showWeatherInfo && (
        <div className="weather-info-section">
          {/* Weather info components use the weatherData state to display info. */}
          <MainWeatherCard weatherData={weatherData} />
          <PercipitationCard weatherData={weatherData} />
          <HumidityCard weatherData={weatherData} />
          <WindCard weatherData={weatherData} />
          <VisibilityCard weatherData={weatherData} />
          <PressureCard weatherData={weatherData} />
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
