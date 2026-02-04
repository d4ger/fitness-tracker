import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/use-theme-color';

interface WeeklyCalendarProps {
  currentDate: Date;
  workoutDays: Record<string, boolean>;
  onDaySelect?: (date: Date) => void;
  selectedDate?: Date;
}

const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function WeeklyCalendar({
  currentDate,
  workoutDays,
  onDaySelect,
  selectedDate,
}: WeeklyCalendarProps) {
  const colors = useThemeColors();

  const getWeekDates = () => {
    const today = new Date(currentDate);
    const dayOfWeek = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

    const dates: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <Text style={[styles.title, { color: colors.mutedForeground }]}>This Week</Text>
      <View style={styles.daysContainer}>
        {weekDates.map((date, index) => {
          const dateStr = date.toISOString().split('T')[0];
          const hasWorkout = workoutDays[dateStr];
          const isToday = dateStr === todayStr;
          const isSelected =
            selectedDate &&
            date.toISOString().split('T')[0] === selectedDate.toISOString().split('T')[0];

          return (
            <TouchableOpacity
              key={dateStr}
              onPress={() => onDaySelect?.(date)}
              style={[
                styles.dayButton,
                isSelected && { backgroundColor: colors.primary },
                !isSelected && isToday && { backgroundColor: colors.muted },
              ]}
            >
              <Text
                style={[
                  styles.dayName,
                  { color: isSelected ? colors.primaryForeground : colors.mutedForeground },
                ]}
              >
                {dayNames[index].charAt(0)}
              </Text>
              <Text
                style={[
                  styles.dayNumber,
                  { color: isSelected ? colors.primaryForeground : colors.text },
                ]}
              >
                {date.getDate()}
              </Text>
              <View
                style={[
                  styles.indicator,
                  hasWorkout
                    ? isSelected
                      ? { backgroundColor: 'rgba(255,255,255,0.3)' }
                      : { backgroundColor: colors.success }
                    : isSelected
                      ? { backgroundColor: 'rgba(255,255,255,0.1)' }
                      : { backgroundColor: colors.muted },
                ]}
              >
                {hasWorkout && (
                  <Ionicons
                    name="checkmark"
                    size={10}
                    color={isSelected ? colors.primaryForeground : '#fff'}
                  />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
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
    marginBottom: 12,
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayButton: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 12,
    minWidth: 40,
  },
  dayName: {
    fontSize: 10,
    marginBottom: 2,
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  indicator: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
