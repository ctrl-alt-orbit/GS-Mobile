import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SettingsProvider } from './src/contexts/SettingsContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SettingsProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#050810" />
        <AppNavigator />
      </NavigationContainer>
    </SettingsProvider>
  );
}