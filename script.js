const apikey = "1c0b8a36854a890be3b915ed06325cfe";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {
    if (!city) return;

    const response = await fetch(`${apiurl}${city}&appid=${apikey}&units=metric`);

    if (response.status === 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        document.querySelector(".condition").style.display = "none";
    } 
    else {
        const data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        const weatherType = data.weather[0].main;
        
        document.querySelector(".condition").innerHTML = weatherType;

        if (weatherType === "Clouds") {
            weatherIcon.src = "assets/clouds.png";
        } 
        else if (weatherType === "Clear") {
            weatherIcon.src = "assets/clear.png";
        } 
        else if (weatherType === "Rain") {
            weatherIcon.src = "assets/rain.png";
        } 
        else if (weatherType === "Drizzle") {
            weatherIcon.src = "assets/drizzle.png";
        } 
        else if (weatherType === "Mist") {
            weatherIcon.src = "assets/mist.png";
        }
        else if (weatherType === "Haze") {
            weatherIcon.src = "assets/haze.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".condition").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkweather(searchBox.value);
});

searchBox.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        checkweather(searchBox.value);
    }
});
