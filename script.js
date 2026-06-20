async function getWeather(){

    const city = document.getElementById("cityInput").value;

    const apiKey = "2fdf801b8dca11bbea3813dd3044849e";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("weatherCard").style.display="block";

        document.getElementById("city").innerText =
        data.name;

        document.getElementById("temp").innerText =
        `${data.main.temp} °C`;

        document.getElementById("description").innerText =
        data.weather[0].description;

        document.getElementById("humidity").innerText =
        `Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerText =
        `Wind: ${data.wind.speed} km/h`;

        document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }

    catch(error){
        alert(error.message);
    }
}