// Replace with your OpenWeatherMap API key from https://openweathermap.org/api
const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorMessage = document.getElementById('error-message');
const loading = document.getElementById('loading');
const celsiusBtn = document.getElementById('celsius-btn');
const fahrenheitBtn = document.getElementById('fahrenheit-btn');

let currentWeatherData = null;
let isCelsius = true;

async function fetchWeather(city) {
  showLoading();

  try {
    const response = await fetch(
      `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error('City not found');
    }

    const data = await response.json();
    currentWeatherData = data;
    isCelsius = true;
    updateUnitButtons();
    displayWeather(data);
  } catch (err) {
    showError();
  } finally {
    hideLoading();
  }
}

function displayWeather(data) {
  document.getElementById('city-name').textContent = data.name;
  document.getElementById('country').textContent = data.sys.country;
  document.getElementById('weather-description').textContent =
    data.weather[0].description;
  document.getElementById('weather-icon').src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  document.getElementById('weather-icon').alt = data.weather[0].description;
  document.getElementById('humidity').textContent = `${data.main.humidity}%`;
  document.getElementById('wind-speed').textContent =
    `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
  document.getElementById('visibility').textContent =
    `${(data.visibility / 1000).toFixed(1)} km`;

  updateTemperatureDisplay();

  errorMessage.classList.add('hidden');
  weatherCard.classList.remove('hidden');
}

function updateTemperatureDisplay() {
  if (!currentWeatherData) return;

  const tempC = currentWeatherData.main.temp;
  const feelsLikeC = currentWeatherData.main.feels_like;

  if (isCelsius) {
    document.getElementById('temperature').textContent = `${Math.round(tempC)}°C`;
    document.getElementById('feels-like').textContent = `${Math.round(feelsLikeC)}°C`;
  } else {
    const tempF = (tempC * 9) / 5 + 32;
    const feelsLikeF = (feelsLikeC * 9) / 5 + 32;
    document.getElementById('temperature').textContent = `${Math.round(tempF)}°F`;
    document.getElementById('feels-like').textContent = `${Math.round(feelsLikeF)}°F`;
  }
}

function updateUnitButtons() {
  celsiusBtn.classList.toggle('active', isCelsius);
  fahrenheitBtn.classList.toggle('active', !isCelsius);
}

function showLoading() {
  weatherCard.classList.add('hidden');
  errorMessage.classList.add('hidden');
  loading.classList.remove('hidden');
}

function hideLoading() {
  loading.classList.add('hidden');
}

function showError() {
  weatherCard.classList.add('hidden');
  errorMessage.classList.remove('hidden');
}

// Event listeners
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
  }
});

celsiusBtn.addEventListener('click', () => {
  if (!isCelsius) {
    isCelsius = true;
    updateUnitButtons();
    updateTemperatureDisplay();
  }
});

fahrenheitBtn.addEventListener('click', () => {
  if (isCelsius) {
    isCelsius = false;
    updateUnitButtons();
    updateTemperatureDisplay();
  }
});
