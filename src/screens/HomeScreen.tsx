import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TextInput, TouchableOpacity, ActivityIndicator, Alert,
} from 'react-native';
import { useWeather } from '../hooks/useWeather';
import { useFavorites } from '../hooks/useFavorites';
import { useSettings } from '../contexts/SettingsContext';
import { WeatherCard } from '../components/WeatherCard';
import { colors, spacing, radius, fontSize } from '../theme';
import { FavoriteCity } from '../types';

export function HomeScreen() {
  const { settings } = useSettings();
  const { data, loading, error, loadByCity } = useWeather();
  const { isFav, toggle } = useFavorites();
  const [query, setQuery] = useState('');

  useEffect(() => {
    loadByCity(settings.defaultCity, settings.unit);
  }, [settings.defaultCity, settings.unit]);

  function handleSearch() {
    if (!query.trim()) return;
    loadByCity(query.trim(), settings.unit);
    setQuery('');
  }

  async function handleFavoriteToggle() {
    if (!data) return;
    const city: FavoriteCity = {
      id: `${data.lat}-${data.lon}`,
      city: data.city,
      country: data.country,
      lat: data.lat,
      lon: data.lon,
      addedAt: Date.now(),
    };
    await toggle(city);
  }

  const favId = data ? `${data.lat}-${data.lon}` : '';
  const isCurrentFav = isFav(favId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.label}>K-0 WEATHER</Text>
          <Text style={styles.title}>Monitor Orbital</Text>
        </View>
        <View style={styles.dot} />
      </View>

      {/* Search */}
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
          <Text style={styles.searchBtnText}>→</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {loading && (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} size="large" />
          <Text style={styles.loadingText}>Consultando satélites...</Text>
        </View>
      )}

      {error && !loading && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>⚠ {error}</Text>
        </View>
      )}

      {data && !loading && (
        <>
          <WeatherCard data={data} unit={settings.unit} />

          <TouchableOpacity
            style={[styles.favBtn, isCurrentFav && styles.favBtnActive]}
            onPress={handleFavoriteToggle}
          >
            <Text style={styles.favBtnText}>
              {isCurrentFav ? '★ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
            </Text>
          </TouchableOpacity>

          {/* Contexto espacial */}
          <View style={styles.spaceBox}>
            <Text style={styles.spaceTitle}>CONTEXTO ORBITAL</Text>
            <Text style={styles.spaceText}>
              Coordenadas: {data.lat.toFixed(4)}°, {data.lon.toFixed(4)}°
            </Text>
            <Text style={styles.spaceText}>
              Satélites LEO passam a aprox. 550 km de altitude sobre esta região.
              Condições atmosféricas locais afetam drag orbital de satélites em órbita baixa.
            </Text>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  label: { fontSize: fontSize.xs, color: colors.accent, letterSpacing: 3, fontWeight: '700' },
  title: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.textPrimary, marginTop: 2 },
  dot: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: colors.accent,
    shadowColor: colors.accent, shadowOpacity: 0.8, shadowRadius: 6,
  },
  searchRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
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
  center: { alignItems: 'center', paddingVertical: spacing.xxl },
  loadingText: { color: colors.textSecondary, marginTop: spacing.sm, fontSize: fontSize.sm },
  errorBox: {
    backgroundColor: '#1a0a0a', borderRadius: radius.md,
    padding: spacing.md, borderWidth: 1, borderColor: colors.danger,
  },
  errorText: { color: colors.danger, fontSize: fontSize.sm },
  favBtn: {
    marginTop: spacing.md, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border,
    padding: spacing.md, alignItems: 'center',
  },
  favBtnActive: { borderColor: colors.accent, backgroundColor: colors.accentGlow },
  favBtnText: { color: colors.textSecondary, fontSize: fontSize.sm },
  spaceBox: {
    marginTop: spacing.md, backgroundColor: colors.bgSurface,
    borderRadius: radius.md, padding: spacing.md,
    borderLeftWidth: 3, borderLeftColor: colors.accentSecondary,
  },
  spaceTitle: { fontSize: fontSize.xs, color: colors.accentSecondary, letterSpacing: 2, fontWeight: '700', marginBottom: spacing.xs },
  spaceText: { fontSize: fontSize.sm, color: colors.textMuted, lineHeight: 20, marginTop: 4 },
});
