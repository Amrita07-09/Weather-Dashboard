const SearchBtn = document.getElementById("SearchBtn")
const cityName = document.getElementById("cityName")
const APIKey = '6b3de4a13b14988635c58ab21cad6835'

async function fetchDataByCity(city){
    try{
        cityName.value = ""
    console.log("City Name : ",city);
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric`)
    let result = await response.json()
    console.log(result)
    if(result.message){
        document.getElementById('second').innerHTML = `<h1>${result.message}</h1>`
    }
    displayWeather(result)
    }catch(err){
        console.log(err.message)
    }
}

SearchBtn.addEventListener('click',()=>{
    fetchDataByCity(cityName.value)
})

function displayWeather({name,main,wind,weather}){
    div = `
    <div id="weatherInfo">
                <p id="temp">${main.temp}°C</p>
                <p>${weather[0].description}</p>
                <img src='https://openweathermap.org/img/w/${weather[0].icon}.png'>
                <p id="city">${name}</p>
                <div class="otherInfo">
                    <div class="wind">
                        <p>Wind</p>
                        <p>${wind.speed} m/s</p>
                    </div>
                    <div class="wind">
                        <p>Pressure<p>
                        <p>${main.pressure} hPa</p>
                    </div>
                    <div class="wind">
                        <p>Humidity</p>
                        <p>1${main.humidity}%</p>
                    </div>
                </div>
            </div>`
            document.getElementById("second").innerHTML = div
}

async function fetchDataByCoordinates(lat,long){
    try{
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${APIKey}&units=metric`)
    let result = await response.json()
    if(result.message){
        document.getElementById('second').innerHTML = `<h1>${result.message}</h1>`
    }
    displayWeather(result)
    }catch(err){
        console.log(err.message)
    }
}

document.getElementById("current").addEventListener("click",()=>{
    navigator.geolocation.getCurrentPosition((position)=>{
        let latitude = position.coords.latitude
        let longitude = position.coords.longitude
        fetchDataByCoordinates(latitude,longitude)
    })
})