export type StormClassification =
  | 'thunderstorm'
  | 'tornado'
  | 'hail'
  | 'squall'
  | 'hurricane'
  | 'other';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface WeatherSnapshot {
  temperature: number;
  windSpeed: number;
  windDirection: number;
  precipitation: number;
  humidity: number;
  pressure: number;
  weatherCode: number;
  description: string;
}

export interface CurrentWeather {
  location: Coordinates;
  fetchedAt: string;
  current: WeatherSnapshot;
  forecast?: DailyForecast[];
}

export interface DailyForecast {
  date: string;
  tempMax: number;
  tempMin: number;
  precipitation: number;
  windSpeedMax: number;
  weatherCode: number;
}

export interface StormRecord {
  id: string;
  photoUri: string;
  stormType: StormClassification;
  notes: string;
  weatherConditions: WeatherSnapshot;
  location: Coordinates;
  capturedAt: string;
  syncedToCloud?: boolean;
}

export type WeatherFetchResult =
  | { status: 'success'; data: CurrentWeather }
  | { status: 'not_found' }
  | { status: 'error'; message: string };
