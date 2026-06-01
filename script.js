const apiKey = "61796540b087f5ebf97bd904e5d4cf91";

const searchBtn = 
document.getElementById("searchBtn");

const cityInput =
 document.getElementById("cityInput");

// searchBtn.addEventListener("click", () => {
// const cityInput = document.getElementById("cityInput");

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();

    }


});
searchBtn.addEventListener("click", () => {

    const city = 
    document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    getWeather(city);
    getForecast(city);

    // getWeather(city);

});

async function getWeather(city) {

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    if (data.cod === "404") {
        alert("City Not Found");
        return;
    }

    console.log(data);

    document.getElementById("city").innerText =
        data.name;

    const now = new Date();

    document.getElementById("dateTime").innerText =
        now.toLocaleString();

    document.getElementById("temp").innerText =
        Math.round(data.main.temp) + "°C";

    const iconCode = data.weather[0].icon;

    const iconUrl =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById("weatherIcon").src =
        iconUrl;

    document.getElementById("condition").innerText =
        data.weather[0].description;

    document.getElementById("humidity").innerText =
        "Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").innerText =
        "Wind Speed: " + data.wind.speed + " km/h";


}

async function getForecast(city) {

    const url =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    const forecastContainer =
        document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {

        const forecast = data.list[i];

        const date =
            new Date(forecast.dt_txt);

        const day =
            date.toLocaleDateString("en-US", {
                weekday: "short"
            });

        const temp =
            Math.round(forecast.main.temp);

        const icon =
            forecast.weather[0].icon;

        forecastContainer.innerHTML += `
        <div class="forecast-card">
            <h4>${day}</h4>
            <img src="https://openweathermap.org/img/wn/${icon}.png">
            <p>${temp}°C</p>
        </div>
        `;
    }
}
