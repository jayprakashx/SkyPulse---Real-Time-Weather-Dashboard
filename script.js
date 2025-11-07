document.addEventListener("DOMContentLoaded", function() {
    const apiKey = "d5b099f34da54ad41a3ac94cf0dabd36";
    const cityInput = document.getElementById("cityInput");
    const unitSelect = document.getElementById("unitSelect");
    const searchBtn = document.getElementById("searchBtn");
    const errorDiv = document.getElementById("error");

    
    const weatherIcon = document.getElementById("weatherIcon");
    const temperature = document.getElementById("temperature");
    const feelsLike = document.getElementById("feelsLike");
    const weatherDesc = document.getElementById("weatherDesc");
    const dateElem = document.getElementById("date");
    const locationElem = document.getElementById("location");

    
    const humidity = document.getElementById("humidity");
    const wind = document.getElementById("wind");
    const clouds = document.getElementById("clouds");
    const uv = document.getElementById("uv");
    const pressure = document.getElementById("pressure");
    const sunrise = document.getElementById("sunrise");
    const sunset = document.getElementById("sunset");

    
    const weekForecast = document.getElementById("weekForecast");

    function getWeather(city, units) {
        errorDiv.textContent = "";
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${units}`)
            .then(response => response.json())
            .then(data => {
                if (data.cod !== 200) {
                    errorDiv.textContent = "City not found!";
                    return;
                }
                
                temperature.textContent = `${Math.round(data.main.temp)}${units === "metric" ? "°C" : "°F"}`;
                feelsLike.textContent = `Feels like ${Math.round(data.main.feels_like)}${units === "metric" ? "°C" : "°F"}`;
                weatherDesc.textContent = data.weather[0].description;
                locationElem.textContent = `${data.name}, ${data.sys.country}`;
                dateElem.textContent = new Date(data.dt * 1000).toLocaleString();

                
                weatherIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" alt="">`;

        
                humidity.textContent = `${data.main.humidity}%`;
                wind.textContent = `${data.wind.speed} ${units === "metric" ? "m/s" : "mph"}`;
                clouds.textContent = `${data.clouds.all}%`;
                pressure.textContent = `${data.main.pressure} hPa`;
                sunrise.textContent = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
                sunset.textContent = new Date(data.sys.sunset * 1000).toLocaleTimeString();

            
                getForecast(data.coord.lat, data.coord.lon, units);
            })
            .catch(() => {
                errorDiv.textContent = "Error fetching weather data.";
            });
    }

    function getForecast(lat, lon, units) {
        fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}&exclude=minutely,hourly,alerts`)
            .then(response => response.json())
            .then(data => {
                
                uv.textContent = data.current.uvi;

                
                weekForecast.innerHTML = "";
                data.daily.slice(0, 5).forEach(day => {
                    const date = new Date(day.dt * 1000);
                    weekForecast.innerHTML += `
                        <div class="day">
                            <div>${date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</div>
                            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="">
                            <div>${Math.round(day.temp.day)}${units === "metric" ? "°C" : "°F"}</div>
                            <div>${day.weather[0].description}</div>
                        </div>
                    `;
                });
            });
    }

    searchBtn.addEventListener("click", function() {
        const city = cityInput.value.trim();
        const units = unitSelect.value;
        if (city) {
            getWeather(city, units);
        } else {
            errorDiv.textContent = "Please enter a city name.";
        }
    });

    cityInput.addEventListener("keyup", function(e) {
        if (e.key === "Enter") {
            searchBtn.click();
        }
    });


    getWeather("New York", "metric");
});
