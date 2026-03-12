const apikey = "02381e57415da953cd64b0ba5109d1cb"
const cityinput = document.getElementById("city-input")
const searchbtn = document.getElementById("search-btn")
const weatherresult = document.getElementById("weather-result")
const weathericon = document.getElementById("weather-icon")
const temperature = document.getElementById("temperature")
const humidity = document.getElementById("humidity")
const description = document.getElementById("description")

searchbtn.addEventListener('click', getweather) 
async function getweather(){
    const city = cityinput.value

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    try{``
        const response = await fetch(url)
        const data = await response.json()

        temperature.textContent = `Temperature: ${data.main.temperature}°C`
        humidity.textContent = `Humidity: ${data.main.humidity}%`
        description.textContent = data.weather[0].description
        weathericon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
        weatherresult.classList.remove("hidden")
    }
    catch(error){
        alert("city not found")
    }
}    