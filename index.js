function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = "d7b91583272fb756ad4f7dc55bccecf4";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            if (data.cod == 200) {

                let temperature = data.main.temp;
                let feelsLike = data.main.feels_like;
                let weather = data.weather[0].description;
                let humidity = data.main.humidity;
                let windSpeed = data.wind.speed;
                let pressure = data.main.pressure;
                let country = data.sys.country;

                // Sunrise & Sunset (timestamp ko readable time me convert karna)
                let sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
                let sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

                document.getElementById("result").innerHTML = `
                    <h3>📍 ${city}, ${country}</h3>
                    <p>🌡 <strong>Temperature:</strong> ${temperature} °C</p>
                    <p>🤒 <strong>Feels Like:</strong> ${feelsLike} °C</p>
                    <p>☁ <strong>Weather:</strong> ${weather}</p>
                    <p>💧 <strong>Humidity:</strong> ${humidity}%</p>
                    <p>🌬 <strong>Wind Speed:</strong> ${windSpeed} m/s</p>
                    <p>📊 <strong>Pressure:</strong> ${pressure} hPa</p>
                    <p>🌅 <strong>Sunrise:</strong> ${sunrise}</p>
                    <p>🌇 <strong>Sunset:</strong> ${sunset}</p>
`;
            } else {
                document.getElementById("result").innerHTML = "City not found!";
            }

        })
        .catch(error => {
            console.log("Error:", error);
        });
}