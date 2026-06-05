import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Switch, TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { useSettings } from '../contexts/SettingsContext';
import { colors, spacing, radius, fontSize } from '../theme';

export function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  const [cityInput, setCityInput] = useState(settings.defaultCity);

  function handleSaveCity() {
    if (!cityInput.trim()) return;
    updateSettings({ defaultCity: cityInput.trim() });
    Alert.alert('Salvo', `Cidade padrão: ${cityInput.trim()}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>CONFIGURAÇÕES</Text>
      <Text style={styles.title}>Preferências</Text>

      {/* Dark mode */}
      <View style={styles.row}>
        <View>
          <Text style={styles.rowTitle}>Dark Mode</Text>
          <Text style={styles.rowSub}>Tema escuro espacial</Text>
        </View>
        <Switch
          value={settings.darkMode}
          onValueChange={(v) => updateSettings({ darkMode: v })}
          trackColor={{ false: colors.border, true: colors.accent }}
          thumbColor={colors.textPrimary}
        />
      </View>

      {/* Unit */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Unidade de Temperatura</Text>
        <View style={styles.unitRow}>
          <TouchableOpacity
            style={[styles.unitBtn, settings.unit === 'metric' && styles.unitBtnActive]}
            onPress={() => updateSettings({ unit: 'metric' })}
          >
            <Text style={[styles.unitText, settings.unit === 'metric' && styles.unitTextActive]}>°C — Celsius</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.unitBtn, settings.unit === 'imperial' && styles.unitBtnActive]}
            onPress={() => updateSettings({ unit: 'imperial' })}
          >
            <Text style={[styles.unitText, settings.unit === 'imperial' && styles.unitTextActive]}>°F — Fahrenheit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Default city */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cidade Padrão</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            value={cityInput}
            onChangeText={setCityInput}
            placeholder="Ex: São Paulo"
            placeholderTextColor={colors.textMuted}
          />
          <TouchableOpacity style={styles.saveBtn} onPress={handleSaveCity}>
            <Text style={styles.saveBtnText}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* About */}
      <View style={styles.about}>
        <Text style={styles.aboutTitle}>K-0 WEATHER</Text>
        <Text style={styles.aboutText}>Monitor climático para operações orbitais.</Text>
        <Text style={styles.aboutText}>Dados: OpenWeatherMap API</Text>
        <Text style={styles.aboutText}>Projeto: Global Solution FIAP 2026</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg },
  label: { fontSize: fontSize.xs, color: colors.accent, letterSpacing: 3, fontWeight: '700' },
  title: { fontSize: fontSize.xxl, fontWeight: '800', color: colors.textPrimary, marginTop: 2, marginBottom: spacing.lg },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
    marginBottom: spacing.md,
  },
  rowTitle: { fontSize: fontSize.md, color: colors.textPrimary, fontWeight: '600' },
  rowSub: { fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  section: { marginBottom: spacing.lg },
  sectionTitle: {
    fontSize: fontSize.xs, color: colors.textMuted,
    letterSpacing: 2, fontWeight: '700', marginBottom: spacing.sm,
  },
  unitRow: { gap: spacing.sm },
  unitBtn: {
    backgroundColor: colors.bgCard, borderRadius: radius.md,
    padding: spacing.md, borderWidth: 1, borderColor: colors.border,
  },
  unitBtnActive: { borderColor: colors.accent, backgroundColor: colors.accentGlow },
  unitText: { color: colors.textSecondary, fontSize: fontSize.md },
  unitTextActive: { color: colors.accent, fontWeight: '700' },
  searchRow: { flexDirection: 'row', gap: spacing.sm },
  input: {
    flex: 1, backgroundColor: colors.bgCard,
    borderRadius: radius.md, paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm, color: colors.textPrimary,
    borderWidth: 1, borderColor: colors.border, fontSize: fontSize.md,
  },
  saveBtn: {
    backgroundColor: colors.accent, borderRadius: radius.md,
    paddingHorizontal: spacing.md, justifyContent: 'center',
  },
  saveBtnText: { color: colors.bg, fontWeight: '700', fontSize: fontSize.sm },
  about: {
    marginTop: 'auto', padding: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border, gap: 4,
  },
  aboutTitle: { fontSize: fontSize.xs, color: colors.accent, letterSpacing: 2, fontWeight: '700' },
  aboutText: { fontSize: fontSize.xs, color: colors.textMuted },
});
