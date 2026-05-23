import * as Location from 'expo-location';
import { Coordinates } from '@/src/types';

/** Default coords (Oklahoma City area) when GPS is unavailable — good for demo/emulator. */
export const FALLBACK_COORDINATES: Coordinates = {
  latitude: 35.4676,
  longitude: -97.5164,
};

export async function requestLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

function coordsFromPosition(position: Location.LocationObject): Coordinates {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}

export async function getCurrentCoordinates(): Promise<Coordinates | null> {
  try {
    const granted = await requestLocationPermission();
    if (!granted) return null;

    const servicesEnabled = await Location.hasServicesEnabledAsync();
    if (!servicesEnabled) return null;

    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      return coordsFromPosition(position);
    } catch {
      const lastKnown = await Location.getLastKnownPositionAsync();
      if (lastKnown) return coordsFromPosition(lastKnown);
      return null;
    }
  } catch {
    return null;
  }
}
