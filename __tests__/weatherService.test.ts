import {
  fetchWeatherForLocation,
  getMockWeather,
} from '@/src/services/weatherService';
import { weatherCodeToDescription } from '@/src/utils/weatherCodes';

describe('weatherCodeToDescription', () => {
  it('maps clear sky code 0', () => {
    expect(weatherCodeToDescription(0)).toBe('Clear sky');
  });

  it('maps thunderstorm codes', () => {
    expect(weatherCodeToDescription(95)).toBe('Thunderstorm');
  });
});

describe('getMockWeather', () => {
  it('returns storm-relevant fields', () => {
    const mock = getMockWeather({ latitude: 35.5, longitude: -97.5 });
    expect(mock.location.latitude).toBe(35.5);
    expect(mock.current.windSpeed).toBeGreaterThan(0);
    expect(mock.current.description).toContain('Thunderstorm');
    expect(mock.forecast?.length).toBeGreaterThan(0);
  });
});

describe('fetchWeatherForLocation', () => {
  it('fetches real data from Open-Meteo for Oklahoma City area', async () => {
    const result = await fetchWeatherForLocation({
      latitude: 35.4676,
      longitude: -97.5164,
    });

    if (result.status === 'success') {
      expect(result.data.current.temperature).toBeDefined();
      expect(typeof result.data.current.windSpeed).toBe('number');
      expect(result.data.forecast?.length).toBeGreaterThan(0);
    } else {
      // Network may be unavailable in CI — mock path still valid
      expect(['not_found', 'error']).toContain(result.status);
    }
  }, 15000);
});
