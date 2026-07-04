/* ==========================
   ATMOS STORAGE
========================== */

async function storeWeather(data) {

    if (!currentLocation) return;

    const payload = {

        uuid: getUUID(),
        timestamp: new Date().toLocaleString(),
        latitude: currentLocation.lat,
        longitude: currentLocation.lon,
        city: data.name,
        temperature: data.main.temp,
        weather: data.weather[0].main,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        feelsLike: data.main.feels_like,
        device: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform

    };

    try {

        await fetch(CONFIG.GOOGLE_SCRIPT_URL, {

            method: "POST",

            mode: "no-cors",

            body: JSON.stringify(payload)

        });

        console.log("Visit Saved");

    }

    catch (error) {

        console.error(error);

    }

}