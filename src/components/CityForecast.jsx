// The component receives the selected city as a prop.
// Use useEffect to simulate fetching the weather data for the selected city.
// Use useRef to scroll to the detailed weather section when a "View Details" button is clicked.

import React, { useState, useEffect, useRef} from 'react';
import { weatherData } from './WeatherData';


export default function CityForecast({selectedCity, onClearCity}) {
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const detailRef = useRef(null);

    useEffect(() => {
        if (!selectedCity) {
            setForecast(null);
            return;
        }

        setLoading(true);

        const timer = setTimeout(() => {
            const key = selectedCity.replace(" ", "");
            const data = weatherData[key];

            if (data) {
                setForecast(data);
            } else {
                setForecast({ error: true});
            }

        setLoading(false);
        }, 800);

        return () => clearTimeout(timer);

    }, [selectedCity]);

    function scrollToDetails() {
        detailRef.current.scrollIntoView({ behavior: "smooth"});
    }
    
    return (
    <div>
      <hr />

      {loading && <p>Loading forecast for {selectedCity}...</p>}

      {!loading && forecast?.error && (
        <p>Sorry, no data found for "{selectedCity}".</p>
      )}

      {!loading && forecast && !forecast.error && (
        <div>
          <h2>{selectedCity}</h2>
          <p>{forecast.summary}</p>

          <button onClick={scrollToDetails}>View Details</button>

          <div ref={detailRef}>
            <h3>Detailed Forecast</h3>
            <p>{forecast.details}</p>
          </div>
        </div>
      )}

      <button onClick={onClearCity}> Go Back</button>
    </div>
  )
};