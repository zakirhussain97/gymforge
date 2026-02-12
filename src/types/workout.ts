/** Experience levels available for workout plans */
export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

/** Workout goals the user can select */
export type WorkoutGoal =
  | 'Build Muscle'
  | 'Lose Fat'
  | 'Improve Endurance'
  | 'Stay Active'
  | 'Increase Flexibility';

/** Gym workout splits */
export type WorkoutSplit =
  | 'Push'
  | 'Pull'
  | 'Legs'
  | 'Upper Body'
  | 'Full Body'
  | 'Arms & Shoulders'
  | 'Core & Abs';

/** Available time durations */
export type WorkoutDuration =
  | '15 minutes'
  | '20 minutes'
  | '30 minutes'
  | '45 minutes'
  | '60 minutes';

/** Maps each experience level to an array of exercise strings */
export type LevelExercises = Record<ExperienceLevel, string[]>;

/** The full exercise database: split → level → exercises */
export type ExerciseDatabase = Record<WorkoutSplit, LevelExercises>;

/** Warm-up / Cool-down templates per split */
export type RoutineTemplates = Record<WorkoutSplit, string[]>;

/** Pro tips keyed by workout goal */
export type ProTipDatabase = Record<WorkoutGoal, string>;

/** User's selected workout configuration */
export interface WorkoutConfig {
  goal: WorkoutGoal;
  experience: ExperienceLevel;
  time: WorkoutDuration;
  split: WorkoutSplit;
}
