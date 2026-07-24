export interface WeatherMetrics {
  temp: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  pressure: number;
  visibility: number;
  uvIndex: number;
  aqi: number;
  dewPoint: number;
  sunrise: string;
  sunset: string;
  moonPhase: string;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  pop: number;
  condition: string;
}

export interface DailyForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
  pop: number;
}

export interface LocationData {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  current: WeatherMetrics;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  aiSummary: string;
}