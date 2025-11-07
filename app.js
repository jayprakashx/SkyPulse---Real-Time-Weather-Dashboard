document.addEventListener("DOMContentLoaded", function() {
    const apiKey = "d5b099f34da54ad41a3ac94cf0dabd36";
    const searchInput = document.getElementById("userlocation");
    const searchBtn = document.querySelector(".fa-magnifying-glass");
    const cityElem = document.querySelector(".city");
    const tempretureElem = document.querySelector(".tempreture");
    const descriptionElem = document.querySelector(".description");
    const humidityElem = document.getElementById("Hvalue");
    const windElem = document.getElementById("Wvalue");
    const errorDisplay = document.getElementById("errorDisplay");

    function getWeather(city) {
        errorDisplay.textContent = "";
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`)
            .then(response => response.json())
            .then(data => {
                if (data.cod === "404" || data.cod === "400") {
                    errorDisplay.textContent = "City not found!";
                    cityElem.textContent = "";
                    tempretureElem.textContent = "";
                    descriptionElem.textContent = "";
                    humidityElem.textContent = "";
                    windElem.textContent = "";
                    return;
                }
                cityElem.textContent = `${data.name}, ${data.sys.country}`;
                tempretureElem.textContent = `${Math.round(data.main.temp)}°C`;
                descriptionElem.textContent = data.weather[0].description;
                humidityElem.textContent = `${data.main.humidity}%`;
                windElem.textContent = `${data.wind.speed} m/s`;
            })
            .catch(() => {
                errorDisplay.textContent = "Error fetching weather data.";
            });
    }

    searchBtn.addEventListener("click", function() {
        const city = searchInput.value.trim();
        if (city) {
            getWeather(city);
        } else {
            errorDisplay.textContent = "Please enter a city name.";
        }
    });

    
    searchInput.addEventListener("keyup", function(e) {
        if (e.key === "Enter") {
            searchBtn.click();
        }
    });
});
                fetch(`${WEATHER_DATA_ENDPOINT}lat=${data.coord.lat}&lon=${data.coord.lon}`)
                    .then((response) => {
                        if (!response.ok) {
                            throw new Error("Network response was not ok");
                        }
                        return response.json();
                    })
                    .then((data) => {
                       
                    })
                    .catch((err) => {
                        console.error("Error fetching weather details:", err);
                        if (errorDisplay) errorDisplay.textContent = "Error fetching weather details.";
                    });
            
            .catch((err) => {
                console.error("Error fetching location:", err);
                if (errorDisplay) errorDisplay.textContent = "Error fetching location.";
            });



