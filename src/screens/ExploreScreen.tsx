import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TextInput, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { searchCities } from '../services/weatherService';
import { useFavorites } from '../hooks/useFavorites';
import { useSettings } from '../contexts/SettingsContext';
import { useWeather } from '../hooks/useWeather';
import { WeatherCard } from '../components/WeatherCard';
import { colors, spacing, radius, fontSize } from '../theme';
import { FavoriteCity } from '../types';

interface CityResult {
  city: string;
  country: string;
  lat: number;
  lon: number;
}

const SUGGESTED = [
  { city: 'São Paulo', country: 'BR', lat: -23.55, lon: -46.63 },
  { city: 'Cape Canaveral', country: 'US', lat: 28.39, lon: -80.60 },
  { city: 'Baikonur', country: 'KZ', lat: 45.97, lon: 63.30 },
  { city: 'Kourou', country: 'GF', lat: 5.16, lon: -52.65 },
  { city: 'Vandenberg', country: 'US', lat: 34.74, lon: -120.57 },
  { city: 'Tanegashima', country: 'JP', lat: 30.39, lon: 130.97 },
];

export function ExploreScreen() {
  const { settings } = useSettings();
  const { isFav, toggle } = useFavorites();
  const { data, loading: weatherLoading, loadByCoords } = useWeather();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState<CityResult | null>(null);

  async function handleSearch() {
    if (!query.trim()) return;
    setSearching(true);
    try {
      const res = await searchCities(query.trim());
      setResults(res);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  }

  async function handleSelect(item: CityResult) {
    setSelected(item);
    setResults([]);
    setQuery('');
    await loadByCoords(item.lat, item.lon, settings.unit);
  }

  async function handleFavToggle() {
    if (!selected) return;
    const fav: FavoriteCity = {
      id: `${selected.lat}-${selected.lon}`,
      city: selected.city,
      country: selected.country,
      lat: selected.lat,
      lon: selected.lon,
      addedAt: Date.now(),
    };
    await toggle(fav);
  }

  const favId = selected ? `${selected.lat}-${selected.lon}` : '';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>EXPLORAR</Text>
      <Text style={styles.title}>Base de Lançamentos</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Buscar cidade..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
          {searching
            ? <ActivityIndicator color={colors.bg} size="small" />
            : <Text style={styles.searchBtnText}>→</Text>}
        </TouchableOpacity>
      </View>

      {/* Search results dropdown */}
      {results.length > 0 && (
        <View style={styles.dropdown}>
          {results.map((r, i) => (
            <TouchableOpacity key={i} style={styles.dropdownItem} onPress={() => handleSelect(r)}>
              <Text style={styles.dropdownText}>{r.city}, {r.country}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Weather result */}
      {weatherLoading && (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      )}

      {data && selected && !weatherLoading && (
        <View style={{ marginBottom: spacing.md }}>
          <WeatherCard data={data} unit={settings.unit} />
          <TouchableOpacity
            style={[styles.favBtn, isFav(favId) && styles.favBtnActive]}
            onPress={handleFavToggle}
          >
            <Text style={styles.favBtnText}>
              {isFav(favId) ? '★ Salvo' : '☆ Favoritar'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Suggested launch sites */}
      {!selected && (
        <>
          <Text style={styles.sectionTitle}>Bases de Lançamento</Text>
          <FlatList
            data={SUGGESTED}
            keyExtractor={(item) => `${item.lat}-${item.lon}`}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.cityItem} onPress={() => handleSelect(item)}>
                <View>
                  <Text style={styles.cityName}>{item.city}</Text>
                  <Text style={styles.cityCountry}>{item.country}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingBottom: spacing.xxl }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  label: { fontSize: fontSize.xs, color: colors.accent, letterSpacing: 3, fontWeight: '700' },
  title: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.textPrimary, marginTop: 2, marginBottom: spacing.lg },
  searchRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  input: {
    flex: 1, backgroundColor: colors.bgCard,
    borderRadius: radius.md, paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm, color: colors.textPrimary,
    borderWidth: 1, borderColor: colors.border, fontSize: fontSize.md,
  },
  searchBtn: {
    backgroundColor: colors.accent, borderRadius: radius.md,
    paddingHorizontal: spacing.md, justifyContent: 'center',
  },
  searchBtnText: { fontSize: fontSize.lg, color: colors.bg, fontWeight: '800' },
  dropdown: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm,
  },
  dropdownItem: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  dropdownText: { color: colors.textPrimary, fontSize: fontSize.md },
  center: { paddingVertical: spacing.xl, alignItems: 'center' },
  favBtn: {
    marginTop: spacing.sm, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    padding: spacing.sm, alignItems: 'center',
  },
  favBtnActive: { borderColor: colors.accent, backgroundColor: colors.accentGlow },
  favBtnText: { color: colors.textSecondary, fontSize: fontSize.sm },
  sectionTitle: {
    fontSize: fontSize.sm, color: colors.textMuted,
    letterSpacing: 2, fontWeight: '700', marginBottom: spacing.sm,
  },
  cityItem: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: colors.bgCard,
    borderRadius: radius.md, padding: spacing.md,
    marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border,
  },
  cityName: { fontSize: fontSize.md, color: colors.textPrimary, fontWeight: '600' },
  cityCountry: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  chevron: { fontSize: fontSize.xl, color: colors.accent },
});
