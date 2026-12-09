// Set EXPO_PUBLIC_API_URL in apps/mobile/.env to reach the API from a device.
// On a physical phone, use your computer's LAN IP (e.g. http://192.168.1.20:3000);
// the Android emulator reaches the host at http://10.0.2.2:3000.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';
