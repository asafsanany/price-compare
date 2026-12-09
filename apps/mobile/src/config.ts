import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Where the app sends API requests.
//
// 1. EXPO_PUBLIC_API_URL, if set (apps/mobile/.env). Required for release builds.
// 2. In development: the Expo dev server's /api path, which metro.config.js forwards
//    to the NestJS API on the same computer. The phone already reaches the dev server
//    to load the app, so this works on Wi-Fi and with `expo start --tunnel`.
function devServerApiUrl(): string | undefined {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return `${window.location.origin}/api`;
  }
  const hostUri = Constants.expoConfig?.hostUri; // e.g. 192.168.1.20:8081 or abc.exp.direct
  if (!hostUri) return undefined;
  const scheme = hostUri.endsWith('.exp.direct') ? 'https' : 'http';
  return `${scheme}://${hostUri}/api`;
}

export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? (__DEV__ ? devServerApiUrl() : undefined) ?? 'http://localhost:3000';
