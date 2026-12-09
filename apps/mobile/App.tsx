import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import type { HealthResponse } from '@price-compare/shared';
import { API_URL } from './src/config';

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json() as Promise<HealthResponse>)
      .then(setHealth)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Price Compare</Text>
      <Text>
        API: {health ? `${health.status} (${health.service})` : error ? `unreachable — ${error}` : 'checking…'}
      </Text>
      <Text style={styles.hint}>{API_URL}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  hint: {
    color: '#888',
    fontSize: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
});
