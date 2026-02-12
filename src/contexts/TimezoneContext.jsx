import React, { createContext, useContext, useState, useEffect } from 'react';

const TimezoneContext = createContext(null);

export const TimezoneProvider = ({ children }) => {
  const [timezone, setTimezone] = useState(() => {
    return localStorage.getItem('timezone') || Intl.DateTimeFormat().resolvedOptions().timeZone;
  });

  useEffect(() => {
    localStorage.setItem('timezone', timezone);
  }, [timezone]);

  const value = {
    timezone,
    setTimezone,
  };

  return (
    <TimezoneContext.Provider value={value}>
      {children}
    </TimezoneContext.Provider>
  );
};

export const useTimezone = () => {
  const context = useContext(TimezoneContext);
  if (!context) {
    throw new Error('useTimezone must be used within a TimezoneProvider');
  }
  return context;
};

export default TimezoneContext;

