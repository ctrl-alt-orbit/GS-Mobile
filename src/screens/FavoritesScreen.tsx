import React, { useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useFavorites } from '../hooks/useFavorites';
import { useWeather } from '../hooks/useWeather';
import { useSettings } from '../contexts/SettingsContext';
import { WeatherCard } from '../components/WeatherCard';
import { colors, spacing, radius, fontSize } from '../theme';
import { FavoriteCity } from '../types';

export function FavoritesScreen() {
  const { favorites, remove, reload } = useFavorites();
  const { settings } = useSettings();
  const { data, loading, loadByCoords } = useWeather();
  const [selected, setSelected] = React.useState<FavoriteCity | null>(null);

  useFocusEffect(useCallback(() => { reload(); }, []));

  async function handleSelect(fav: FavoriteCity) {
    setSelected(fav);
    await loadByCoords(fav.lat, fav.lon, settings.unit);
  }

  async function handleRemove(id: string) {
    await remove(id);
    if (selected?.id === id) setSelected(null);
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>☆</Text>
        <Text style={styles.emptyTitle}>Nenhum favorito</Text>
        <Text style={styles.emptyText}>Adicione cidades na tela Home ou Explorar</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>FAVORITOS</Text>
      <Text style={styles.title}>Cidades Salvas</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          selected && !loading && data ? (
            <WeatherCard data={data} unit={settings.unit} />
          ) : loading ? (
            <View style={styles.center}>
              <ActivityIndicator color={colors.accent} />
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.item, selected?.id === item.id && styles.itemActive]}
            onPress={() => handleSelect(item)}
          >
            <View>
              <Text style={styles.cityName}>{item.city}</Text>
              <Text style={styles.cityCountry}>{item.country}</Text>
            </View>
            <TouchableOpacity onPress={() => handleRemove(item.id)} style={styles.removeBtn}>
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: spacing.xxl, gap: spacing.sm }}
        ListHeaderComponentStyle={{ marginBottom: spacing.md }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  label: { fontSize: fontSize.xs, color: colors.accent, letterSpacing: 3, fontWeight: '700' },
  title: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.textPrimary, marginTop: 2, marginBottom: spacing.lg },
  empty: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  emptyIcon: { fontSize: 48, color: colors.textMuted },
  emptyTitle: { fontSize: fontSize.lg, color: colors.textSecondary, fontWeight: '700' },
  emptyText: { fontSize: fontSize.sm, color: colors.textMuted },
  center: { paddingVertical: spacing.md, alignItems: 'center' },
  item: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: colors.bgCard,
    borderRadius: radius.md, padding: spacing.md,
    borderWidth: 1, borderColor: colors.border,
  },
  itemActive: { borderColor: colors.accent, backgroundColor: colors.accentGlow },
  cityName: { fontSize: fontSize.md, color: colors.textPrimary, fontWeight: '600' },
  cityCountry: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  removeBtn: { padding: spacing.xs },
  removeText: { color: colors.danger, fontSize: fontSize.md },
});
