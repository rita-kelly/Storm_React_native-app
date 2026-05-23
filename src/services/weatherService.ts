import {
  Coordinates,
  CurrentWeather,
  DailyForecast,
  WeatherFetchResult,
  WeatherSnapshot,
} from '@/src/types';
import { weatherCodeToDescription } from '@/src/utils/weatherCodes';

const OPEN_METEO_BASE = 'https://api.open-meteo.com/v1/forecast';

interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  current?: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    surface_pressure: number;
  };
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    wind_speed_10m_max: number[];
    weather_code: number[];
  };
}

function mapCurrent(data: OpenMeteoResponse): WeatherSnapshot | null {
  const c = data.current;
  if (!c) return null;

  return {
    temperature: c.temperature_2m,
    windSpeed: c.wind_speed_10m,
    windDirection: c.wind_direction_10m,
    precipitation: c.precipitation,
    humidity: c.relative_humidity_2m,
    pressure: c.surface_pressure,
    weatherCode: c.weather_code,
    description: weatherCodeToDescription(c.weather_code),
  };
}

function mapForecast(data: OpenMeteoResponse): DailyForecast[] {
  const d = data.daily;
  if (!d?.time?.length) return [];

  return d.time.slice(0, 7).map((date, i) => ({
    date,
    tempMax: d.temperature_2m_max[i],
    tempMin: d.temperature_2m_min[i],
    precipitation: d.precipitation_sum[i],
    windSpeedMax: d.wind_speed_10m_max[i],
    weatherCode: d.weather_code[i],
  }));
}

export async function fetchWeatherForLocation(
  coords: Coordinates
): Promise<WeatherFetchResult> {
  const params = new URLSearchParams({
    latitude: String(coords.latitude),
    longitude: String(coords.longitude),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'surface_pressure',
    ].join(','),
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'wind_speed_10m_max',
      'weather_code',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const url = `${OPEN_METEO_BASE}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) return { status: 'not_found' };
      return { status: 'error', message: `Weather API returned ${response.status}` };
    }

    const data = (await response.json()) as OpenMeteoResponse;
    const current = mapCurrent(data);
    if (!current) return { status: 'not_found' };

    const weather: CurrentWeather = {
      location: {
        latitude: data.latitude,
        longitude: data.longitude,
      },
      fetchedAt: data.current?.time ?? new Date().toISOString(),
      current,
      forecast: mapForecast(data),
    };

    return { status: 'success', data: weather };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch weather';
    return { status: 'error', message };
  }
}

/** Offline / test fallback when network or location is unavailable. */
export function getMockWeather(coords: Coordinates): CurrentWeather {
  return {
    location: coords,
    fetchedAt: new Date().toISOString(),
    current: {
      temperature: 22.5,
      windSpeed: 18.3,
      windDirection: 245,
      precipitation: 4.2,
      humidity: 78,
      pressure: 1008.5,
      weatherCode: 95,
      description: 'Thunderstorm (mock)',
    },
    forecast: [
      {
        date: new Date().toISOString().slice(0, 10),
        tempMax: 26,
        tempMin: 18,
        precipitation: 12,
        windSpeedMax: 32,
        weatherCode: 95,
      },
    ],
  };
}
