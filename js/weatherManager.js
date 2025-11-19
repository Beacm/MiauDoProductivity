// Weather Management with Open-Meteo API and OpenStreetMap Geocoding
let searchTimeout = null;
let currentSuggestions = [];

async function initializeWeather(windowId) {
    const weatherContainer = document.getElementById(`${windowId}-content`);
    
    weatherContainer.innerHTML = `
        <div class="weather-container">
            <div class="weather-search">
                <div class="search-input-container">
                    <input type="text" id="weather-search-input" placeholder="Buscar ciudad (ej: Madrid, Barcelona)..." class="weather-search-input" value="Madrid">
                    <button id="weather-search-btn" class="weather-search-btn">
                        <i class="fas fa-search"></i>
                    </button>
                </div>
                <div class="search-suggestions" id="search-suggestions"></div>
            </div>
            
            <div class="weather-content" id="weather-content">
                <div class="weather-loading" id="weather-loading" style="display: none;">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Cargando datos del clima...</p>
                </div>
                
                <div class="weather-error" id="weather-error" style="display: none;">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p id="error-message">Error cargando datos</p>
                </div>
                
                <div class="weather-data" id="weather-data">
                    <div class="weather-main">
                        <div class="weather-icon">
                            <i class="fas fa-sun" id="weather-icon"></i>
                        </div>
                        <div class="weather-temp-info">
                            <div class="temperature" id="temperature">--°C</div>
                            <div class="weather-condition" id="weather-condition">--</div>
                        </div>
                    </div>
                    
                    <div class="weather-description" id="weather-description"></div>
                    
                    <div class="weather-details">
                        <div class="weather-detail">
                            <i class="fas fa-tint"></i>
                            <span>Humedad</span>
                            <span id="humidity">--%</span>
                        </div>
                        <div class="weather-detail">
                            <i class="fas fa-wind"></i>
                            <span>Viento</span>
                            <span id="wind-speed">-- km/h</span>
                        </div>
                        <div class="weather-detail">
                            <i class="fas fa-thermometer-half"></i>
                            <span>Sensación</span>
                            <span id="feels-like">--°C</span>
                        </div>
                    </div>
                    
                    <div class="location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span id="location-name">Madrid, España</span>
                    </div>

                    <div class="weather-forecast" id="weather-forecast">
                        <div class="forecast-title">Pronóstico 4 días</div>
                        <div class="forecast-days" id="forecast-days"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Event listeners
    document.getElementById('weather-search-input').addEventListener('input', handleWeatherSearch);
    document.getElementById('weather-search-btn').addEventListener('click', performWeatherSearch);
    document.getElementById('weather-search-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performWeatherSearch();
        }
    });

    // Cargar clima por defecto (Madrid)
    loadWeatherByCoords(40.4168, -3.7038, "Madrid, España");
}

function handleWeatherSearch(e) {
    const query = e.target.value.trim();
    
    clearTimeout(searchTimeout);
    
    if (query.length < 2) {
        hideSuggestions();
        return;
    }
    
    searchTimeout = setTimeout(() => {
        searchCities(query);
    }, 500);
}

async function searchCities(query) {
    try {
        // Usar Nominatim (OpenStreetMap) para búsqueda de ciudades - GRATUITO
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=5&accept-language=es`
        );
        
        if (!response.ok) throw new Error('Error en la búsqueda');
        
        const cities = await response.json();
        showSuggestions(cities);
        
    } catch (error) {
        console.error('Error buscando ciudades:', error);
        hideSuggestions();
    }
}

function showSuggestions(cities) {
    const suggestionsContainer = document.getElementById('search-suggestions');
    currentSuggestions = cities;
    
    if (cities.length === 0) {
        suggestionsContainer.innerHTML = '<div class="suggestion-item">No se encontraron ciudades</div>';
    } else {
        suggestionsContainer.innerHTML = cities.map(city => {
            const displayName = city.display_name.split(',').slice(0, 2).join(',');
            return `
                <div class="suggestion-item" data-lat="${city.lat}" data-lon="${city.lon}" data-name="${displayName}">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <div class="suggestion-name">${displayName}</div>
                        <div class="suggestion-type">${city.type}</div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    suggestionsContainer.style.display = 'block';
    
    // Add event listeners to suggestions
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            const lat = this.getAttribute('data-lat');
            const lon = this.getAttribute('data-lon');
            const name = this.getAttribute('data-name');
            
            document.getElementById('weather-search-input').value = name;
            hideSuggestions();
            loadWeatherByCoords(lat, lon, name);
        });
    });
}

function hideSuggestions() {
    document.getElementById('search-suggestions').style.display = 'none';
}

async function performWeatherSearch() {
    const query = document.getElementById('weather-search-input').value.trim();
    if (query) {
        await searchAndLoadWeather(query);
        hideSuggestions();
    }
}

async function searchAndLoadWeather(query) {
    showLoading();
    hideError();
    
    try {
        // Buscar coordenadas con Nominatim
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=1&accept-language=es`
        );
        
        if (!response.ok) throw new Error('Error buscando la ciudad');
        
        const data = await response.json();
        
        if (data.length === 0) {
            throw new Error('Ciudad no encontrada. Intenta con otro nombre.');
        }
        
        const city = data[0];
        const displayName = city.display_name.split(',').slice(0, 2).join(',');
        
        // Cargar clima con las coordenadas
        await loadWeatherByCoords(city.lat, city.lon, displayName);
        
    } catch (error) {
        showError(error.message);
    }
}

async function loadWeatherByCoords(lat, lon, locationName) {
    showLoading();
    hideError();
    
    try {
        console.log('Cargando clima para:', lat, lon, locationName);
        
        // API de Open-Meteo - GRATUITA y sin API key
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`
        );
        
        if (!response.ok) {
            throw new Error('Error conectando con el servicio del clima');
        }
        
        const weatherData = await response.json();
        console.log('Datos del clima recibidos:', weatherData);
        
        if (!weatherData.current) {
            throw new Error('Datos del clima no disponibles para esta ubicación');
        }
        
        displayWeatherData(weatherData, locationName);
        
    } catch (error) {
        console.error('Error cargando clima:', error);
        showError(error.message);
    }
}

function displayWeatherData(data, locationName) {
    hideLoading();
    
    const current = data.current;
    const daily = data.daily;
    
    console.log('Mostrando datos:', current);
    
    const temperature = Math.round(current.temperature_2m);
    const feelsLike = Math.round(current.apparent_temperature);
    const humidity = current.relative_humidity_2m;
    const windSpeed = Math.round(current.wind_speed_10m);
    const weatherCode = current.weather_code;
    
    const weatherInfo = getWeatherInfo(weatherCode);
    
    // Actualizar la UI
    document.getElementById('temperature').textContent = `${temperature}°C`;
    document.getElementById('weather-condition').textContent = weatherInfo.condition;
    document.getElementById('weather-description').textContent = weatherInfo.description;
    document.getElementById('humidity').textContent = `${humidity}%`;
    document.getElementById('wind-speed').textContent = `${windSpeed} km/h`;
    document.getElementById('feels-like').textContent = `${feelsLike}°C`;
    document.getElementById('location-name').textContent = locationName;
    
    // Actualizar icono
    const iconElement = document.getElementById('weather-icon');
    iconElement.className = weatherInfo.icon;
    
    // Mostrar datos
    document.getElementById('weather-data').style.display = 'block';
    
    // Mostrar pronóstico si está disponible
    if (daily && daily.time) {
        displayForecast(daily);
    }
}

function displayForecast(daily) {
    const forecastContainer = document.getElementById('forecast-days');
    const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    
    forecastContainer.innerHTML = '';
    
    // Mostrar máximo 4 días de pronóstico
    const daysToShow = Math.min(4, daily.time.length);
    
    for (let i = 0; i < daysToShow; i++) {
        const date = new Date(daily.time[i]);
        const dayName = days[date.getDay()];
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);
        const weatherCode = daily.weather_code[i];
        const weatherInfo = getWeatherInfo(weatherCode);
        
        const forecastDay = document.createElement('div');
        forecastDay.className = 'forecast-day';
        forecastDay.innerHTML = `
            <div class="forecast-date">${dayName}</div>
            <div class="forecast-icon">
                <i class="${weatherInfo.icon}"></i>
            </div>
            <div class="forecast-temp">
                <span class="max-temp">${maxTemp}°</span>
                <span class="min-temp">${minTemp}°</span>
            </div>
        `;
        
        forecastContainer.appendChild(forecastDay);
    }
}

function getWeatherInfo(weatherCode) {
    // Mapeo de códigos de clima de Open-Meteo (WMO codes)
    const weatherMap = {
        // Clear
        0: { condition: 'Despejado', description: 'Cielo despejado', icon: 'fas fa-sun' },
        
        // Mainly clear, partly cloudy, and overcast
        1: { condition: 'Mayormente despejado', description: 'Mayormente despejado', icon: 'fas fa-sun' },
        2: { condition: 'Parcialmente nublado', description: 'Parcialmente nublado', icon: 'fas fa-cloud-sun' },
        3: { condition: 'Nublado', description: 'Nublado', icon: 'fas fa-cloud' },
        
        // Fog and depositing rime fog
        45: { condition: 'Niebla', description: 'Niebla', icon: 'fas fa-smog' },
        48: { condition: 'Niebla escarchada', description: 'Niebla escarchada', icon: 'fas fa-smog' },
        
        // Drizzle: Light, moderate, and dense intensity
        51: { condition: 'Llovizna', description: 'Llovizna ligera', icon: 'fas fa-cloud-rain' },
        53: { condition: 'Llovizna', description: 'Llovizna moderada', icon: 'fas fa-cloud-rain' },
        55: { condition: 'Llovizna', description: 'Llovizna intensa', icon: 'fas fa-cloud-rain' },
        
        // Freezing Drizzle: Light and dense intensity
        56: { condition: 'Llovizna helada', description: 'Llovizna helada ligera', icon: 'fas fa-cloud-rain' },
        57: { condition: 'Llovizna helada', description: 'Llovizna helada intensa', icon: 'fas fa-cloud-rain' },
        
        // Rain: Slight, moderate and heavy intensity
        61: { condition: 'Lluvia', description: 'Lluvia ligera', icon: 'fas fa-cloud-rain' },
        63: { condition: 'Lluvia', description: 'Lluvia moderada', icon: 'fas fa-cloud-rain' },
        65: { condition: 'Lluvia', description: 'Lluvia intensa', icon: 'fas fa-cloud-showers-heavy' },
        
        // Freezing Rain: Light and heavy intensity
        66: { condition: 'Lluvia helada', description: 'Lluvia helada ligera', icon: 'fas fa-cloud-rain' },
        67: { condition: 'Lluvia helada', description: 'Lluvia helada intensa', icon: 'fas fa-cloud-rain' },
        
        // Snow fall: Slight, moderate, and heavy intensity
        71: { condition: 'Nieve', description: 'Nieve ligera', icon: 'fas fa-snowflake' },
        73: { condition: 'Nieve', description: 'Nieve moderada', icon: 'fas fa-snowflake' },
        75: { condition: 'Nieve', description: 'Nieve intensa', icon: 'fas fa-snowflake' },
        
        // Snow grains
        77: { condition: 'Granizo', description: 'Granizo', icon: 'fas fa-snowflake' },
        
        // Rain showers: Slight, moderate, and violent
        80: { condition: 'Chubascos', description: 'Chubascos ligeros', icon: 'fas fa-cloud-rain' },
        81: { condition: 'Chubascos', description: 'Chubascos moderados', icon: 'fas fa-cloud-rain' },
        82: { condition: 'Chubascos', description: 'Chubascos intensos', icon: 'fas fa-cloud-showers-heavy' },
        
        // Snow showers slight and heavy
        85: { condition: 'Nieve', description: 'Nevadas ligeras', icon: 'fas fa-snowflake' },
        86: { condition: 'Nieve', description: 'Nevadas intensas', icon: 'fas fa-snowflake' },
        
        // Thunderstorm: Slight or moderate
        95: { condition: 'Tormenta', description: 'Tormenta eléctrica', icon: 'fas fa-bolt' },
        
        // Thunderstorm with slight and heavy hail
        96: { condition: 'Tormenta', description: 'Tormenta con granizo', icon: 'fas fa-bolt' },
        99: { condition: 'Tormenta', description: 'Tormenta con granizo intenso', icon: 'fas fa-bolt' }
    };
    
    return weatherMap[weatherCode] || { condition: 'Desconocido', description: 'Condición desconocida', icon: 'fas fa-question' };
}

function showLoading() {
    document.getElementById('weather-loading').style.display = 'flex';
    document.getElementById('weather-data').style.display = 'none';
    document.getElementById('weather-error').style.display = 'none';
}

function hideLoading() {
    document.getElementById('weather-loading').style.display = 'none';
}

function showError(message) {
    hideLoading();
    document.getElementById('weather-error').style.display = 'flex';
    document.getElementById('error-message').textContent = message;
    document.getElementById('weather-data').style.display = 'none';
}

function hideError() {
    document.getElementById('weather-error').style.display = 'none';
}

// Cerrar sugerencias al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('.weather-search')) {
        hideSuggestions();
    }
});