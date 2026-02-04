import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useThemeColors } from '@/hooks/use-theme-color';
import { useFitness } from '@/lib/fitness-context';
import { WeeklyCalendar } from '@/components/weekly-calendar';
import { StatsCard } from '@/components/stats-card';

export default function HomeScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { workouts, getWorkoutsForWeek } = useFitness();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const today = new Date();
  const monday = new Date(today);
  const dayOfWeek = today.getDay();
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  const weeklyWorkouts = getWorkoutsForWeek(monday);

  const workoutDays = Object.entries(workouts).reduce(
    (acc, [date, exercises]) => ({
      ...acc,
      [date]: exercises.length > 0,
    }),
    {} as Record<string, boolean>
  );

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const todayStr = today.toISOString().split('T')[0];
  const todayExercises = workouts[todayStr] || [];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={[styles.iconCircle, { backgroundColor: colors.primary }]}>
              <Ionicons name="barbell" size={20} color={colors.primaryForeground} />
            </View>
            <View>
              <Text style={[styles.greeting, { color: colors.mutedForeground }]}>{greeting()}</Text>
              <Text style={[styles.title, { color: colors.text }]}>FitTrack</Text>
            </View>
          </View>
        </View>

        <WeeklyCalendar
          currentDate={today}
          workoutDays={workoutDays}
          selectedDate={selectedDate}
          onDaySelect={setSelectedDate}
        />

        <StatsCard weeklyWorkouts={weeklyWorkouts} />

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>
            Today's Progress
          </Text>
          {todayExercises.length > 0 ? (
            <View
              style={[
                styles.progressCard,
                { backgroundColor: colors.success + '15', borderColor: colors.success + '30' },
              ]}
            >
              <View style={[styles.progressIcon, { backgroundColor: colors.success }]}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
              <View>
                <Text style={[styles.progressTitle, { color: colors.text }]}>Workout Complete!</Text>
                <Text style={[styles.progressSubtitle, { color: colors.mutedForeground }]}>
                  {todayExercises.length} exercises logged
                </Text>
              </View>
            </View>
          ) : (
            <View style={[styles.progressCard, { backgroundColor: colors.muted }]}>
              <View style={[styles.progressIcon, { backgroundColor: colors.mutedForeground + '30' }]}>
                <Ionicons name="barbell" size={24} color={colors.mutedForeground} />
              </View>
              <View>
                <Text style={[styles.progressTitle, { color: colors.text }]}>No workout yet</Text>
                <Text style={[styles.progressSubtitle, { color: colors.mutedForeground }]}>
                  Start logging your exercises
                </Text>
              </View>
            </View>
          )}
        </View>

        <TouchableOpacity
          onPress={() => router.push('/log')}
          style={[styles.logButton, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={22} color={colors.primaryForeground} />
          <Text style={[styles.logButtonText, { color: colors.primaryForeground }]}>
            Log Today's Workout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 13,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  progressIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: 20,
    color: '#fff',
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  progressSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  logButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
