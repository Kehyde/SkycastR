import React, { useState, useEffect } from "react";
import "./App.css";
import Weather from "./components/Weather.tsx";
import Sidebar from "./components/Sidebar.tsx";
import Modal from "./components/Modal.tsx";
import "./components/Modal.css";

//Defining types
export type CityWeather = {
  name: string;
  temperature: number;
  description: string;
  uvindex: string;
  precipitation: number;
  feelslike: number;
};

function App() {
  //Declaring state
  const [savedCities, setSavedCities] = useState<CityWeather[]>(() => {
    const cached = localStorage.getItem("savedCities");
    return cached ? JSON.parse(cached) : [];
  });
  const [cityInput, setCityInput] = useState("");
  const [selectedCity, setSelectedCity] = useState<CityWeather | null>(null);
  const [loading, setLoading] = useState(false);

  //Declaring delete modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [cityToDelete, setCityToDelete] = useState<string | null>(null);

  //Open modal when delete is requested
  const handleDeleteClick = (name: string) => {
    setCityToDelete(name);
    setModalOpen(true);
  };

  //Confirm Delete
  const handleConfirmDelete = () => {
    if (cityToDelete) {
      deleteCity(cityToDelete);
      setCityToDelete(null);
      setModalOpen(false);
    }
  };

  //Cancel modal
  const handleCloseModal = () => {
    setCityToDelete(null);
    setModalOpen(false);
  };

  //Deleting saved cities
  const deleteCity = (name: string) => {
    setSavedCities((prevCities) => {
      const updatedCities = prevCities.filter((city) => city.name !== name);

      // If the deleted city was selected, update selectedCity
      if (selectedCity && selectedCity.name === name) {
        setSelectedCity(updatedCities.length > 0 ? updatedCities[0] : null);
      }

      return updatedCities;
    });
  };

  //Setting savedCities to localStorage
  useEffect(() => {
    localStorage.setItem("savedCities", JSON.stringify(savedCities));
  }, [savedCities]);

  //Add city & check duplicates
  const addCity = (city: CityWeather) => {
    // Check for duplicates
    const duplicate = savedCities.some(
      (saved) => saved.name.toLowerCase() === city.name.toLowerCase()
    );

    if (duplicate) {
      alert(`${city.name} is already saved!`);
      return; // Stop adding
    }

    // Add city if not a duplicate
    setSavedCities([city, ...savedCities]);
  };

  const apiKey = import.meta.env.VITE_API_KEY;

  //Fetching weather data function
  const cityData = async (cityName: string) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${cityName}&days=3&aqi=no&alerts=no`
      );
      if (!response.ok) throw new Error("Failed network response");
      const data = await response.json();
      const city: CityWeather = {
        name: data.location.name,
        temperature: data.current.temp_c,
        description: data.current.condition.text,
        uvindex: data.current.uv.toString(),
        precipitation: data.current.precip_mm,
        feelslike: data.current.feelslike_c,
      };
      addCity(city);
      setSelectedCity(city);
      setCityInput("");
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  //Render statement
  return (
    <div className="app">
      <div className="sidebarContainer">
        <Sidebar
          savedCities={savedCities}
          onSelectCity={setSelectedCity}
          onDeleteCity={handleDeleteClick}
          selectedCity={selectedCity}
        />
      </div>
      <div className="weatherCard">
        <Weather
          cityInput={cityInput}
          setCityInput={setCityInput}
          cityData={cityData}
          selectedCity={selectedCity}
          savedCities={savedCities}
          loading={loading}
        />
      </div>
      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        cityName={cityToDelete || ""}
      />
    </div>
  );
}

export default App;
