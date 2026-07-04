/* ==========================
   ATMOS LOCATION
========================== */

let currentLocation = null;

function updateStatus(message) {

    const status = document.getElementById("status");

    if (status) {

        status.textContent = message;

    }

}

function getLocation() {

    if (!navigator.geolocation) {

        updateStatus("Geolocation not supported");

        return;

    }

    updateStatus("Requesting location...");

    navigator.geolocation.getCurrentPosition(

        locationSuccess,

        locationError,

        {

            enableHighAccuracy: true,

            timeout: 10000,

            maximumAge: 60000

        }

    );

}

function locationSuccess(position) {

    currentLocation = {

        lat: position.coords.latitude,

        lon: position.coords.longitude,

        accuracy: Math.round(position.coords.accuracy)

    };

    updateStatus("Location Found");

    console.log(currentLocation);

    if (typeof loadWeather === "function") {

        loadWeather(

            currentLocation.lat,

            currentLocation.lon

        );

    }

}

function locationError(error) {

    switch (error.code) {

        case error.PERMISSION_DENIED:

            updateStatus("Location Permission Denied");
            break;

        case error.POSITION_UNAVAILABLE:

            updateStatus("Location Unavailable");
            break;

        case error.TIMEOUT:

            updateStatus("Location Timeout");
            break;

        default:

            updateStatus("Location Error");

    }

}

function initLocation() {

    getLocation();

    setInterval(getLocation, CONFIG.LOCATION_REFRESH);

}