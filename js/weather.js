/* ==========================
   ATMOS WEATHER
========================== */

let weatherData = null;

async function loadWeather(lat, lon) {

    try {

        updateStatus("Loading Weather...");

        const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${CONFIG.WEATHER_API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("Weather API Error");

        }

        weatherData = await response.json();

        displayWeather(weatherData);

        if (typeof applyTheme === "function") {

            applyTheme(weatherData);

        }

        if (typeof storeWeather === "function") {

            storeWeather(weatherData);

        }

        updateStatus("Weather Updated");

    }

    catch (error) {

        console.error(error);

        updateStatus("Unable to load weather");

    }

}

function displayWeather(data) {

    document.getElementById("city").textContent =
        data.name;

    document.getElementById("temperature").textContent =
        Math.round(data.main.temp) + "°C";

    document.getElementById("condition").textContent =
        data.weather[0].description;

    document.getElementById("humidity").textContent =
        data.main.humidity + "%";

    document.getElementById("wind").textContent =
        data.wind.speed + " m/s";

    document.getElementById("feelsLike").textContent =
        Math.round(data.main.feels_like) + "°C";

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("weatherIcon").alt =
        data.weather[0].main;

}