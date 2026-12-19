import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';
import { initializeDatabase } from './src/database/schema';

export default function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const initialize = async () => {
      try {
        await initializeDatabase();
        setReady(true);
      } catch (err) {
        setError('Unable to initialize local database.');
        console.error('Database initialization error:', err);
      }
    };

    initialize();
  }, []);

  if (!ready) {
    return (
      <View style={styles.loading}>
        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.loadingText}>
              Preparing your visits...
            </Text>
          </>
        )}
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar  barStyle="dark-content" />

      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F6FA',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
  },
  error: {
    color: '#DC2626',
    padding: 20,
    textAlign: 'center',
  },
});