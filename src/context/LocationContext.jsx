import React, { createContext, useState, useEffect } from 'react';

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const savedLocation = JSON.parse(localStorage.getItem('userLocation')) || { city: 'Mumbai', region: 'IN' };
  
  const [location, setLocation] = useState(savedLocation);
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    localStorage.setItem('userLocation', JSON.stringify(location));
  }, [location]);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        // Use a free, no-key reverse geocoding API
        const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
        const data = await response.json();
        
        const city = data.city || data.locality || data.principalSubdivision || "Unknown City";
        const region = data.countryCode || "IN";
        
        setLocation({ city, region });
      } catch (error) {
        console.error("Error detecting location:", error);
        alert("Could not detect your exact city. Please select manually.");
      } finally {
        setIsDetecting(false);
      }
    }, (error) => {
      console.error("Geolocation error:", error);
      alert("Location permission denied or unavailable.");
      setIsDetecting(false);
    });
  };

  return (
    <LocationContext.Provider value={{ location, setLocation, detectLocation, isDetecting }}>
      {children}
    </LocationContext.Provider>
  );
};
