import React from "react";
import "./Weather.css";
import type { CityWeather } from "../App";

type WeatherProps = {
  cityInput: string;
  setCityInput: (value: string) => void;
  cityData: (cityName: string) => void;
  selectedCity: CityWeather | null;
  savedCities: CityWeather[];
  loading: boolean;
};

const Weather: React.FC<WeatherProps> = ({
  cityInput,
  setCityInput,
  cityData,
  selectedCity,
  savedCities,
  loading,
}) => {
  const showFirstCityPrompt = !selectedCity && savedCities.length === 0;
  return (
    <div className="weather">
      {loading ? (
        <div className="loading-spinner" style={{ margin: "auto" }}></div>
      ) : selectedCity ? (
        <div className="weather-details-container">
          <h2>{selectedCity.name}</h2>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <div className="weather-card">
              <h4>Temperature</h4>
              <p>{selectedCity.temperature}°C</p>
            </div>
            <div className="weather-card">
              <h4>Description</h4>
              <p>{selectedCity.description}</p>
            </div>
            <div className="weather-card">
              <h4>Feels Like</h4>
              <p>{selectedCity.feelslike}°C</p>
            </div>
            <div className="weather-card">
              <h4>Precipitation</h4>
              <p>{selectedCity.precipitation}mm</p>
            </div>
            <div className="weather-card">
              <h4>UV Index</h4>
              <p>{selectedCity.uvindex}</p>
            </div>
          </div>
          <div className="city-input-bar">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                cityData(cityInput);
              }}
              style={{ display: "flex", gap: "0.5rem", width: "100%" }}
            >
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter city name"
                style={{ flex: 1 }}
              />
              <button type="submit">
                <i className="bi bi-search"></i>
              </button>
            </form>
          </div>
        </div>
      ) : savedCities.length === 0 ? (
        <div className="first-search">
          <h2>Search your first city</h2>
          <div className="city-input-bar">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                cityData(cityInput);
              }}
              style={{ display: "flex", gap: "0.5rem", width: "100%" }}
            >
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter city name"
                style={{ flex: 1 }}
              />
              <button type="submit">
                <i className="bi bi-search"></i>
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="select-weather-details">
          <h2>Select a city to view its weather</h2>
        </div>
      )}
    </div>
  );
};

export default Weather;
