import React from 'react';

const Sidebar = () => {
  return (
    <aside id="Sidebar">

      <ul className="nav nav-pills flex-column">

        <li className="nav-item">
          <a href="/" className="nav-link text-white">
            🏠 Dashboard
          </a>
        </li>

        <li className="nav-item">
          <a href="/" className="nav-link text-white">
            🗺️ Map
          </a>
        </li>

        <li className="nav-item">
          <a href="/" className="nav-link text-white">
            📊 Charts
          </a>
        </li>

        <li className="nav-item">
          <a href="/" className="nav-link text-white">
            🌡️ Forecast
          </a>
        </li>

        <li className="nav-item">
          <a href="/" className="nav-link text-white">
            📅 Calendar
          </a>
        </li>

        <li className="nav-item">
          <a href="/" className="nav-link text-white">
            ⚙️ Settings
          </a>
        </li>

      </ul>

    </aside>
  );
};

export default Sidebar;