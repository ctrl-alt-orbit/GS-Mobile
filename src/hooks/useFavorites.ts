import { useState, useEffect, useCallback } from 'react';
import { FavoriteCity } from '../types';
import { getFavorites, addFavorite, removeFavorite } from '../storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);

  const load = useCallback(async () => {
    const data = await getFavorites();
    setFavorites(data);
  }, []);

  useEffect(() => { load(); }, []);

  const add = useCallback(async (city: FavoriteCity) => {
    await addFavorite(city);
    await load();
  }, []);

  const remove = useCallback(async (id: string) => {
    await removeFavorite(id);
    await load();
  }, []);

  const toggle = useCallback(async (city: FavoriteCity) => {
    const exists = favorites.find(f => f.id === city.id);
    if (exists) await remove(city.id);
    else await add(city);
  }, [favorites]);

  const isFav = useCallback((id: string) => favorites.some(f => f.id === id), [favorites]);

  return { favorites, add, remove, toggle, isFav, reload: load };
}
