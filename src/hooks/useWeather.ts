import { useCallback, useState } from 'react';
import {
  FALLBACK_COORDINATES,
  getCurrentCoordinates,
} from '@/src/services/locationService';
import {
  fetchWeatherForLocation,
  getMockWeather,
} from '@/src/services/weatherService';
import { CurrentWeather } from '@/src/types';

type WeatherState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: CurrentWeather; isMock?: boolean }
  | { status: 'not_found' }
  | { status: 'error'; message: string };

export function useWeather() {
  const [state, setState] = useState<WeatherState>({ status: 'idle' });

  const refresh = useCallback(async (useMock = false) => {
    setState({ status: 'loading' });

    try {
      const coords = (await getCurrentCoordinates()) ?? (useMock ? FALLBACK_COORDINATES : null);

      if (!coords) {
        if (useMock) {
          setState({
            status: 'success',
            data: getMockWeather(FALLBACK_COORDINATES),
            isMock: true,
          });
          return;
        }
        setState({
          status: 'error',
          message:
            'Location unavailable. Enable GPS, use an emulator mock location, or tap "Use Demo Data".',
        });
        return;
      }

      const result = await fetchWeatherForLocation(coords);

      if (result.status === 'success') {
        setState({ status: 'success', data: result.data });
      } else if (result.status === 'not_found') {
        setState({ status: 'not_found' });
      } else if (useMock) {
        setState({ status: 'success', data: getMockWeather(coords), isMock: true });
      } else {
        setState({ status: 'error', message: result.message });
      }
    } catch {
      if (useMock) {
        setState({
          status: 'success',
          data: getMockWeather(FALLBACK_COORDINATES),
          isMock: true,
        });
      } else {
        setState({
          status: 'error',
          message: 'Could not load weather. Try again or use demo data.',
        });
      }
    }
  }, []);

  return { state, refresh };
}
