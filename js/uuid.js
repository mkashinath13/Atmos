/* ==========================
   ATMOS UUID
========================== */

const UUID_KEY = "atmos_uuid";

/* Generate UUID */

function generateUUID() {

    if (window.crypto && crypto.randomUUID) {

        return crypto.randomUUID();

    }

    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {

        const r = Math.random() * 16 | 0;
        const v = c === "x" ? r : (r & 0x3 | 0x8);

        return v.toString(16);

    });

}

/* Get UUID */

function getUUID() {

    let uuid = localStorage.getItem(UUID_KEY);

    if (!uuid) {

        uuid = generateUUID();

        localStorage.setItem(UUID_KEY, uuid);

        localStorage.setItem("atmos_first_visit", "true");

    }

    return uuid;

}

/* Display */

function displayUUID() {

    const el = document.getElementById("uuid");

    if (el) {

        el.textContent = getUUID();

    }

}

/* Greeting */

function updateGreeting() {

    const greeting = document.getElementById("greeting");

    if (!greeting) return;

    const firstVisit = localStorage.getItem("atmos_first_visit");

    if (firstVisit === "true") {

        greeting.textContent = "Welcome 👋";

        localStorage.setItem("atmos_first_visit", "false");

    } else {

        greeting.textContent = "Welcome Back";

    }

}

/* Init */

function initUUID() {

    displayUUID();

    updateGreeting();

}