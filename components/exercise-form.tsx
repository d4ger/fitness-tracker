import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/use-theme-color';
import type { MuscleGroup } from '@/lib/fitness-context';

const muscleGroups: MuscleGroup[] = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio'];

const exerciseSuggestions: Record<MuscleGroup, string[]> = {
  Chest: ['Bench Press', 'Incline Dumbbell Press', 'Cable Fly', 'Push-ups', 'Dips'],
  Back: ['Pull-ups', 'Barbell Rows', 'Lat Pulldown', 'Deadlifts', 'Cable Rows'],
  Legs: ['Squats', 'Leg Press', 'Lunges', 'Leg Curls', 'Calf Raises'],
  Shoulders: ['Overhead Press', 'Lateral Raises', 'Front Raises', 'Face Pulls', 'Shrugs'],
  Arms: ['Bicep Curls', 'Tricep Pushdown', 'Hammer Curls', 'Skull Crushers', 'Preacher Curls'],
  Core: ['Plank', 'Crunches', 'Russian Twists', 'Leg Raises', 'Ab Wheel'],
  Cardio: ['Running', 'Cycling', 'Rowing', 'Jump Rope', 'HIIT'],
};

interface ExerciseFormProps {
  onSubmit: (exercise: { name: string; muscleGroup: MuscleGroup; sets: number; reps: number }) => void;
  onCancel: () => void;
}

export function ExerciseForm({ onSubmit, onCancel }: ExerciseFormProps) {
  const colors = useThemeColors();
  const [name, setName] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | null>(null);
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = selectedMuscle
    ? exerciseSuggestions[selectedMuscle].filter((s) =>
        s.toLowerCase().includes(name.toLowerCase())
      )
    : [];

  const handleSubmit = () => {
    if (name && selectedMuscle) {
      onSubmit({ name, muscleGroup: selectedMuscle, sets, reps });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardView}
    >
      <View style={[styles.container, { backgroundColor: colors.card }]}>
        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.text }]}>Exercise Name</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              value={name}
              onChangeText={setName}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="e.g., Bench Press"
              placeholderTextColor={colors.mutedForeground}
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  color: colors.text,
                  borderColor: colors.border,
                },
              ]}
            />
            {showSuggestions && suggestions.length > 0 && (
              <View style={[styles.suggestions, { backgroundColor: colors.card, borderColor: colors.border }]}>
                {suggestions.map((suggestion) => (
                  <TouchableOpacity
                    key={suggestion}
                    onPress={() => {
                      setName(suggestion);
                      setShowSuggestions(false);
                    }}
                    style={styles.suggestionItem}
                  >
                    <Text style={[styles.suggestionText, { color: colors.text }]}>
                      {suggestion}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.text }]}>Muscle Group</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.muscleScroll}>
            <View style={styles.muscleContainer}>
              {muscleGroups.map((muscle) => (
                <TouchableOpacity
                  key={muscle}
                  onPress={() => setSelectedMuscle(muscle)}
                  style={[
                    styles.muscleButton,
                    selectedMuscle === muscle
                      ? { backgroundColor: colors.primary }
                      : { backgroundColor: colors.muted },
                  ]}
                >
                  <Text
                    style={[
                      styles.muscleText,
                      {
                        color:
                          selectedMuscle === muscle
                            ? colors.primaryForeground
                            : colors.mutedForeground,
                      },
                    ]}
                  >
                    {muscle}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.countersRow}>
          <View style={styles.counterField}>
            <Text style={[styles.label, { color: colors.text }]}>Sets</Text>
            <View style={styles.counter}>
              <TouchableOpacity
                onPress={() => setSets(Math.max(1, sets - 1))}
                style={[styles.counterButton, { borderColor: colors.border }]}
              >
                <Ionicons name="remove" size={20} color={colors.text} />
              </TouchableOpacity>
              <Text style={[styles.counterValue, { color: colors.text }]}>{sets}</Text>
              <TouchableOpacity
                onPress={() => setSets(sets + 1)}
                style={[styles.counterButton, { borderColor: colors.border }]}
              >
                <Ionicons name="add" size={20} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.counterField}>
            <Text style={[styles.label, { color: colors.text }]}>Reps</Text>
            <View style={styles.counter}>
              <TouchableOpacity
                onPress={() => setReps(Math.max(1, reps - 1))}
                style={[styles.counterButton, { borderColor: colors.border }]}
              >
                <Ionicons name="remove" size={20} color={colors.text} />
              </TouchableOpacity>
              <Text style={[styles.counterValue, { color: colors.text }]}>{reps}</Text>
              <TouchableOpacity
                onPress={() => setReps(reps + 1)}
                style={[styles.counterButton, { borderColor: colors.border }]}
              >
                <Ionicons name="add" size={20} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            onPress={onCancel}
            style={[styles.button, styles.cancelButton, { borderColor: colors.border }]}
          >
            <Text style={[styles.buttonText, { color: colors.text }]}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!name || !selectedMuscle}
            style={[
              styles.button,
              styles.submitButton,
              {
                backgroundColor: !name || !selectedMuscle ? colors.muted : colors.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                {
                  color: !name || !selectedMuscle ? colors.mutedForeground : colors.primaryForeground,
                },
              ]}
            >
              Add Exercise
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  container: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputWrapper: {
    position: 'relative',
    zIndex: 10,
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  suggestions: {
    position: 'absolute',
    top: 52,
    left: 0,
    right: 0,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    zIndex: 20,
  },
  suggestionItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  suggestionText: {
    fontSize: 14,
  },
  muscleScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  muscleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  muscleButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  muscleText: {
    fontSize: 13,
    fontWeight: '500',
  },
  countersRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  counterField: {
    flex: 1,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterValue: {
    fontSize: 20,
    fontWeight: '700',
    minWidth: 40,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  submitButton: {},
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
