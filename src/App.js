import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import React, { useEffect, useState } from 'react';

import NavBar from './components/NavBar.js';
import Sidebar from './components/Sidebar.js';
import MainWeatherCard from './components/MainWeatherCard';
import SideChart from './components/SideChart.js';
import Graph1 from './components/Graph1.js';

import { searchCity, getWeather } from './services/weatherApi';


function App() {

  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("New York");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // Search city and get weather
  const loadWeather = async (cityName) => {

    try {

      setLoading(true);
      setError("");

      // Find city
      const location = await searchCity(cityName);

      // Get weather
      const data = await getWeather(
        location.latitude,
        location.longitude
      );

      // Save weather data
      setWeather({
        location,
        data
      });

      setCity(location.name);

    } catch (error) {

      setError("City not found");

    } finally {

      setLoading(false);

    }
  };


  // Load New York when app starts
  useEffect(() => {

    loadWeather("New York");

  }, []);


  return (
    <>

      <NavBar onSearch={loadWeather} />


      <div className="dashboard-layout">

        {/* Left Sidebar */}
        <Sidebar />


        {/* Main Dashboard */}
        <main className="dashboard-main">

          {loading && (
            <p className="text-dark">
              Loading weather...
            </p>
          )}


          {error && (
            <p className="text-danger">
              {error}
            </p>
          )}


          {!loading && !error && weather && (

            <div className="dashboard-grid">

              {/* Left side */}
              <div className="left-column">

                <MainWeatherCard weather={weather} />

                <Graph1 />

              </div>


              {/* Right side */}
              <SideChart weather={weather} />

            </div>

          )}

        </main>

      </div>

    </>
  );
}

export default App;