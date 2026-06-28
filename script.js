/*==================================================
    WEATHER PREDICTION DASHBOARD
    PART 1
===================================================*/

//=========================
// OpenWeatherMap API KEY
//=========================

// Replace with your own API key
const API_KEY = "0c89d3192d6bfe9f17936505e507ea4d";
//=========================
// DOM ELEMENTS
//=========================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const refreshBtn = document.getElementById("refreshBtn");
const themeBtn = document.getElementById("themeBtn");
const loader = document.getElementById("loader");

// Weather Display
const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const date = document.getElementById("date");
const time = document.getElementById("time");

const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");

const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const clouds = document.getElementById("clouds");
const dew = document.getElementById("dew");
const uv = document.getElementById("uv");

// Containers
const hourlyContainer = document.getElementById("hourlyForecast");
const forecastContainer = document.getElementById("forecast");

//=========================
// LOADER
//=========================

function showLoader() {
    loader.style.display = "flex";
}

function hideLoader() {
    loader.style.display = "none";
}

//=========================
// DATE & TIME
//=========================

function updateClock() {

    const now = new Date();

    date.innerHTML = now.toDateString();

    time.innerHTML = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

setInterval(updateClock, 1000);

//=========================
// WEATHER SEARCH
//=========================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {

        getWeather(city);

    }

});

cityInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});

//=========================
// QUICK CITY BUTTONS
//=========================

document.querySelectorAll(".city").forEach(btn => {

    btn.addEventListener("click", () => {

        cityInput.value = btn.innerText;

        getWeather(btn.innerText);

    });

});

//=========================
// DARK MODE
//=========================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

//=========================
// REFRESH BUTTON
//=========================

refreshBtn.addEventListener("click", () => {

    if (cityInput.value !== "") {

        getWeather(cityInput.value);

    }

});

//=========================
// GET WEATHER
//=========================

async function getWeather(city) {

    showLoader();

    try {

        const weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(weatherURL);

        const data = await response.json();

        if (data.cod != 200) {

            alert("City not found!");

            hideLoader();

            return;

        }

        displayCurrentWeather(data);

        getForecast(data.coord.lat, data.coord.lon);

        updateMap(data.coord.lat, data.coord.lon);

    }

    catch (error) {

        console.log(error);

        alert("Something went wrong.");

    }

    hideLoader();

}

//=========================
// DISPLAY CURRENT WEATHER
//=========================

function displayCurrentWeather(data) {

    cityName.innerHTML = data.name;

    country.innerHTML = data.sys.country;

    temperature.innerHTML =
        Math.round(data.main.temp) + "°C";

    condition.innerHTML =
        data.weather[0].main;

    feelsLike.innerHTML =
        Math.round(data.main.feels_like) + "°C";

    humidity.innerHTML =
        data.main.humidity + "%";

    pressure.innerHTML =
        data.main.pressure + " hPa";

    wind.innerHTML =
        data.wind.speed + " km/h";

    visibility.innerHTML =
        (data.visibility / 1000) + " km";

    clouds.innerHTML =
        data.clouds.all + "%";

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    sunrise.innerHTML =
    new Date(data.sys.sunrise * 1000).toLocaleTimeString();

sunset.innerHTML =
    new Date(data.sys.sunset * 1000).toLocaleTimeString();

updateBackground(data.weather[0].main);
updateExtraDetails(data);

}

/*==================================================
    WEATHER PREDICTION DASHBOARD
    PART 2
===================================================*/

//=========================
// 5 DAY / 3 HOUR FORECAST
//=========================

async function getForecast(lat, lon) {

    try {

        const forecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

        const response = await fetch(forecastURL);

        const data = await response.json();

        createHourlyForecast(data.list);

        createDailyForecast(data.list);

        createCharts(data.list);

    }

    catch (error) {

        console.log(error);

    }

}
//=========================
// 24 HOUR FORECAST
//=========================

function createHourlyForecast(list) {

    hourlyContainer.innerHTML = "";

    const hourly = list.slice(0, 8);

    hourly.forEach(item => {

        const card = document.createElement("div");

        card.className = "hour-card";

        const hour = new Date(item.dt * 1000)
            .toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        card.innerHTML = `

            <h4>${hour}</h4>

            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">

            <h3>${Math.round(item.main.temp)}°C</h3>

            <p>${item.weather[0].main}</p>

            <small>💧 ${Math.round(item.pop * 100)}%</small>

        `;

        hourlyContainer.appendChild(card);

    });

}

//=========================
// DAILY FORECAST
//=========================

function createDailyForecast(list) {

    forecastContainer.innerHTML = "";

    const dailyData = [];

    for (let i = 0; i < list.length; i += 8) {

        dailyData.push(list[i]);

    }

    dailyData.slice(0, 5).forEach(item => {

        const card = document.createElement("div");

        card.className = "forecast-card";

        const day = new Date(item.dt * 1000)
            .toLocaleDateString("en-US", {
                weekday: "long"
            });

        card.innerHTML = `

            <h3>${day}</h3>

            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">

            <div class="temp">
                ${Math.round(item.main.temp)}°C
            </div>

            <span>${item.weather[0].description}</span>

        `;

        forecastContainer.appendChild(card);

    });

}

//=========================
// CHANGE BACKGROUND
//=========================

function updateBackground(weather) {

    const bg = document.querySelector(".background");

    switch (weather.toLowerCase()) {

        case "clear":

            bg.style.background =
                "linear-gradient(135deg,#4facfe,#00f2fe)";
            break;

        case "clouds":

            bg.style.background =
                "linear-gradient(135deg,#757f9a,#d7dde8)";
            break;

        case "rain":

            bg.style.background =
                "linear-gradient(135deg,#4b79a1,#283e51)";
            break;

        case "drizzle":

            bg.style.background =
                "linear-gradient(135deg,#4b79a1,#283e51)";
            break;

        case "thunderstorm":

            bg.style.background =
                "linear-gradient(135deg,#141e30,#243b55)";
            break;

        case "snow":

            bg.style.background =
                "linear-gradient(135deg,#E6DADA,#274046)";
            break;

        case "mist":
        case "fog":
        case "haze":

            bg.style.background =
                "linear-gradient(135deg,#bdc3c7,#2c3e50)";
            break;

        default:

            bg.style.background =
                "linear-gradient(-45deg,#0f172a,#1e3a8a,#2563eb,#38bdf8)";

    }

}

//=========================
// UPDATE WEATHER DETAILS
//=========================

function updateExtraDetails(data) {

    if (dew) {

        dew.innerHTML =
            Math.round(data.main.temp - 3) + "°C";

    }

    if (uv) {

        uv.innerHTML = "--";

    }

}

//=========================
// MODIFY CURRENT WEATHER
//=========================

// Add these lines at the END of displayCurrentWeather()

// updateBackground(data.weather[0].main);
// updateExtraDetails(data);
/*==================================================
    WEATHER PREDICTION DASHBOARD
    PART 3
===================================================*/

// =========================
// GEOLOCATION
// =========================

locationBtn.addEventListener("click", getCurrentLocation);

function getCurrentLocation() {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    showLoader();

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try {

                const url =
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

                const response = await fetch(url);
                const data = await response.json();

                displayCurrentWeather(data);

                getForecast(lat, lon);

                updateMap(lat, lon);

                saveRecentCity(data.name);

            } catch (error) {

                console.log(error);
                alert("Unable to fetch location weather.");

            }

            hideLoader();

        },

        () => {

            hideLoader();
            alert("Location permission denied.");

        }

    );

}

// =========================
// LEAFLET MAP
// =========================

let map;
let marker;

function updateMap(lat, lon) {

    if (!map) {

        map = L.map("map").setView([lat, lon], 10);

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: "&copy; OpenStreetMap"
            }
        ).addTo(map);

        marker = L.marker([lat, lon]).addTo(map);

    } else {

        map.setView([lat, lon], 10);

        marker.setLatLng([lat, lon]);

    }

}

// =========================
// RECENT SEARCHES
// =========================

function saveRecentCity(city) {

    let cities =
        JSON.parse(localStorage.getItem("recentCities")) || [];

    cities = cities.filter(c => c !== city);

    cities.unshift(city);

    if (cities.length > 5) {

        cities.pop();

    }

    localStorage.setItem(
        "recentCities",
        JSON.stringify(cities)
    );

}

// =========================
// CHART.JS
// =========================

let tempChart;
let humidityChart;
let windChart;

function createCharts(list) {

    const labels = [];
    const temps = [];
    const humidity = [];
    const wind = [];

    list.slice(0, 8).forEach(item => {

        labels.push(
            new Date(item.dt * 1000).toLocaleTimeString([], {
                hour: "2-digit"
            })
        );

        temps.push(item.main.temp);
        humidity.push(item.main.humidity);
        wind.push(item.wind.speed);

    });

    if (tempChart) tempChart.destroy();
    if (humidityChart) humidityChart.destroy();
    if (windChart) windChart.destroy();

    tempChart = new Chart(
        document.getElementById("tempChart"),
        {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: "Temperature °C",
                    data: temps,
                    borderWidth: 3,
                    tension: .4
                }]
            }
        }
    );

    humidityChart = new Chart(
        document.getElementById("humidityChart"),
        {
            type: "bar",
            data: {
                labels,
                datasets: [{
                    label: "Humidity %",
                    data: humidity
                }]
            }
        }
    );

    windChart = new Chart(
        document.getElementById("windChart"),
        {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: "Wind km/h",
                    data: wind,
                    tension: .4
                }]
            }
        }
    );

}
/*==================================================
    WEATHER PREDICTION DASHBOARD
    PART 4
===================================================*/

// =========================
// VOICE SEARCH
// =========================

const voiceBtn = document.getElementById("voiceBtn");

if ("webkitSpeechRecognition" in window) {

    const recognition = new webkitSpeechRecognition();

    recognition.continuous = false;
    recognition.lang = "en-US";

    voiceBtn.addEventListener("click", () => {
        recognition.start();
    });

    recognition.onresult = function (event) {

        const city = event.results[0][0].transcript;

        cityInput.value = city;

        getWeather(city);

    };

} else {

    voiceBtn.style.display = "none";

}

// =========================
// COPY WEATHER DETAILS
// =========================

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {

    const text = `
City : ${cityName.innerText}
Country : ${country.innerText}
Temperature : ${temperature.innerText}
Condition : ${condition.innerText}
Humidity : ${humidity.innerText}
Wind : ${wind.innerText}
`;

    navigator.clipboard.writeText(text);

    alert("Weather copied successfully!");

});

// =========================
// SHARE WEATHER
// =========================

const shareBtn = document.getElementById("shareBtn");

shareBtn.addEventListener("click", async () => {

    const text = `Current weather in ${cityName.innerText}

Temperature : ${temperature.innerText}
Condition : ${condition.innerText}`;

    if (navigator.share) {

        await navigator.share({

            title: "Weather Report",

            text: text

        });

    } else {

        alert("Sharing not supported on this browser.");

    }

});

// =========================
// DOWNLOAD PDF
// =========================

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFontSize(20);

    pdf.text("Weather Report", 20, 20);

    pdf.setFontSize(12);

    pdf.text(`City : ${cityName.innerText}`,20,40);
    pdf.text(`Country : ${country.innerText}`,20,50);
    pdf.text(`Temperature : ${temperature.innerText}`,20,60);
    pdf.text(`Condition : ${condition.innerText}`,20,70);
    pdf.text(`Humidity : ${humidity.innerText}`,20,80);
    pdf.text(`Wind : ${wind.innerText}`,20,90);
    pdf.text(`Pressure : ${pressure.innerText}`,20,100);

    pdf.save("Weather_Report.pdf");

});

// =========================
// SAVE THEME
// =========================

themeBtn.addEventListener("click", () => {

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");

    }

});

window.addEventListener("load",()=>{

    const theme = localStorage.getItem("theme");

    if(theme==="dark"){

        document.body.classList.add("dark");

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

});

// =========================
// DEFAULT CITY
// =========================

window.addEventListener("load",()=>{

    updateClock();

    getWeather("Chennai");

});

// =========================
// AUTO HIDE LOADER
// =========================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        hideLoader();

    },1000);

});

// =========================
// END OF PROJECT
// =========================