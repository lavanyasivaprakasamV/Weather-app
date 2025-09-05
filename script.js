function getWeather() {
  const apiKey = "e822952a90e8468ec778185ac6f9edd4";
  const city = document.getElementById("city").value.trim();
  if (!city) {
    alert("Please enter a city");
    return;
  }
  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
  fetch(currentWeatherUrl)
    .then((response) => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then((data) => {
      displayWeather(data);
    })
    .catch((error) => {
      showError(error.message);
    });
  fetch(forecastUrl)
    .then((response) => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then((data) => {
      displayHourlyForecast(data.list);
    })
    .catch((error) => {
      console.error("Forecast error:", error);
    });
}
function displayWeather(data) {
  const tempDiv = document.getElementById("temp-div");
  const infoDiv = document.getElementById("weather-info");
  const icon = document.getElementById("weather-icon");
  const forecastDiv = document.getElementById("hourly-forecast");
  tempDiv.innerHTML = "";
  infoDiv.innerHTML = "";
  forecastDiv.innerHTML = "";
  icon.style.display = "none";
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  tempDiv.innerHTML = `<p>${temp}°C</p>`;
  infoDiv.innerHTML = `<p>${data.name}</p><p>${desc}</p>`;
  icon.src = iconUrl;
  icon.alt = desc;
  icon.style.display = "block";
}
function displayHourlyForecast(hourlyList) {
  const forecastDiv = document.getElementById("hourly-forecast");
  forecastDiv.innerHTML = "";
  const nextHours = hourlyList.slice(0, 8);
  nextHours.forEach((item) => {
    const time = new Date(item.dt * 1000).getHours();
    const temp = Math.round(item.main.temp);
    const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;
    forecastDiv.innerHTML += `
      <div class="hourly-item">
        <span>${time}:00</span>
        <img src="${iconUrl}" alt="icon" />
        <span>${temp}°C</span>
      </div>
    `;
  });
}
function showError(message) {
  const infoDiv = document.getElementById("weather-info");
  const tempDiv = document.getElementById("temp-div");
  const icon = document.getElementById("weather-icon");
  const forecastDiv = document.getElementById("hourly-forecast");
  tempDiv.innerHTML = "";
  forecastDiv.innerHTML = "";
  icon.style.display = "none";
  infoDiv.innerHTML = `<p style="color: red;">${message}</p>`;
}
