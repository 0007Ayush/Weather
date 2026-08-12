import React from 'react';

const SideChart = ({ weather }) => {

  if (!weather || !weather.data) {
    return null;
  }

  const hourly = weather.data.hourly;
  const daily = weather.data.daily;


  // Find current hour from API time
  const now = new Date();

  let currentIndex = 0;

  for (let i = 0; i < hourly.time.length; i++) {

    const hourTime = new Date(hourly.time[i]);

    if (hourTime >= now) {
      currentIndex = i;
      break;
    }
  }


  // Get next 4 hours
  const hourlyCards = hourly.temperature_2m
    .slice(currentIndex, currentIndex + 4)
    .map((temperature, index) => {

      const time = new Date(
        hourly.time[currentIndex + index]
      );

      return {
        time: index === 0
          ? "Now"
          : time.toLocaleTimeString([], {
              hour: "numeric",
              hour12: true
            }),

        temperature: Math.round(temperature),

        weatherCode:
          hourly.weather_code[currentIndex + index]
      };

    });


  // Weather icons
  const getWeatherIcon = (code) => {

    if (code === 0) return "☀️";

    if (code === 1 || code === 2) return "🌤️";

    if (code === 3) return "☁️";

    if (code >= 45 && code <= 48) return "🌫️";

    if (code >= 51 && code <= 57) return "🌦️";

    if (code >= 61 && code <= 67) return "🌧️";

    if (code >= 71 && code <= 77) return "🌨️";

    if (code >= 80 && code <= 82) return "🌦️";

    if (code >= 95 && code <= 99) return "⛈️";

    return "🌤️";
  };


  // Weekly forecast
  const weeklyForecast = daily.time
    .slice(0, 5)
    .map((dateString, index) => {

      const date = new Date(dateString);

      let dayName;

      if (index === 0) {
        dayName = "Today";
      }
      else if (index === 1) {
        dayName = "Tomorrow";
      }
      else {
        dayName = date.toLocaleDateString(
          "en-US",
          {
            weekday: "long"
          }
        );
      }


      return {

        day: dayName,

        date: date.toLocaleDateString(
          "en-US",
          {
            day: "numeric",
            month: "short"
          }
        ),

        temperature: Math.round(
          daily.temperature_2m_max[index]
        ),

        weatherCode:
          daily.weather_code[index]
      };

    });


  return (

    <div className="side-chart">

      <h3>
        This week
      </h3>


      <h5>
        Today
      </h5>


      {/* HOURLY WEATHER */}

      <div className="boxes">

        {hourlyCards.map((item, index) => (

          <div
            className="box"
            key={index}
          >

            <h6>
              {item.time}
            </h6>

            <i>
              {getWeatherIcon(
                item.weatherCode
              )}
            </i>

            <h6>
              {item.temperature}°C
            </h6>

          </div>

        ))}

      </div>


      {/* WEEKLY WEATHER */}

      <div>

        {weeklyForecast.map((item, index) => (

          <div
            className="weekday"
            key={index}
          >

            <div className="day">

              <h5>
                {item.day}
                <br />

                <h6>
                  {item.date}
                </h6>

              </h5>

            </div>


            <div className="tem">

              <h2>
                {item.temperature}°C
              </h2>

            </div>


            <div className="iconn">

              <i>
                {getWeatherIcon(
                  item.weatherCode
                )}
              </i>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default SideChart;