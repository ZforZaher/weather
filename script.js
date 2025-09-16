let locInput = document.getElementById('locInput'); 
let locBtn = document.getElementById('locBtn');
// today
let todayDate = document.getElementById('todayDate');
let todayMonth = document.getElementById('todayMonth');
let todayIcon = document.querySelector(".today .temp img");
let cityLocation = document.getElementById('location');
let todayTemperature = document.getElementById('todayTemperature');
let todayStatue = document.getElementById('todayStatue');
let todayCustom = document.getElementById('todayCustom');
let humidity = document.getElementById('humidity');
let wind = document.getElementById('wind');
let direction = document.getElementById('direction');
//tommorow
let tomTemph = document.getElementById("Htemperature");
let tomTempl = document.getElementById("Ltemperature");
let tomCustom = document.getElementById('tomCustom');
let tomIcon =  document.querySelector('.tomr .content img');
// after tommorow
let aftomTemph = document.getElementById("afHtemperature");
let aftomTempl = document.getElementById("afLtemperature");
let aftomCustom = document.getElementById('aftomCustom');
let aftomIcon =  document.querySelector('.after-tomr .content img');

// set cairo weather as the default
getWeather("cairo");
// get the city from the user
let city;
locInput.addEventListener('input', function(){
    let city = locInput.value;
    console.log(city); 
    getWeather(city);
})

// activate api, search city weather details
async function getWeather(city){
    try{
        let weatherReq = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=21fed73c0f4741ebb7971501251509&q=${city}&days=3`);
        let weatherDetails = await weatherReq.json();
        showWeather(weatherDetails);
        updateDateInfo();
    }catch(error){
        console('City not found');
    }
}


// showing weather of the city
function showWeather(weatherDetails){
    // today
    cityLocation.textContent = weatherDetails.location.name;
    todayTemperature.innerHTML = `${weatherDetails.current.temp_c}<sup>o</sup>C`;
    todayCustom.textContent = weatherDetails.current.condition.text;
    todayIcon.src = weatherDetails.current.condition.icon;
    humidity.innerText = ` ${weatherDetails.current.humidity}%`;
    wind.innerText = ` ${weatherDetails.current.wind_kph}km/h`;
    direction.innerText = ` ${weatherDetails.current.wind_dir}`;
    // tommorow
    var tomorrow = weatherDetails.forecast.forecastday[1];
    tomIcon.src = tomorrow.day.condition.icon;
    tomTemph.innerHTML = `${tomorrow.day.maxtemp_c}<sup>o</sup>C`;
    tomTempl.innerHTML = `${tomorrow.day.mintemp_c}<sup>o</sup>`;
    tomCustom.textContent = tomorrow.day.condition.text;
    // after tommorow
    var afterTomorrow = weatherDetails.forecast.forecastday[2];
    aftomIcon.src = afterTomorrow.day.condition.icon;
    aftomTemph.innerHTML = `${afterTomorrow.day.maxtemp_c}<sup>o</sup>C`;
    aftomTempl.innerHTML = `${afterTomorrow.day.mintemp_c}<sup>o</sup>`;
    aftomCustom.textContent = afterTomorrow.day.condition.text;
}

// Function to update all date information
function updateDateInfo() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    // today date
    todayDate.innerText = days[now.getDay()];
    todayMonth.innerText = formatDate(now);
    
    // tomorrow date
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    document.querySelector('.tomr .header p').innerText = days[tomorrow.getDay()];
    
    // after tomorrow date
    const afterTomorrow = new Date(now);
    afterTomorrow.setDate(now.getDate() + 2);
    document.querySelector('.after-tomr .header p').innerText = days[afterTomorrow.getDay()];
}

// date format
function formatDate(date) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${date.getDate()} ${months[date.getMonth()]}`;
}

updateDateInfo();
