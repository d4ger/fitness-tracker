import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useThemeColors } from '@/hooks/use-theme-color';
import { useFitness, type MuscleGroup } from '@/lib/fitness-context';
import { ExerciseCard } from '@/components/exercise-card';
import { ExerciseForm } from '@/components/exercise-form';

export default function LogScreen() {
  const colors = useThemeColors();
  const { getWorkoutsForDate, addExercise, removeExercise } = useFitness();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showForm, setShowForm] = useState(false);

  const dateStr = selectedDate.toISOString().split('T')[0];
  const exercises = getWorkoutsForDate(dateStr);

  const generateDates = () => {
    const dates: Date[] = [];
    for (let i = -7; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = generateDates();

  const navigateDay = (direction: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + direction);
    setSelectedDate(newDate);
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const dateString = date.toISOString().split('T')[0];

    if (dateString === todayStr) return 'Today';

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (dateString === yesterday.toISOString().split('T')[0]) return 'Yesterday';

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (dateString === tomorrow.toISOString().split('T')[0]) return 'Tomorrow';

    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const handleAddExercise = (exercise: {
    name: string;
    muscleGroup: MuscleGroup;
    sets: number;
    reps: number;
  }) => {
    addExercise(dateStr, exercise);
    setShowForm(false);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Workout Log</Text>

        <View style={styles.dateNav}>
          <TouchableOpacity onPress={() => navigateDay(-1)} style={styles.navButton}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.dateText, { color: colors.text }]}>{formatDate(selectedDate)}</Text>
          <TouchableOpacity onPress={() => navigateDay(1)} style={styles.navButton}>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.datesScroll}
        >
          {dates.map((date) => {
            const isSelected = date.toISOString().split('T')[0] === selectedDate.toISOString().split('T')[0];
            const isToday = date.toISOString().split('T')[0] === new Date().toISOString().split('T')[0];
            return (
              <TouchableOpacity
                key={date.toISOString()}
                onPress={() => setSelectedDate(date)}
                style={[
                  styles.dateButton,
                  isSelected && { backgroundColor: colors.primary },
                  !isSelected && isToday && { backgroundColor: colors.muted },
                  !isSelected && !isToday && { backgroundColor: colors.card },
                ]}
              >
                <Text
                  style={[
                    styles.dayName,
                    { color: isSelected ? colors.primaryForeground : colors.mutedForeground },
                  ]}
                >
                  {date.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3)}
                </Text>
                <Text
                  style={[
                    styles.dayNumber,
                    { color: isSelected ? colors.primaryForeground : colors.text },
                  ]}
                >
                  {date.getDate()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {showForm ? (
        <View style={styles.formContainer}>
          <ExerciseForm onSubmit={handleAddExercise} onCancel={() => setShowForm(false)} />
        </View>
      ) : (
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {exercises.length > 0 ? (
            <View>
              <View style={styles.exercisesHeader}>
                <Text style={[styles.exerciseCount, { color: colors.mutedForeground }]}>
                  {exercises.length} exercise{exercises.length !== 1 ? 's' : ''} logged
                </Text>
                <Text style={[styles.swipeHint, { color: colors.mutedForeground }]}>
                  Swipe left to delete
                </Text>
              </View>
              {exercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onDelete={() => removeExercise(dateStr, exercise.id)}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <View style={[styles.emptyIcon, { backgroundColor: colors.muted }]}>
                <Ionicons name="add" size={32} color={colors.mutedForeground} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No exercises yet</Text>
              <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
                Tap the button below to add your first exercise
              </Text>
            </View>
          )}
        </ScrollView>
      )}

      {!showForm && (
        <TouchableOpacity
          onPress={() => setShowForm(true)}
          style={[styles.fab, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={28} color={colors.primaryForeground} />
        </TouchableOpacity>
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
    marginBottom: 16,
  },
  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  navButton: {
    padding: 8,
  },
  dateText: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 16,
  },
  datesScroll: {
    gap: 6,
    paddingVertical: 4,
  },
  dateButton: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    minWidth: 50,
  },
  dayName: {
    fontSize: 10,
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '600',
  },
  formContainer: {
    flex: 1,
    padding: 16,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  exercisesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  exerciseCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  swipeHint: {
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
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
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
