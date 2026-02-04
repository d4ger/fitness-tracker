import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, PanResponder } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/use-theme-color';
import { MuscleGroupColors } from '@/constants/theme';
import type { Exercise } from '@/lib/fitness-context';

interface ExerciseCardProps {
  exercise: Exercise;
  onDelete: () => void;
}

export function ExerciseCard({ exercise, onDelete }: ExerciseCardProps) {
  const colors = useThemeColors();
  const [expanded, setExpanded] = useState(false);
  const [translateX] = useState(new Animated.Value(0));

  const muscleColor = MuscleGroupColors[exercise.muscleGroup] || {
    bg: colors.muted,
    text: colors.text,
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dx) > 10;
    },
    onPanResponderMove: (_, gestureState) => {
      if (gestureState.dx < 0) {
        translateX.setValue(Math.max(gestureState.dx, -80));
      }
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx < -60) {
        onDelete();
      }
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    },
  });

  return (
    <View style={styles.wrapper}>
      <View style={[styles.deleteBackground, { backgroundColor: colors.destructive }]}>
        <Ionicons name="trash" size={20} color={colors.destructiveForeground} />
      </View>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.container,
          { backgroundColor: colors.card, transform: [{ translateX }] },
        ]}
      >
        <View style={styles.mainContent}>
          <View style={styles.leftContent}>
            <View style={styles.nameRow}>
              <Text style={[styles.exerciseName, { color: colors.text }]} numberOfLines={1}>
                {exercise.name}
              </Text>
              <View style={[styles.muscleTag, { backgroundColor: muscleColor.bg }]}>
                <Text style={[styles.muscleText, { color: muscleColor.text }]}>
                  {exercise.muscleGroup}
                </Text>
              </View>
            </View>
            <Text style={[styles.setsReps, { color: colors.mutedForeground }]}>
              {exercise.sets} sets x {exercise.reps} reps
            </Text>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={onDelete}
              style={styles.actionButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="trash-outline" size={18} color={colors.mutedForeground} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setExpanded(!expanded)}
              style={styles.actionButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={expanded ? 'chevron-up' : 'chevron-down'}
                size={18}
                color={colors.mutedForeground}
              />
            </TouchableOpacity>
          </View>
        </View>
        {expanded && (
          <View style={[styles.expandedContent, { borderTopColor: colors.border }]}>
            <View style={styles.expandedRow}>
              <View style={styles.expandedItem}>
                <Text style={[styles.expandedLabel, { color: colors.mutedForeground }]}>
                  Total Volume
                </Text>
                <Text style={[styles.expandedValue, { color: colors.text }]}>
                  {exercise.sets * exercise.reps} reps
                </Text>
              </View>
              <View style={styles.expandedItem}>
                <Text style={[styles.expandedLabel, { color: colors.mutedForeground }]}>
                  Estimated Time
                </Text>
                <Text style={[styles.expandedValue, { color: colors.text }]}>
                  {exercise.sets * 2} min
                </Text>
              </View>
            </View>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 80,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  mainContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flex: 1,
    marginRight: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
  },
  muscleTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  muscleText: {
    fontSize: 10,
    fontWeight: '600',
  },
  setsReps: {
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  expandedRow: {
    flexDirection: 'row',
  },
  expandedItem: {
    flex: 1,
  },
  expandedLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  expandedValue: {
    fontSize: 14,
    fontWeight: '600',
  },
});
