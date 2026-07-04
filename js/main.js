/* ==========================
   ATMOS MAIN
========================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🌍 ATMOS v2 Starting...");

    try {

        initUUID();

        initClock();

        initLocation();

        console.log("✅ Atmos Started");

    }

    catch (error) {

        console.error("Startup Error:", error);

        const status = document.getElementById("status");

        if (status) {

            status.textContent = "Startup Error";

        }

    }

});