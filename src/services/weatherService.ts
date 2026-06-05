import axios from 'axios';
import { WeatherData } from '../types';

const API_KEY = 'sem chave pra ela não ir pro github, mas ela ta no txt qualquer coisa'; // substituido pra não vazer a chave no github
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function fetchWeatherByCity(city: string, unit: 'metric' | 'imperial' = 'metric'): Promise<WeatherData> {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: { q: city, appid: API_KEY, units: unit, lang: 'pt_br' },
  });
  return parseWeather(res.data);
}

export async function fetchWeatherByCoords(lat: number, lon: number, unit: 'metric' | 'imperial' = 'metric'): Promise<WeatherData> {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: { lat, lon, appid: API_KEY, units: unit, lang: 'pt_br' },
  });
  return parseWeather(res.data);
}

export async function searchCities(query: string): Promise<{ city: string; country: string; lat: number; lon: number }[]> {
  const res = await axios.get(`https://api.openweathermap.org/geo/1.0/direct`, {
    params: { q: query, limit: 5, appid: API_KEY },
  });
  return res.data.map((item: any) => ({
    city: item.name,
    country: item.country,
    lat: item.lat,
    lon: item.lon,
  }));
}

function parseWeather(data: any): WeatherData {
  return {
    city: data.name,
    country: data.sys.country,
    temp: Math.round(data.main.temp),
    feels_like: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    wind_speed: data.wind.speed,
    visibility: data.visibility,
    pressure: data.main.pressure,
    lat: data.coord.lat,
    lon: data.coord.lon,
  };
}
