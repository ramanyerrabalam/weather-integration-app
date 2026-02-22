const apiKey = "666510ff246bdfb1ee2ae2f3e5ab229b";

const cityInput = document.getElementById("city");
const resultDiv = document.getElementById("result");
const historyList = document.getElementById("history");

// Enter key support
cityInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

// Fetch weather by city
async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    resultDiv.innerHTML = "Loading...";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        displayWeather(data);
        saveToHistory(data.name);

    } catch (error) {
        resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}

// Fetch weather by location
function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(async(position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        resultDiv.innerHTML = "Loading...";

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
            );

            const data = await response.json();
            displayWeather(data);
            saveToHistory(data.name);

        } catch {
            resultDiv.innerHTML = "Unable to fetch location weather";
        }
    });
}

// Display weather data
function displayWeather(data) {
    const icon = data.weather[0].icon;

    resultDiv.innerHTML = `
    <h2>${data.name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
    <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
    <p><strong>Condition:</strong> ${data.weather[0].description}</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
  `;

    changeBackground(data.weather[0].main);
}

// Change background based on weather
function changeBackground(condition) {
    if (condition.includes("Clear")) {
        document.body.style.background = "linear-gradient(to right, #1e3a8a, #3b82f6)";
    } else if (condition.includes("Cloud")) {
        document.body.style.background = "linear-gradient(to right, #374151, #6b7280)";
    } else if (condition.includes("Rain")) {
        document.body.style.background = "linear-gradient(to right, #0f172a, #334155)";
    } else {
        document.body.style.background = "linear-gradient(to right, #0f172a, #1e293b)";
    }
}

// Save search history
function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("weatherHistory", JSON.stringify(history));
    }

    loadHistory();
}

function clearHistory() {
    localStorage.removeItem("weatherHistory");
    document.getElementById("history").innerHTML = "";
}

// Load search history
function loadHistory() {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
    historyList.innerHTML = "";

    history.forEach(city => {
        const li = document.createElement("li");
        li.textContent = city;
        li.onclick = () => {
            cityInput.value = city;
            getWeather();
        };
        historyList.appendChild(li);
    });
}

// Load history on page load
loadHistory();