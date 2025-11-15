// Replace with your OpenWeatherMap API key
const API_KEY = '2d9fca73beb3b98b6d9a8cacdcafd7f4';
//const apikey = "2d9fca73beb3b98b6d9a8cacdcafd7f4";
//const api="http://api.openweathermap.org/data/2.5/weather?q=delhi&appid=${apiKey}&units=metric"

const elements = {
    cityInput: document.getElementById('cityInput'),
    searchBtn: document.getElementById('searchBtn'),
    geoBtn: document.getElementById('geoBtn'),
    weatherPanel: document.getElementById('weatherPanel'),
    cityName: document.getElementById('cityName'),
    weatherDesc: document.getElementById('weatherDesc'),
    temp: document.getElementById('temp'),
    feelsLike: document.getElementById('feelsLike'),
    humidity: document.getElementById('humidity'),
    wind: document.getElementById('wind'),
    weatherIcon: document.getElementById('weatherIcon')
};

async function fetchWeatherByCity(city){
    try{
        const resp = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
        if(!resp.ok) throw new Error('City not found');
        const data = await resp.json();
        renderWeather(data);
    }catch(err){
        alert(err.message);
        }
}

async function fetchWeatherByCoords(lat, lon){
    try{
        const resp = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        if(!resp.ok) throw new Error('Unable to fetch weather');
        const data = await resp.json();
        renderWeather(data);
    }catch(err){
        alert(err.message);
    }
}

function renderWeather(data){
    const name = data.name + (data.sys && data.sys.country ? (', ' + data.sys.country) : '');
    const desc = data.weather && data.weather[0] ? capitalize(data.weather[0].description) : '';
    const icon = data.weather && data.weather[0] ? data.weather[0].icon : '';


    elements.cityName.textContent = name;
    elements.weatherDesc.textContent = desc;
    elements.temp.textContent = Math.round(data.main.temp) + '°C';
    elements.feelsLike.textContent = 'Feels like ' + Math.round(data.main.feels_like) + '°C';
    elements.humidity.textContent = data.main.humidity + '%';
    elements.wind.textContent = (data.wind.speed || 0) + ' m/s';
    elements.weatherIcon.src = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : '';
    elements.weatherIcon.alt = desc;


    elements.weatherPanel.classList.remove('hidden');
}

function capitalize(s){
    if(!s) return '';
    return s.split(' ').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

// events
elements.searchBtn.addEventListener('click', () => {
    const city = elements.cityInput.value.trim();
    if(!city) return alert('Please enter a city name');
    fetchWeatherByCity(city);
});

elements.cityInput.addEventListener('keyup', (e) => {
    if(e.key === 'Enter') elements.searchBtn.click();
});

elements.geoBtn.addEventListener('click', () => {
    if(!navigator.geolocation){
        return alert('Geolocation is not supported by your browser');
}
navigator.geolocation.getCurrentPosition((pos) => {
    fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
}, (err) => {
    alert('Unable to retrieve location: ' + err.message);
    });
});

// default city: Kolkata
fetchWeatherByCity('Kolkata');