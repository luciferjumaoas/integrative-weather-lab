
const output = document.getElementById("output");
const citySelect = document.getElementById("city");
const fetchButton = document.getElementById("fetchButton");

async function fetchWeather(lat, lon) {
    try {
        output.textContent = "Loading weather information...";

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        const response = await fetch(url);

        // Check HTTP status
        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status} ${response.statusText}`
            );
        }

        // Parse JSON response
        const data = await response.json();

        // Check for expected weather information
        if (
            !data.current_weather ||
            typeof data.current_weather.temperature !== "number" ||
            typeof data.current_weather.windspeed !== "number"
        ) {
            throw new Error("Invalid or incomplete weather data received.");
        }

        const temperature = data.current_weather.temperature;
        const windspeed = data.current_weather.windspeed;

        // Display weather information
        output.innerHTML = `
            <div class="weather-result">
                <h3>Current Weather</h3>
                <p><strong>Temperature:</strong> ${temperature} °C</p>
                <p><strong>Wind Speed:</strong> ${windspeed} km/h</p>
                <p><strong>Latitude:</strong> ${lat}</p>
                <p><strong>Longitude:</strong> ${lon}</p>
            </div>
        `;

    } catch (error) {
        // Display user-friendly error message
        output.innerHTML = `
            <div class="error" role="alert">
                <strong>Unable to fetch weather data.</strong>
                <p>${error.message}</p>
                Please check your internet connection and try again.
            </div>
        `;

        console.error("Weather API Error:", error);

    }
}

// Fetch weather when button is clicked
fetchButton.addEventListener("click", async () => {
    const [lat, lon] = citySelect.value.split(",");

    fetchButton.disabled = true;

    try {
        await fetchWeather(lat, lon);
    } finally {
        fetchButton.disabled = false;
    }
});
