// The component displays a list of cities and calls a function when a city is clicked.

import React from 'react';
import {CITIES} from './WeatherData';


export default function CityList({ onSelectCity }) {
  return (
    <div>
        <h2>Choose your city:</h2>
        {CITIES.map((city) => (
            <button key={city} onClick={() => onSelectCity(city)}>
                {/* onSelectCity function passes down from App that is called when city is clicked */}
                {city}
            </button>
        ))}
    </div>
  )
};
