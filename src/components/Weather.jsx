// import React, { useEffect } from 'react'
import './Weather.css'
import searchIcon from '../assets/search.png'
import clearIcon from '../assets/clear.png'
// import cloudIcon from '../assets/cloud.png'
// import drizzleIcon from '../assets/drizzle.png'
// import rainIcon from '../assets/rain.png'
// import snowIcon from '../assets/snow.png'
import windIcon from '../assets/wind.png'
import humidityIcon from '../assets/humidity.png'


const Weather = () => {


    // const search = async (city) => {
    //     try {
    //         const url = `http://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=Lagos&aqi=no`;
        
    //         const response = await fetch(url);
    //         const data = await response.json();
    //         console.log(data);
    //     } catch (error) {

    //     }
    // };

    // useEffect(()=>{
    //     search("Lagos")
    // },[])

  return (
    <div className='weather'>
        <div className='search-bar'>
            <input type="text" placeholder='Search' />
            <img src={searchIcon} alt="search-icon" />
        </div>
        <img src={clearIcon} alt="" className='weather-icon' />
        <p className='temp'>16°C</p>
        <p className='location'>Lagos</p>
        <div className='weather-data'>
            <div className='col'>
                <img src={humidityIcon} alt="" />
                <div>
                    <p>91 %</p>
                    <span>Humidity</span>
                </div>
            </div>
            <div className='col'>
                <img src={windIcon} alt="" />
                <div>
                    <p>3.6 Km/hr</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Weather