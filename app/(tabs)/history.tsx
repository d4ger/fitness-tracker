import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useThemeColors } from '@/hooks/use-theme-color';
import { MuscleGroupColors } from '@/constants/theme';
import { useFitness, type MuscleGroup } from '@/lib/fitness-context';

export default function HistoryScreen() {
  const colors = useThemeColors();
  const { workouts } = useFitness();

  const sortedDates = Object.keys(workouts)
    .filter((date) => workouts[date].length > 0)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    if (dateStr === todayStr) return 'Today';

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (dateStr === yesterday.toISOString().split('T')[0]) return 'Yesterday';

    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  const getUniqueMuscleGroups = (exercises: typeof workouts[string]) => {
    return [...new Set(exercises.map((e) => e.muscleGroup))];
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Workout History</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          View your past workout sessions
        </Text>
      </View>

      {sortedDates.length > 0 ? (
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {sortedDates.map((dateStr) => {
            const exercises = workouts[dateStr];
            const muscleGroups = getUniqueMuscleGroups(exercises);
            const totalVolume = exercises.reduce((acc, e) => acc + e.sets * e.reps, 0);

            return (
              <View key={dateStr} style={[styles.card, { backgroundColor: colors.card }]}>
                <View style={[styles.cardHeader, { borderBottomColor: colors.border }]}>
                  <View style={[styles.dateIcon, { backgroundColor: colors.primary + '15' }]}>
                    <Ionicons name="calendar" size={20} color={colors.primary} />
                  </View>
                  <View style={styles.dateInfo}>
                    <Text style={[styles.dateTitle, { color: colors.text }]}>
                      {formatDate(dateStr)}
                    </Text>
                    <Text style={[styles.dateMeta, { color: colors.mutedForeground }]}>
                      {exercises.length} exercise{exercises.length !== 1 ? 's' : ''} • {totalVolume}{' '}
                      total volume
                    </Text>
                  </View>
                </View>
                <View style={[styles.cardBody, { backgroundColor: colors.muted + '50' }]}>
                  <View style={styles.muscleTagsContainer}>
                    {muscleGroups.map((muscle) => {
                      const muscleColor = MuscleGroupColors[muscle] || {
                        bg: colors.muted,
                        text: colors.text,
                      };
                      return (
                        <View
                          key={muscle}
                          style={[styles.muscleTag, { backgroundColor: muscleColor.bg }]}
                        >
                          <Text style={[styles.muscleTagText, { color: muscleColor.text }]}>
                            {muscle}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                  <View style={styles.exercisesList}>
                    {exercises.slice(0, 3).map((exercise) => (
                      <View key={exercise.id} style={styles.exerciseRow}>
                        <Text style={[styles.exerciseName, { color: colors.text }]}>
                          {exercise.name}
                        </Text>
                        <Text style={[styles.exerciseSets, { color: colors.mutedForeground }]}>
                          {exercise.sets}×{exercise.reps}
                        </Text>
                      </View>
                    ))}
                    {exercises.length > 3 && (
                      <Text style={[styles.moreText, { color: colors.mutedForeground }]}>
                        +{exercises.length - 3} more exercise{exercises.length - 3 !== 1 ? 's' : ''}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.muted }]}>
            <Ionicons name="barbell" size={32} color={colors.mutedForeground} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No workout history</Text>
          <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
            Start logging workouts to see your history here
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    gap: 16,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
  },
  dateIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateInfo: {
    flex: 1,
  },
  dateTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  dateMeta: {
    fontSize: 12,
    marginTop: 2,
  },
  cardBody: {
    padding: 16,
  },
  muscleTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  muscleTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  muscleTagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  exercisesList: {
    gap: 8,
  },
  exerciseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseName: {
    fontSize: 14,
  },
  exerciseSets: {
    fontSize: 14,
  },
  moreText: {
    fontSize: 12,
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
});
