//The main component should manage which city is selected and pass data to children.

import React, { useState } from 'react';
import './App.css';
import CityForecast from './components/CityForecast';
import CityList from './components/CityList';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  
  return (
    <div>
      <h1>Weather App by City</h1>

      <CityList onSelectCity={setSelectedCity} />

      <CityForecast
        selectedCity={selectedCity}
        onClearCity={() => setSelectedCity(null)}
      />
    </div>
  );
};