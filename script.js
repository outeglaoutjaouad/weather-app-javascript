 const apikey = "01941f5f4fdf7bf661a24e025b875817";
       const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

       const searchBox = document.querySelector(".search input");
      const searchBtn = document.querySelector(".search button");
      const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(apiUrl + city + "&appid=" + apikey);
    const data = await response.json();
    console.log(data);

    if (response.status === 404) {
        alert("City not found!");
        return;
    }

    document.querySelector(".card h2").innerHTML = data.name;
    document.querySelector(".description").innerHTML = data.weather[0].description;
      
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const day = now.getDay() ;
    const month = now.getDate();
    const year = now.getFullYear();

    document.querySelector(".card h1").innerHTML = hours+":"+mins;
    document.querySelector(".big-temp").innerHTML = data.main.temp + "°C";
    document.querySelector(".card p").innerHTML = day+"/"+month +"/"+year ;
    
    const items = document.querySelectorAll(".item");
   
    items[2].querySelectorAll("span")[1].innerHTML = data.main.humidity + "%";
    items[3].querySelectorAll("span")[1].innerHTML = data.wind.speed + " km/h";
    

    function convertTime(unixTime) {
        
    const date = new Date(unixTime * 1000);

    let hours = date.getHours();
    let minutes = date.getMinutes();

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    let ampm = "AM";

    if (hours >= 12) {
        ampm = "PM";
    }

    if (hours > 12) {
        hours = hours - 12;
    } else if (hours === 0) {
        hours = 12;
    }

    return hours + ":" + minutes + " " + ampm;
}

items[0].querySelectorAll("span")[1].innerHTML = convertTime(data.sys.sunrise);
items[1].querySelectorAll("span")[1].innerHTML = convertTime(data.sys.sunset);


   
    if (data.weather[0].main === "Clouds") {
        weatherIcon.src = "images/amcharts_weather_icons/animated/cloudy-day-1.svg";
    } else if (data.weather[0].main === "Rain") {
        weatherIcon.src = "images/amcharts_weather_icons/animated/rainy-4.svg";
    } else if (data.weather[0].main === "Snow") {
        weatherIcon.src = "images/amcharts_weather_icons/animated/snow.svg";
    } else if (data.weather[0].main === "Drizzle") {
        weatherIcon.src = "images/amcharts_weather_icons/animated/drizzle.svg";
    } else {
        weatherIcon.src = "images/amcharts_weather_icons/animated/sunny.svg";
    }
}


searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});


const darkToggle = document.getElementById("darkToggle");

darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
