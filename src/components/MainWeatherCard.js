import React from 'react';
import TemperatureChart from './TemperatureChart';

const MainWeatherCard = ({ weather }) => {

  if (!weather) {
    return null;
  }

  const current = weather.data.current;
  const location = weather.location;

  const temperature = Math.round(current.temperature_2m);

  const feelsLike = Math.round(
    current.apparent_temperature
  );

  const humidity = current.relative_humidity_2m;

  const wind = Math.round(
    current.wind_speed_10m
  );

  const pressure = Math.round(
    current.pressure_msl
  );

  const visibility = Math.round(
    current.visibility / 1000
  );


  // Weather condition
  const getWeatherInfo = (code) => {

    if (code === 0) {
      return {
        icon: "☀️",
        condition: "Clear sky"
      };
    }

    if (code === 1 || code === 2) {
      return {
        icon: "🌤️",
        condition: "Partly cloudy"
      };
    }

    if (code === 3) {
      return {
        icon: "☁️",
        condition: "Overcast"
      };
    }

    if (code >= 45 && code <= 48) {
      return {
        icon: "🌫️",
        condition: "Fog"
      };
    }

    if (code >= 51 && code <= 57) {
      return {
        icon: "🌦️",
        condition: "Drizzle"
      };
    }

    if (code >= 61 && code <= 67) {
      return {
        icon: "🌧️",
        condition: "Rain"
      };
    }

    if (code >= 71 && code <= 77) {
      return {
        icon: "🌨️",
        condition: "Snow"
      };
    }

    if (code >= 80 && code <= 82) {
      return {
        icon: "🌦️",
        condition: "Rain showers"
      };
    }

    if (code >= 95 && code <= 99) {
      return {
        icon: "⛈️",
        condition: "Thunderstorm"
      };
    }

    return {
      icon: "🌤️",
      condition: "Unknown"
    };
  };


  const weatherInfo = getWeatherInfo(
    current.weather_code
  );


  return (

    <div className="main-weather-card">

      {/* Temperature Chart */}
      <TemperatureChart weather={weather} />


      {/* Weather Information */}
      <div className="weather-info">

        {/* Dynamic Weather Icon */}
        <div className="weather-icon">

          <span>
            {weatherInfo.icon}
          </span>

        </div>


        {/* Temperature */}
        <h1>
          {temperature}°C
        </h1>


        {/* City */}
        <h2>
          {location.name}, {location.country}
        </h2>


        {/* Weather Condition */}
        <p>
          {weatherInfo.condition}
        </p>


        {/* Real Feel */}
        <p>
          Real feel {feelsLike}°C
        </p>


        <hr />


        {/* Date */}
        <p>
          📅 {new Date().toLocaleDateString()}
        </p>


        {/* Time */}
        <p>
          ◷ {new Date().toLocaleTimeString()}
        </p>


        <hr />


        {/* Weather Details */}
        <div className="weather-details">


          {/* Humidity */}
          <div className="weather-detail">

            <i className="bi bi-droplet"></i>

            <div>
              <small>
                Humidity
              </small>

              <strong>
                {humidity}%
              </strong>
            </div>

          </div>


          {/* Wind */}
          <div className="weather-detail">

            <i className="bi bi-wind"></i>

            <div>
              <small>
                Wind
              </small>

              <strong>
                {wind} km/h
              </strong>
            </div>

          </div>


          {/* Pressure */}
          <div className="weather-detail">

            <i className="bi bi-speedometer2"></i>

            <div>
              <small>
                Pressure
              </small>

              <strong>
                {pressure} hPa
              </strong>
            </div>

          </div>


          {/* Visibility */}
          <div className="weather-detail">

            <i className="bi bi-eye"></i>

            <div>
              <small>
                Visibility
              </small>

              <strong>
                {visibility} km
              </strong>
            </div>

          </div>


        </div>

      </div>

    </div>

  );
};

export default MainWeatherCard;