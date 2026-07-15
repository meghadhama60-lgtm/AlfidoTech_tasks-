async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "d6d559b668cd680191e9adb394b87ff8";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if(data.cod != 200){
            alert(data.message);
            return;
        }

        document.getElementById("temp").innerHTML =
        Math.round(data.main.temp) + "°C";

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("condition").innerHTML =
        data.weather[0].main;

        const icon = data.weather[0].icon;

        document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

    }
    catch(error){
        console.log(error);
    }
}