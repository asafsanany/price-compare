import { useCallback, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import type { HealthResponse } from '@price-compare/shared';
import { API_URL } from './src/config';

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const check = useCallback(() => {
    setHealth(null);
    setError(null);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    fetch(`${API_URL}/health`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          const body = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error ?? `HTTP ${res.status}`);
        }
        return res.json() as Promise<HealthResponse>;
      })
      .then(setHealth)
      .catch((e: unknown) =>
        setError(controller.signal.aborted ? 'timed out after 5s' : e instanceof Error ? e.message : String(e)),
      )
      .finally(() => clearTimeout(timeout));
  }, []);

  useEffect(check, [check]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Price Compare</Text>
      <Text>
        API: {health ? `${health.status} (${health.service})` : error ? `unreachable — ${error}` : 'checking…'}
      </Text>
      <Text style={styles.hint}>{API_URL}</Text>
      {error && <Button title="Retry" onPress={check} />}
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
    padding: 24,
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
