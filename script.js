// Select elements
const startBtn = document.getElementById("startBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const resultDiv = document.getElementById("result");
const cityInput = document.getElementById("cityInput");

const apiKey = "022b0ffd95f7eea88621b4540fa28bf6"; 

// Page transition
startBtn.addEventListener("click", () => {
  page1.classList.remove("active");
  page2.classList.add("active");
  getCurrentLocationWeather(); 
});

// Get current location weather automatically
function getCurrentLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    resultDiv.innerHTML = "Geolocation not supported by this browser.";
  }

  function success(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => displayWeather(data))
      .catch(() => {
        resultDiv.innerHTML = "Unable to fetch weather data.";
      });
  }

  function error() {
    resultDiv.innerHTML = "Location access denied. Please enter a city name.";
  }
}

// Get weather by city name (when user enters manually)
function getWeather() {
  const city = cityInput.value.trim();
  if (city === "") {
    resultDiv.innerHTML = "Please enter a city name.";
    return;
  }

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  )
    .then((res) => res.json())
    .then((data) => {
      if (data.cod === "404") {
        resultDiv.innerHTML = "City not found.!";
      } else {
        displayWeather(data);
      }
    })
    .catch(() => {
      resultDiv.innerHTML = "Error fetching data.";
    });
}

// Display weather info neatly
function displayWeather(data) {
  const city = data.name;
  const country = data.sys.country;
  const temp = data.main.temp;
  const desc = data.weather[0].description;
  const icon = data.weather[0].icon;

  resultDiv.innerHTML = `
    <h3>${city}, ${country}</h3>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
    <p><strong>${temp}°C</strong></p>
    <p>${desc.charAt(0).toUpperCase() + desc.slice(1)}</p>
  `;
}

const backBtn = document.getElementById("backBtn");
// 🔙 Back button action
backBtn.addEventListener("click", () => {
  page2.classList.remove("active");
  page1.classList.add("active");
});