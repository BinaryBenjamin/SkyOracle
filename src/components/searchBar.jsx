import React, { useRef, useState } from "react";

function SearchBar({ onSearch, error }) {
  const [cityName, setCityName] = useState("");
  const inputForRef = useRef(null);

  function handleCityNameChange(event) {
    setCityName(event.target.value);
  }

  // Handle search when the user presses the Enter key.
  function handleSearchEnter(event) {
    if (event.key === "Enter") {
      onSearch(cityName);
      setCityName("");
    }
  }

  // Handle search when the user clicks the Search button.
  function handleSearchBtnClick() {
    onSearch(cityName);
    setCityName("");
    inputForRef.current.focus();
  }

  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          value={cityName}
          ref={inputForRef}
          className="search-input"
          onChange={handleCityNameChange}
          onKeyDown={handleSearchEnter}
          placeholder="Search for a city..."
        />
        <button className="search-btn" onClick={handleSearchBtnClick}>
          &#x26B2;
        </button>
      </div>
      {/* Conditionally show error message if there is an error: */}
      {error[0] && <p>{error[1]}</p>}
    </>
  );
}

export default SearchBar;
