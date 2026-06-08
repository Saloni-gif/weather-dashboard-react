import React, {
  useState,
  useEffect
} from "react";

import "./Weather.css";

function Weather() {

  const [city, setCity] =
    useState("Bengaluru");

  const [inputCity,
    setInputCity] =
    useState("");

  const [weather,
    setWeather] =
    useState(null);

  const [loading,
    setLoading] =
    useState(false);

  const [error,
    setError] =
    useState("");

  const [time,
    setTime] =
    useState(new Date());

  const API_KEY =
    "ce8b2c9056df40618fb3f7151f588247";

  /* Live Clock */

  useEffect(() => {

    const timer =
      setInterval(() => {

        setTime(
          new Date()
        );

      }, 1000);

    return () =>
      clearInterval(timer);

  }, []);

  /* Weather Fetch */

  useEffect(() => {

    const controller =
      new AbortController();

    async function fetchWeather() {

      try {

        setLoading(true);
        setError("");

        const response =
          await fetch(
            `https://api.weatherbit.io/v2.0/current?city=${city}&key=${API_KEY}`,
            {
              signal:
                controller.signal
            }
          );

        const data =
          await response.json();

        if (
          data.data &&
          data.data.length > 0
        ) {

          setWeather(
            data.data[0]
          );

        } else {

          setError(
            "City not found"
          );

        }

      }

      catch (error) {

        if (
          error.name !==
          "AbortError"
        ) {

          console.log(error);

          setError(
            "Something went wrong"
          );

        }

      }

      finally {

        setLoading(false);

      }

    }

    fetchWeather();

    return () => {

      controller.abort();

    };

  }, [city]);

  function handleSearch() {

    if (
      inputCity.trim()
    ) {

      setCity(
        inputCity.trim()
      );

      setInputCity("");

    }

  }

  return (

    <div className="container">

      <h1>
        Weather Dashboard
      </h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search city..."
          value={inputCity}
          onChange={(e) =>
            setInputCity(
              e.target.value
            )
          }
          onKeyDown={(e) => {

            if (
              e.key === "Enter"
            ) {

              handleSearch();

            }

          }}
        />

        <button
          onClick={
            handleSearch
          }
        >
          Search
        </button>

      </div>

      {loading && (
        <h3>
          Loading...
        </h3>
      )}

      {error && (
        <h3>
          {error}
        </h3>
      )}

      {weather && !loading && (

        <div className="dashboard">

          {/* Main Weather Card */}

          <div className="weather-card">

            <div className="date">

              <p className="time">

                {time.toLocaleTimeString(
                  "en-US",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                  }
                )}

              </p>

              <p>

                {time.toLocaleDateString(
                  "en-US",
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  }
                )}

              </p>

            </div>

            <h2>

              {weather.city_name}

            </h2>

            <div className="weather-icon">

              <img
                src={`https://www.weatherbit.io/static/img/icons/${weather.weather.icon}.png`}
                alt="weather icon"
                className="weather-image"
              />

            </div>

            <div className="temp">

              {Math.round(
                weather.temp
              )}°

            </div>

            <p className="desc">

              {
                weather.weather.description
              }

            </p>

          </div>

          {/* Highlights */}

          <div className="highlights">

            <div className="highlight-card">
              <h3>💧 Humidity</h3>
              <p>{weather.rh}%</p>
            </div>

            <div className="highlight-card">
              <h3>🌬 Wind Speed</h3>
              <p>
                {weather.wind_spd}
                km/h
              </p>
            </div>

            <div className="highlight-card">
              <h3>🧭 Direction</h3>
              <p>
                {weather.wind_cdir}
              </p>
            </div>

            <div className="highlight-card">
              <h3>🌡 Feels Like</h3>
              <p>
                {Math.round(
                  weather.app_temp
                )}°C
              </p>
            </div>

            <div className="highlight-card">
              <h3>☀️ UV Index</h3>
              <p>
                {weather.uv}
              </p>
            </div>

            <div className="highlight-card">
              <h3>👀 Visibility</h3>
              <p>
                {weather.vis} km
              </p>
            </div>

            <div className="highlight-card">
              <h3>🌱 AQI</h3>
              <p>
                {weather.aqi}
              </p>
            </div>

            <div className="highlight-card">
              <h3>☁️ Cloud Cover</h3>
              <p>
                {weather.clouds}%
              </p>
            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default Weather;