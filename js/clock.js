/* ==========================
   ATMOS CLOCK
========================== */

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString([], {

        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"

    });

    const date = now.toLocaleDateString([], {

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"

    });

    const clock = document.getElementById("clock");
    const dateEl = document.getElementById("date");

    if (clock) {

        clock.textContent = time;

    }

    if (dateEl) {

        dateEl.textContent = date;

    }

}

function initClock() {

    updateClock();

    setInterval(updateClock, 1000);

}