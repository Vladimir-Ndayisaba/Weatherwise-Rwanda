const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const message = document.getElementById("message");

const weatherSection = document.getElementById("weather");
const forecastContainer = document.getElementById("forecast");

const unitButton = document.getElementById("unit-button");
const filter = document.getElementById("filter");
const sort = document.getElementById("sort");

let weatherData;
let isCelsius = true;

function getWeather(code) {
    if (code === 0) {
        return { name: "Clear sky", icon: "☀️", type: "clear" };
    }
    if (code <= 3) {
        return { name: "Cloudy", icon: "⛅", type: "cloudy" };
    }
    if (code <= 48) {
        return { name: "Foggy", icon: "🌫️", type: "cloudy" };
    }
    if (code <= 67) {
        return { name: "Rainy", icon: "🌧️", type: "rain" };
    }
    if (code <= 77) {
        return { name: "Snowy", icon: "❄️", type: "other" };
    }
    if (code <= 82) {
        return { name: "Rain showers", icon: "🌦️", type: "rain" };
    }
    if (code <= 86) {
        return { name: "Snow showers", icon: "🌨️", type: "other" };
    }
    return { name: "Thunderstorm", icon: "⛈️", type: "rain" };
}


async function getData(url, key) {



    const saved = localStorage.getItem(key);



    if (saved) {



        const cached = JSON.parse(saved);



        if (Date.now() - cached.time < 15 * 60 * 1000) {

            return cached.data;

        }

    }



    const response = await fetch(url);



    if (!response.ok) {

        throw new Error("Weather service is unavailable.");

    }



    const data = await response.json();



    if (data.error) {

        throw new Error("Unable to get weather information.");

    }



    localStorage.setItem(key, JSON.stringify({

        time: Date.now(),

        data: data

    }));



    return data;

}





async function searchCity(city) {



    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&format=json`;



    const data = await getData(url, "city_" + city.toLowerCase());



    if (!data.results || data.results.length === 0) {

        throw new Error("City not found. Try another city.");

    }



    return data.results.find(

        place => place.name.toLowerCase() === city.toLowerCase()

    ) || data.results[0];

}



async function getWeatherData(city) {



    message.textContent = "Loading weather...";

    form.querySelector("button").disabled = true;

    weatherSection.hidden = true;



    try {



        const location = await searchCity(city);



        const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=auto&forecast_days=7`;



        const key = `weather_${location.latitude}_${location.longitude}`;



        const data = await getData(url, key);



        if (!data.current || !data.daily) {

            throw new Error("Weather information is incomplete.");

        }



        weatherData = {

            location: location,

            data: data

        };



        showWeather();



        message.textContent = "";



    } catch (error) {



        message.textContent = error.message;



    } finally {



        form.querySelector("button").disabled = false;



    }

}





function convertTemperature(temp) {



    if (isCelsius) {

        return temp;

    }



    return (temp * 9 / 5) + 32;

}



function showWeather() {



    const location = weatherData.location;

    const current = weatherData.data.current;



    const info = getWeather(current.weather_code);



    weatherSection.hidden = false;



    document.getElementById("city").textContent =

        location.name + ", " + location.country;



    document.getElementById("description").textContent =

        info.name;



    document.getElementById("icon").textContent =

        info.icon;



    document.getElementById("temp").textContent =

        Math.round(convertTemperature(current.temperature_2m));



    document.getElementById("unit").textContent =

        isCelsius ? "°C" : "°F";



    document.getElementById("feels").textContent =

        Math.round(convertTemperature(current.apparent_temperature)) +

        "°" + (isCelsius ? "C" : "F");



    document.getElementById("humidity").textContent =

        current.relative_humidity_2m + "%";



    document.getElementById("wind").textContent =

        current.wind_speed_10m + " km/h";



    unitButton.textContent =

        isCelsius ? "Switch to °F" : "Switch to °C";



    showForecast();

}



function showForecast() {



    const daily = weatherData.data.daily;



    let days = [];



    for (let i = 0; i < daily.time.length; i++) {



        days.push({

            date: daily.time[i],

            code: daily.weather_code[i],

            max: daily.temperature_2m_max[i],

            min: daily.temperature_2m_min[i],

            rain: daily.precipitation_probability_max[i]

        });



    }



    if (filter.value !== "all") {



        days = days.filter(day => {

            return getWeather(day.code).type === filter.value;

        });



    }



    if (sort.value === "high") {

        days.sort((a, b) => b.max - a.max);

    }



    if (sort.value === "low") {

        days.sort((a, b) => a.min - b.min);

    }



    forecastContainer.innerHTML = "";



    if (days.length === 0) {

        forecastContainer.textContent = "No matching weather days found.";

        return;

    }



    days.forEach(day => {



        const info = getWeather(day.code);



        const card = document.createElement("div");

        card.className = "forecast-card";



        card.innerHTML = `

            <h3>${new Date(day.date + "T12:00:00").toLocaleDateString("en", {

                weekday: "short",

                month: "short",

                day: "numeric"

            })}</h3>



            <div class="icon">${info.icon}</div>



            <p>${info.name}</p>



            <p>

                ${Math.round(convertTemperature(day.max))}° /

                ${Math.round(convertTemperature(day.min))}°

            </p>



            <p>Rain: ${day.rain ?? 0}%</p>

        `;



        forecastContainer.appendChild(card);



    });



}





form.addEventListener("submit", function(event) {



    event.preventDefault();



    const city = cityInput.value.trim();



    if (city.length < 2 || city.length > 60) {

        message.textContent = "Enter a city name between 2 and 60 characters.";

        return;

    }



    getWeatherData(city);



});





unitButton.addEventListener("click", function() {



    isCelsius = !isCelsius;



    showWeather();



});



filter.addEventListener("change", showForecast);



sort.addEventListener("change", showForecast);



getWeatherData("Kigali");