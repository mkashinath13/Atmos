/* ==========================
   ATMOS THEME
========================== */

function applyTheme(data) {

    const weather = data.weather[0].main.toLowerCase();

    document.body.classList.remove(
        "sunny",
        "cloudy",
        "rain",
        "snow",
        "thunder",
        "night",
        "morning",
        "sunset"
    );

    if (weather.includes("rain") || weather.includes("drizzle")) {

        document.body.classList.add("rain");
        return;

    }

    if (weather.includes("snow")) {

        document.body.classList.add("snow");
        return;

    }

    if (weather.includes("thunder")) {

        document.body.classList.add("thunder");
        return;

    }

    if (weather.includes("cloud")) {

        document.body.classList.add("cloudy");
        return;

    }

    const hour = new Date().getHours();

    if (hour >= 5 && hour < 11) {

        document.body.classList.add("morning");

    }

    else if (hour >= 11 && hour < 17) {

        document.body.classList.add("sunny");

    }

    else if (hour >= 17 && hour < 19) {

        document.body.classList.add("sunset");

    }

    else {

        document.body.classList.add("night");

    }

}