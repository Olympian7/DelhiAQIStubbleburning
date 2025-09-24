export const aqiData = {
  aqi: '451',
  level: 'Severe',
  status: 'error' as 'error' | 'warning' | 'success',
  pm25: '350.5 µg/m³',
  pm10: '430.2 µg/m³',
  majorPollutants: 'PM2.5, PM10',
};

export const stubbleBurningData = {
  punjabIncidents: 1205,
  haryanaIncidents: 450,
  totalIncidents: 1655,
  reportDate: new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }),
};

export const combinedDataString = `
Stubble Burning Incidents (as of ${stubbleBurningData.reportDate}):
- Punjab: ${stubbleBurningData.punjabIncidents}
- Haryana: ${stubbleBurningData.haryanaIncidents}
- Total: ${stubbleBurningData.totalIncidents}

Delhi AQI Data (Current):
- AQI: ${aqiData.aqi} (${aqiData.level})
- PM2.5: ${aqiData.pm25}
- PM10: ${aqiData.pm10}
- Major Pollutants: ${aqiData.majorPollutants}
`;
