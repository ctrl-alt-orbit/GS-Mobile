export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feels_like: number;
  humidity: number;
  description: string;
  icon: string;
  wind_speed: number;
  visibility: number;
  pressure: number;
  lat: number;
  lon: number;
}

export interface FavoriteCity {
  id: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  addedAt: number;
}

export interface AppSettings {
  darkMode: boolean;
  unit: 'metric' | 'imperial';
  defaultCity: string;
}

export type RootTabParamList = {
  Home: undefined;
  Explore: undefined;
  Favorites: undefined;
  Settings: undefined;
};
