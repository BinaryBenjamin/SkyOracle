import { useState } from "react";

function DropdownMenu({ cities, onSelectCity }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Select a city...");

  function handleSelect(city) {
    setSelectedCity(`${city.name}, ${city.state}, ${city.country}`);
    // Pass the selected city back to the parent component (App.jsx) to fetch weather data.
    onSelectCity(city);
    // Close the dropdown after selection.
    setIsOpen(false);
  }

  return (
    <div>
      {/* Custom Dropdown for city selection */}
      <div className="cities-dropdown">
        <div className="dropdown-header" onClick={() => setIsOpen(!isOpen)}>
          {selectedCity}
          <span className={`dropdown-arrow-${isOpen ? "open" : "closed"}`}>
            ▼
          </span>
        </div>

        {isOpen && (
          <ul className="dropdown-list">
            {cities.map((city, index) => (
              <li
                key={index}
                className="dropdown-item"
                onClick={() => handleSelect(city)}
              >
                {city.name}, {city.state}, {city.country}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DropdownMenu;
