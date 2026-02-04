import { createContext, useContext, useState, type ReactNode } from 'react';

export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Cardio';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
}

interface FitnessContextType {
  workouts: Record<string, Exercise[]>;
  addExercise: (date: string, exercise: Omit<Exercise, 'id'>) => void;
  removeExercise: (date: string, exerciseId: string) => void;
  getWorkoutsForDate: (date: string) => Exercise[];
  getWorkoutsForWeek: (startDate: Date) => Record<string, Exercise[]>;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

const sampleWorkouts: Record<string, Exercise[]> = {
  '2026-02-02': [
    { id: '1', name: 'Bench Press', muscleGroup: 'Chest', sets: 4, reps: 10 },
    { id: '2', name: 'Incline Dumbbell Press', muscleGroup: 'Chest', sets: 3, reps: 12 },
    { id: '3', name: 'Tricep Pushdown', muscleGroup: 'Arms', sets: 3, reps: 15 },
  ],
  '2026-02-01': [
    { id: '4', name: 'Squats', muscleGroup: 'Legs', sets: 4, reps: 8 },
    { id: '5', name: 'Leg Press', muscleGroup: 'Legs', sets: 3, reps: 12 },
    { id: '6', name: 'Leg Curls', muscleGroup: 'Legs', sets: 3, reps: 12 },
  ],
  '2026-01-31': [
    { id: '7', name: 'Pull-ups', muscleGroup: 'Back', sets: 4, reps: 10 },
    { id: '8', name: 'Barbell Rows', muscleGroup: 'Back', sets: 4, reps: 10 },
    { id: '9', name: 'Bicep Curls', muscleGroup: 'Arms', sets: 3, reps: 12 },
  ],
  '2026-01-30': [
    { id: '10', name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 4, reps: 10 },
    { id: '11', name: 'Lateral Raises', muscleGroup: 'Shoulders', sets: 3, reps: 15 },
    { id: '12', name: 'Plank', muscleGroup: 'Core', sets: 3, reps: 60 },
  ],
  '2026-01-29': [
    { id: '13', name: 'Deadlifts', muscleGroup: 'Back', sets: 4, reps: 6 },
    { id: '14', name: 'Romanian Deadlifts', muscleGroup: 'Legs', sets: 3, reps: 10 },
  ],
  '2026-01-28': [
    { id: '15', name: 'Running', muscleGroup: 'Cardio', sets: 1, reps: 30 },
    { id: '16', name: 'Crunches', muscleGroup: 'Core', sets: 3, reps: 20 },
  ],
};

export function FitnessProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] = useState<Record<string, Exercise[]>>(sampleWorkouts);

  const addExercise = (date: string, exercise: Omit<Exercise, 'id'>) => {
    const newExercise: Exercise = {
      ...exercise,
      id: Date.now().toString(),
    };
    setWorkouts((prev) => ({
      ...prev,
      [date]: [...(prev[date] || []), newExercise],
    }));
  };

  const removeExercise = (date: string, exerciseId: string) => {
    setWorkouts((prev) => ({
      ...prev,
      [date]: (prev[date] || []).filter((e) => e.id !== exerciseId),
    }));
  };

  const getWorkoutsForDate = (date: string) => {
    return workouts[date] || [];
  };

  const getWorkoutsForWeek = (startDate: Date) => {
    const weekWorkouts: Record<string, Exercise[]> = {};
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      weekWorkouts[dateStr] = workouts[dateStr] || [];
    }
    return weekWorkouts;
  };

  return (
    <FitnessContext.Provider
      value={{ workouts, addExercise, removeExercise, getWorkoutsForDate, getWorkoutsForWeek }}
    >
      {children}
    </FitnessContext.Provider>
  );
}

export function useFitness() {
  const context = useContext(FitnessContext);
  if (context === undefined) {
    throw new Error('useFitness must be used within a FitnessProvider');
  }
  return context;
}
