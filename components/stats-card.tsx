import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/use-theme-color';
import type { Exercise } from '@/lib/fitness-context';

interface StatsCardProps {
  weeklyWorkouts: Record<string, Exercise[]>;
}

export function StatsCard({ weeklyWorkouts }: StatsCardProps) {
  const colors = useThemeColors();
  const allExercises = Object.values(weeklyWorkouts).flat();

  const totalWorkouts = Object.values(weeklyWorkouts).filter(
    (exercises) => exercises.length > 0
  ).length;

  const muscleGroups = new Set(allExercises.map((e) => e.muscleGroup));

  const totalVolume = allExercises.reduce((acc, e) => acc + e.sets * e.reps, 0);

  const stats = [
    {
      label: 'Workouts',
      value: totalWorkouts,
      icon: 'barbell' as const,
      color: colors.primary,
      bgColor: colors.primary + '20',
    },
    {
      label: 'Muscle Groups',
      value: muscleGroups.size,
      icon: 'fitness' as const,
      color: colors.secondary,
      bgColor: colors.secondary + '20',
    },
    {
      label: 'Total Volume',
      value: totalVolume.toLocaleString(),
      icon: 'trending-up' as const,
      color: colors.success,
      bgColor: colors.success + '20',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <Text style={[styles.title, { color: colors.mutedForeground }]}>Weekly Stats</Text>
      <View style={styles.statsRow}>
        {stats.map((stat) => (
          <View key={stat.label} style={styles.statItem}>
            <View style={[styles.iconContainer, { backgroundColor: stat.bgColor }]}>
              <Ionicons name={stat.icon} size={20} color={stat.color} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    marginTop: 2,
  },
});
