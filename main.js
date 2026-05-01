let cityInput = document.getElementById("city_input"),
    searchBtn = document.getElementById("searchBtn"),
    api_key = "5ea883981aeb519ffb2b687538cc4806",
    currentWeatherCard = document.querySelectorAll('.weather-left.card')[0];


    function  getWeatherDetails(name, lat, lon, country, state){
        let FORECAST_API_URL ='https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${api_key}',
        WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}',
        days = [
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'saturday'
        ],
        months=[
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Step',
            'Oct',
            'Nov',
            'Dec'
        ];
        fetch(WEATHER_API_URL).then (res=> res.json()).then(data =>{
            let date = new Date();
            currentWeatherCard.innerHTML = `
             <div class="current-weather">
            <div class="details">
              <p>Now</p>
              <h2>${(data.main.temp-273.15).toFixed(2)}&deg;C</h2>
              <p>${data.weather[0].description}</P>
            </div>
            <div class="weather-icon">
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt"">
            </div>
          </div>
          <hr>
          <div class="card-footer">
            <p><i class="fa-light fa-calender"></i>${days[date.getDay()]},${data.getDate()},${months[date.getmonth()]}, ${date.getFullYear()}</p>
        
            <p><i class="fa-light fa-location-dot"></i>${name} ,${country}</p>
          </div>

            `;
        }).catch(()=>{
           alert('failed to fetch current weather');
        });
    }

    fetch(FORECAST_API_URL).then(res => res.json()).then(data=>{
        console.log(data)
    }).catch(()=>{
        alert('Failed to fetch weather forecast ')
    })

function getCitycoordinates() {
    let cityName = cityInput.value.trim();
    cityInput.value = '';

    if (!cityName) return;

    let GEOCODING_API_URL_ = `http://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${api_key}`;

    fetch(GEOCODING_API_URL_)
        .then(res => res.json())
        .then(data => {
           let {name, lat, lon, country, state} = data[0];
           getWeatherDetails(name, lat, lon, country, state);
        })
        .catch(() => {
            alert(`Failed to fetch coordinates of ${cityName}`);
        });
}

searchBtn.addEventListener('click', getCitycoordinates);     