import Constants from 'expo-constants';
import { Platform } from 'react-native';

const API_PORT = 3000;

// In development, the phone loads the app from your computer's Expo dev server,
// so the API runs on that same computer: reuse its address (e.g. 192.168.1.20:8081).
// Not usable with `expo start --tunnel`, where the host is a public tunnel domain.
function devServerHost(): string | undefined {
  const host = Constants.expoConfig?.hostUri?.split(':')[0];
  if (!host || host.endsWith('.exp.direct')) return undefined;
  return host;
}

function isLocalhost(url: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(url);
}

function resolveApiUrl(): string {
  const configured = process.env.EXPO_PUBLIC_API_URL;
  const host = devServerHost();
  const fromDevServer = host ? `http://${host}:${API_PORT}` : undefined;

  // On a phone, localhost is the phone itself, never your computer.
  if (configured && !(Platform.OS !== 'web' && isLocalhost(configured) && fromDevServer)) {
    return configured;
  }
  return fromDevServer ?? `http://localhost:${API_PORT}`;
}

// EXPO_PUBLIC_API_URL in apps/mobile/.env overrides the automatic address.
export const API_URL = resolveApiUrl();
