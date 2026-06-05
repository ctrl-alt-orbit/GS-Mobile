import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { WeatherData } from '../types';
import { colors, spacing, radius, fontSize } from '../theme';

interface Props {
  data: WeatherData;
  unit: 'metric' | 'imperial';
}

const unitSymbol = (u: 'metric' | 'imperial') => u === 'metric' ? '°C' : '°F';
const speedUnit = (u: 'metric' | 'imperial') => u === 'metric' ? 'm/s' : 'mph';

export function WeatherCard({ data, unit }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.city}>{data.city}</Text>
          <Text style={styles.country}>{data.country}</Text>
        </View>
        <Image
          source={{ uri: `https://openweathermap.org/img/wn/${data.icon}@2x.png` }}
          style={styles.icon}
        />
      </View>

      <Text style={styles.temp}>{data.temp}{unitSymbol(unit)}</Text>
      <Text style={styles.desc}>{data.description}</Text>
      <Text style={styles.feels}>Sensação {data.feels_like}{unitSymbol(unit)}</Text>

      <View style={styles.divider} />

      <View style={styles.grid}>
        <Stat label="Umidade" value={`${data.humidity}%`} />
        <Stat label="Vento" value={`${data.wind_speed} ${speedUnit(unit)}`} />
        <Stat label="Pressão" value={`${data.pressure} hPa`} />
        <Stat label="Visib." value={`${(data.visibility / 1000).toFixed(1)} km`} />
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  city: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  country: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  icon: {
    width: 64,
    height: 64,
  },
  temp: {
    fontSize: fontSize.xxxl,
    fontWeight: '800',
    color: colors.accent,
    marginTop: spacing.xs,
  },
  desc: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textTransform: 'capitalize',
    marginTop: spacing.xs,
  },
  feels: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  stat: {
    flex: 1,
    minWidth: '40%',
    backgroundColor: colors.bgSurface,
    borderRadius: radius.sm,
    padding: spacing.sm,
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.md,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
});
