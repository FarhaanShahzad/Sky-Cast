function toggleMode() {
  const app = document.getElementById("app");
  const btn = document.getElementById("modeBtn");

  if (app.classList.contains("bg-gray-900")) {
    app.classList.remove("bg-gray-900", "text-white");
    app.classList.add("bg-white", "text-black");
    btn.innerText = "Dark Mode";
  } else {
    app.classList.remove("bg-white", "text-black");
    app.classList.add("bg-gray-900", "text-white");
    btn.innerText = "Light Mode";
  }
}

// ⛅ Background Change Based on Weather
function changeBackground(weather) {
  const app = document.getElementById("app");

  if (weather.includes("rain")) {
    app.style.backgroundImage = "url('https://images.pexels.com/photos/2028885/pexels-photo-2028885.jpeg')";
  } else if (weather.includes("cloud")) {
    app.style.backgroundImage = "url('https://images.pexels.com/photos/414659/pexels-photo-414659.jpeg')";
  } else if (weather.includes("clear")) {
    app.style.backgroundImage = "url('https://images.pexels.com/photos/46160/field-clouds-sky-earth-46160.jpeg)";
  } else {
    app.style.backgroundImage = "";
  }

  app.style.backgroundSize = "cover";
  app.style.backgroundPosition = "center";
}

// 🔍 Search Weather
async function searchWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return alert("Enter a city name!");

  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("weatherBox").classList.add("hidden");

  await getWeather(city);
  await getForecast(city);

  document.getElementById("loader").classList.add("hidden");
}


async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.cod == "404") return alert("City not found!");

  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = data.main.temp + "°C";
  document.getElementById("desc").innerText = data.weather[0].description;
  document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  changeBackground(data.weather[0].description.toLowerCase());

  document.getElementById("weatherBox").classList.remove("hidden");
}

// 📅 5-Day Weather Forecast
async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  const res = await fetch(url);
  const data = await res.json();

  const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  document.getElementById("forecast").innerHTML = "";
  document.getElementById("forecastTitle").classList.remove("hidden");

  dailyData.forEach(day => {
    const date = new Date(day.dt * 1000).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });

    document.getElementById("forecast").innerHTML += `
      <div class="bg-gray-800 p-4 rounded-xl text-center">
        <p class="font-semibold">${date}</p>
        <img class="mx-auto w-12" src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" />
        <p class="text-xl font-bold">${day.main.temp}°C</p>
        <p class="capitalize">${day.weather[0].description}</p>
      </div>
    `;
  });
}
