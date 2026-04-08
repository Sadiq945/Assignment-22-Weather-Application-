
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");


const apiKey = "ca018df54353f065aaed7d802825b8be";

async function getWeather() {
    const cityName = cityInput.value.trim();
    
    if (cityName === "") {
        weatherResult.innerHTML = `<p class="text-danger">Please enter a city name</p>`;
        return;
    }
    
    
    weatherResult.innerHTML = `<p>Loading weather for ${cityName}...</p>`;
    
   
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`;
    
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        console.log(data); // See data in console
       
        if (data.cod === "404") {
            weatherResult.innerHTML = `<p class="text-danger">City not found! Please check spelling.</p>`;
            return;
        }
        
      
        const city = data.name;
        const country = data.sys.country;
        const temperature = Math.round(data.main.temp);
        const feelsLike = Math.round(data.main.feels_like);
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;
        const condition = data.weather[0].main;
        const description = data.weather[0].description;
        
       
        weatherResult.innerHTML = `
            <h2>${city}, ${country}</h2>
            <div class="temp">${temperature}°C</div>
            <p><strong>${condition}</strong> - ${description}</p>
            <hr>
            <div class="row">
                <div class="col-6">
                    <p>🌡️ Feels like: ${feelsLike}°C</p>
                </div>
                <div class="col-6">
                    <p>💧 Humidity: ${humidity}%</p>
                </div>
                <div class="col-6">
                    <p>💨 Wind: ${windSpeed} m/s</p>
                </div>
                <div class="col-6">
                    <p>🕐 Updated: ${new Date().toLocaleTimeString()}</p>
                </div>
            </div>
        `;
        
    } catch(error) {
        console.log("Error:", error);
        weatherResult.innerHTML = `<p class="text-danger">Something went wrong. Check your internet connection.</p>`;
    }
}


searchBtn.addEventListener("click", getWeather);


cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});


getWeather();