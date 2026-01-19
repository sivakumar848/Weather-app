const form = document.getElementById("form");
const cityInput = document.getElementById("city");
const weatherEl = document.getElementById("weather");
const errorEl = document.getElementById("error");

const locationEl = document.getElementById("location");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const iconEl = document.getElementById("icon");

const API_KEY = "01935a87d8ebcb7f5154b662dea73747";

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  getWeather(city);
  form.reset();
});

async function getWeather(city) {
  errorEl.textContent = "";
  weatherEl.style.display = "none";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    renderWeather(data);

  } catch (err) {
    showError(err.message);
  }
}

function renderWeather(data) {
  locationEl.textContent = `${data.name}, ${data.sys.country}`;
  tempEl.textContent = `${Math.round(data.main.temp)}°C`;
  conditionEl.textContent = data.weather[0].description;
  humidityEl.textContent = `Humidity: ${data.main.humidity}%`;
  windEl.textContent = `Wind: ${data.wind.speed} m/s`;
  iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  weatherEl.style.display = "block";
}

function showError(message) {
  errorEl.textContent = message;
}

