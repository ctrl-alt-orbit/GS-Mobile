import { useState, useCallback } from 'react';
import { WeatherData } from '../types';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherService';

export function useWeather() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadByCity = useCallback(async (city: string, unit: 'metric' | 'imperial' = 'metric') => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchWeatherByCity(city, unit);
      setData(result);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Cidade não encontrada');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadByCoords = useCallback(async (lat: number, lon: number, unit: 'metric' | 'imperial' = 'metric') => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchWeatherByCoords(lat, lon, unit);
      setData(result);
    } catch (e: any) {
      setError('Não foi possível carregar dados');
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, loadByCity, loadByCoords };
}
