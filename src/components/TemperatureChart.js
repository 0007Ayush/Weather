import React from 'react';

const TemperatureChart = ({ weather }) => {

  if (!weather) {
    return null;
  }

  const hourly = weather.data.hourly;

  // Current hour ka index
  const currentTime = new Date();
  const currentHour = currentTime.getHours();

  // Next 5 hours
  const temperatures = [];
  const times = [];

  for (let i = 0; i < 5; i++) {

    const index = currentHour + i;

    if (index < hourly.temperature_2m.length) {

      temperatures.push(
        Math.round(hourly.temperature_2m[index])
      );

      const time = new Date(hourly.time[index]);

      times.push(
        time.toLocaleTimeString([], {
          hour: 'numeric',
          hour12: true
        })
      );
    }
  }


  // Highest temperature
  const maxTemperature = Math.max(...temperatures);


  // Minimum temperature
  const minTemperature = Math.min(...temperatures);


  // Height calculation
  const getBarHeight = (temperature) => {

    if (maxTemperature === minTemperature) {
      return 80;
    }

    const height =
      ((temperature - minTemperature) /
        (maxTemperature - minTemperature)) * 90;

    return height + 40;
  };


  return (

    <div className="temperature-chart">

      <h5>
        Temperature
      </h5>


      <div className="chart">

        {temperatures.map((temperature, index) => (

          <div
            key={index}
            className="temp"
            style={{
              height: `${getBarHeight(temperature)}px`
            }}
          >
            {temperature}°C
          </div>

        ))}

      </div>


      <div className="chart-time">

        {times.map((time, index) => (

          <span key={index}>
            {time}
          </span>

        ))}

      </div>

    </div>
  );
};

export default TemperatureChart;