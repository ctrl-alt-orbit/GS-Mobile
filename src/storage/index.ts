import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavoriteCity, AppSettings } from '../types';

const KEYS = {
  FAVORITES: '@k0:favorites',
  SETTINGS: '@k0:settings',
};

// --- Favorites ---
export async function getFavorites(): Promise<FavoriteCity[]> {
  const raw = await AsyncStorage.getItem(KEYS.FAVORITES);
  return raw ? JSON.parse(raw) : [];
}

export async function addFavorite(city: FavoriteCity): Promise<void> {
  const current = await getFavorites();
  const exists = current.find(c => c.id === city.id);
  if (exists) return;
  await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify([...current, city]));
}

export async function removeFavorite(id: string): Promise<void> {
  const current = await getFavorites();
  await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(current.filter(c => c.id !== id)));
}

export async function isFavorite(id: string): Promise<boolean> {
  const current = await getFavorites();
  return current.some(c => c.id === id);
}

// --- Settings ---
const DEFAULT_SETTINGS: AppSettings = {
  darkMode: true,
  unit: 'metric',
  defaultCity: 'São Paulo',
};

export async function getSettings(): Promise<AppSettings> {
  const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
  return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
}

export async function saveSettings(settings: Partial<AppSettings>): Promise<void> {
  const current = await getSettings();
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify({ ...current, ...settings }));
}
