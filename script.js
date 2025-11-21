// --------- CONFIG ---------
const API_KEY = "cf18ae0380b28dab9ca545fe39be9b42"; // your key (kept from original project)
const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

// --------- DOM ---------
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const display = document.getElementById("display");
const cityNameEl = document.getElementById("cityName");
const localTimeEl = document.getElementById("localTime");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const pressureEl = document.getElementById("pressure");
const feelsEl = document.getElementById("feels");
const updatedAtEl = document.getElementById("updatedAt");
const loader = document.getElementById("loader");
const cloudsLayer = document.getElementById("cloudsLayer");
const rainLayer = document.getElementById("rainLayer");
const snowLayer = document.getElementById("snowLayer");
const cBtn = document.getElementById("cBtn");
const fBtn = document.getElementById("fBtn");

// state
let unit = "metric"; // 'metric' = C, 'imperial' = F

// Helpers
function showLoader(show) {
  loader.style.display = show ? "inline-block" : "none";
}
function setUpdatedAt(ts) {
  updatedAtEl.textContent = new Date(ts).toLocaleString();
}

function clearLayers() {
  cloudsLayer.innerHTML = "";
  rainLayer.innerHTML = "";
  snowLayer.innerHTML = "";
}

function makeCloudSVG() {
  return `\n          <div class="cloud c1">\n            <svg viewBox="0 0 64 24" xmlns="http://www.w3.org/2000/svg">\n              <path d="M10 16c-6 0-8-8-1-10 2-4 9-5 13-2 6-4 15-1 16 6 6 1 6 10-6 10H10z" fill="white" opacity="0.95"/>\n            </svg>\n          </div>`;
}

function spawnClouds() {
  cloudsLayer.innerHTML = makeCloudSVG() + makeCloudSVG() + makeCloudSVG();
}

function spawnRain() {
  rainLayer.innerHTML = "";
  // create many drops
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 80; i++) {
    const d = document.createElement("div");
    d.className = "raindrop";
    d.style.left = Math.random() * 100 + "%";
    d.style.top = Math.random() * -80 + "vh";
    d.style.animationDelay = Math.random() * 1 + "s";
    d.style.opacity = 0.4 + Math.random() * 0.6;
    frag.appendChild(d);
  }
  rainLayer.appendChild(frag);
}

function spawnSnow() {
  snowLayer.innerHTML = "";
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 40; i++) {
    const f = document.createElement("div");
    f.className = "flake";
    f.style.left = Math.random() * 100 + "%";
    f.style.top = Math.random() * -80 + "vh";
    f.style.opacity = 0.6 + Math.random() * 0.4;
    f.style.width = 6 + Math.random() * 8 + "px";
    f.style.height = f.style.width;
    f.style.animationDelay = Math.random() * 4 + "s";
    frag.appendChild(f);
  }
  snowLayer.appendChild(frag);
}

function setSky(condition) {
  clearLayers();
  const c = condition.toLowerCase();
  if (c.includes("rain") || c.includes("drizzle") || c.includes("thunder")) {
    display.className = "display rain";
    spawnRain();
    spawnClouds();
  } else if (c.includes("cloud")) {
    display.className = "display clouds";
    spawnClouds();
  } else if (c.includes("snow")) {
    display.className = "display snow";
    spawnSnow();
    spawnClouds();
  } else if (c.includes("mist") || c.includes("fog") || c.includes("haze")) {
    display.className = "display mist";
    spawnClouds();
  } else {
    display.className = "display clear";
  }
}

function setIcon(condition) {
  const g = document.getElementById("iconGroup");
  const sun = document.getElementById("sun");
  const cloud = document.getElementById("cloud");
  const c = condition.toLowerCase();
  // show appropriate shapes
  if (c.includes("cloud")) {
    sun.style.opacity = "0.2";
    cloud.style.opacity = "1";
  } else if (c.includes("rain") || c.includes("drizzle")) {
    sun.style.opacity = "0.15";
    cloud.style.opacity = "1";
  } else if (c.includes("snow")) {
    sun.style.opacity = "0.15";
    cloud.style.opacity = "1";
  } else {
    sun.style.opacity = "1";
    cloud.style.opacity = "0";
  }
}

function displayWeather(data) {
  const name =
    data.name + (data.sys && data.sys.country ? ", " + data.sys.country : "");
  const localTs = (data.dt + (data.timezone || 0)) * 1000;
  cityNameEl.textContent = name;
  localTimeEl.textContent = new Date(localTs).toUTCString().replace("GMT", "");

  const t =
    unit === "metric"
      ? Math.round(data.main.temp) + "°C"
      : Math.round((data.main.temp * 9) / 5 + 32) + "°F";
  tempEl.textContent = t;
  conditionEl.textContent = data.weather[0].description.replace(/\b\w/g, (c) =>
    c.toUpperCase()
  );
  humidityEl.textContent = data.main.humidity + "%";
  windEl.textContent =
    unit === "metric"
      ? Math.round(data.wind.speed * 3.6) + " km/h"
      : Math.round(data.wind.speed) + " mph";
  pressureEl.textContent = data.main.pressure + " hPa";
  feelsEl.textContent =
    Math.round(data.main.feels_like) + (unit === "metric" ? "°C" : "°F");
  setUpdatedAt(data.dt * 1000);
  setSky(data.weather[0].main);
  setIcon(data.weather[0].main);
}

async function fetchWeather(q) {
  try {
    showLoader(true);
    const res = await fetch(
      API_BASE + `?q=${encodeURIComponent(q)}&units=${unit}&appid=${API_KEY}`
    );
    const json = await res.json();
    showLoader(false);
    if (!res.ok) throw new Error(json.message || "Failed");
    displayWeather(json);
  } catch (err) {
    showLoader(false);
    alert("Could not fetch weather: " + err.message);
  }
}

async function fetchWeatherByCoords(lat, lon) {
  try {
    showLoader(true);
    const res = await fetch(
      API_BASE + `?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
    );
    const json = await res.json();
    showLoader(false);
    if (!res.ok) throw new Error(json.message || "Failed");
    displayWeather(json);
  } catch (err) {
    showLoader(false);
    alert("Could not fetch weather: " + err.message);
  }
}

// events
searchBtn.addEventListener("click", () => {
  const q = cityInput.value.trim();
  if (!q) return;
  fetchWeather(q);
});
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
    },
    (err) => {
      alert("Geolocation denied or failed");
    }
  );
});

cBtn.addEventListener("click", () => {
  unit = "metric";
  cBtn.classList.add("active");
  fBtn.classList.remove("active");
});
fBtn.addEventListener("click", () => {
  unit = "imperial";
  fBtn.classList.add("active");
  cBtn.classList.remove("active");
});

// initial demo fetch
window.addEventListener("load", () => {
  // show a default city
  fetchWeather("Tunis");
});
