import React from "react";
import "./Sidebar.css";

type CityWeather = {
  name: string;
  temperature: number;
  description: string;
  uvindex: string;
  precipitation: number;
  feelslike: number;
};

type SidebarProps = {
  savedCities: CityWeather[];
  onSelectCity?: (city: CityWeather) => void;
  onDeleteCity: (name: string) => void;
  selectedCity?: CityWeather | null;
};

const Sidebar: React.FC<SidebarProps> = ({
  savedCities,
  onSelectCity,
  onDeleteCity,
  selectedCity,
}) => {
  return (
    <div className="sidebar">
      <h2
        style={{
          textAlign: "center",
          background: "linear-gradient(135deg, #b39ddb 0%, #9575cd 100%)",
        }}
      >
        Saved Cities
      </h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {savedCities.map((city) => (
          <li
            key={city.name}
            onClick={() => onSelectCity && onSelectCity(city)}
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "2%",
              borderBottom: "1px solid #eee",
              background:
                selectedCity && selectedCity.name === city.name
                  ? "#d7c9ecff"
                  : "transparent",
              borderRadius:
                selectedCity && selectedCity.name === city.name ? "0px" : "0",
              transition: "background 0.2s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <strong style={{ flex: 1 }}>{city.name}</strong>
              <button
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "0.2rem 0.4rem",
                  display: "flex",
                  alignItems: "center",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteCity(city.name);
                }}
                aria-label={`Delete ${city.name}`}
              >
                <i className="bi bi-x-circle" style={{ color: "#f5945c" }}></i>
              </button>
            </div>
            <div style={{ fontWeight: "normal", marginLeft: "0.5rem" }}>
              {city.temperature}°C, {city.description}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
