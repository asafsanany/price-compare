import Constants from 'expo-constants';

const API_PORT = 3000;

// In development, the phone loads the app from your computer's Expo dev server,
// so the API runs on that same computer: reuse its address (e.g. 192.168.1.20:8081).
// Not usable with `expo start --tunnel`, where the host is a public tunnel domain.
function devServerHost(): string | undefined {
  const host = Constants.expoConfig?.hostUri?.split(':')[0];
  if (!host || host.endsWith('.exp.direct')) return undefined;
  return host;
}

// EXPO_PUBLIC_API_URL in apps/mobile/.env overrides the automatic address.
const host = devServerHost();
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? (host ? `http://${host}:${API_PORT}` : `http://localhost:${API_PORT}`);
