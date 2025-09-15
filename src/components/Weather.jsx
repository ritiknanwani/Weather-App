// import React from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
import humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind.png'
import { useEffect, useRef, useState } from 'react'


export const Weather = () => {
const apiKey = import.meta.env.VITE_APP_ID;
const [weatherData,setWeatherData]=useState(null);
const inputRef = useRef();


const search = async(defaultCity)=>{
  const city =  defaultCity || inputRef.current.value  ;
  if(!city) return;
try{
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&units=metric&appid=${apiKey}`
    let response = await fetch(url);
    let data = await response.json();
    // handle invalid city
    if(data.cod !== 200){
      url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
      response = await fetch(url);
      data = await response.json();
    }
    if(data.cod !== 200){
      alert(data.message);
      inputRef.current.value = ""; // input clear on error
      return;
    }
    setWeatherData({
      humidity : data.main.humidity,
      windSpeed : data.wind.speed,
      temperature : Math.floor(data.main.temp),
      location : data.name,
      icon : `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
      main : data.weather[0].main,
      description : data.weather[0].description,
      pressure : (data.main.pressure/1013.25).toFixed(2),
  });
  inputRef.current.value = ""; // input clear on success 
  }
  catch(error){
    alert("Error Fetching  weather Data :",error)
    inputRef.current.value = ""; //clear an error
} 
}



useEffect(()=>{
  search("Delhi")

},[])
 function handleKeydown(e){
if(e.key === "Enter"){
  search();
}
 }



  return (
    <>
    <div className="weather">
        <div className="search-bar">
            <input type="text" placeholder='search' ref={inputRef} onKeyDown={handleKeydown} />
            <img src={search_icon} alt="search icon" onClick={search} />
        </div>
        {weatherData && weatherData.icon && (

        <img src= {weatherData.icon}
         alt="weather icon" 
         className='weather-icon'
         onError={(e)=>{e.target.onerror = null; e.target.src = clear_icon}} />
        )}
        {weatherData &&(
          <>
        <p className='temperature'>{weatherData.temperature}°C</p>
        <p className='location'>{weatherData.location}</p>
        <div className="weather-data">
          <div className="col">
            <img src={humidity_icon} alt="humidity-icon" />
            <div>
              <p>{weatherData.humidity} %</p>
              <span>Humidity</span>
            </div>
            
          </div>

          <div className="col">
            <img src={wind_icon} alt="wind-icon" />
            <div>
              <p>{weatherData.windSpeed} km/hr</p>
              <span>Wind Speed</span>
            </div>
             </div>

             <div className="col">
            
            <div>
              <p>Main :- {weatherData.main} </p>
              <p>Description :- {weatherData.description} </p>
              <p>Atmospheric pressure :-{weatherData.pressure}atm</p>
              
            </div>
             </div>
        </div>
        </>
        )}
    </div>
    </>
  )
}
