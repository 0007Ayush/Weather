import React from 'react';

function NavBar({ onSearch }) {

  return (

    <nav className="navbar bg-body-tertiary">

      <div className="container-fluid">

        <a
          className="navbar-brand"
          href="/"
        >
          Weather App
        </a>


        <form
          className="d-flex"
          role="search"

          onSubmit={(e) => {

            e.preventDefault();

            const city = e.target.city.value.trim();

            if (city) {
              onSearch(city);
            }

          }}
        >

          <input
            className="form-control me-2"
            type="search"
            name="city"
            placeholder="Search city"
          />


          <button
            className="btn btn-outline-success"
            type="submit"
          >
            Search
          </button>

        </form>

      </div>

    </nav>

  );
}

export default NavBar;