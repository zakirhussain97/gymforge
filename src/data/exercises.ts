import type { ExerciseDatabase } from '../types/workout.ts';

/**
 * Gym-based exercise database.
 * Every exercise uses gym equipment (barbells, dumbbells, cables, machines).
 * Sets × reps scale by experience level.
 */
export const exercises: ExerciseDatabase = {

  /* ───────── PUSH DAY ───────── */
  Push: {
    Beginner: [
      'Flat Barbell Bench Press – 3×10 (start with just the bar)',
      'Dumbbell Incline Press – 3×10',
      'Machine Chest Fly (Pec Deck) – 3×12',
      'Seated Dumbbell Shoulder Press – 3×10',
      'Lateral Raises (Dumbbells) – 3×12',
      'Tricep Rope Pushdown (Cable) – 3×12',
    ],
    Intermediate: [
      'Flat Barbell Bench Press – 4×8 (moderate weight)',
      'Incline Dumbbell Press – 4×10',
      'Cable Crossover Fly – 3×12',
      'Overhead Press (Barbell) – 4×8',
      'Dumbbell Lateral Raises – 4×12',
      'Skull Crushers (EZ-Bar) – 3×10',
      'Tricep Dips (Weighted) – 3×10',
    ],
    Advanced: [
      'Flat Barbell Bench Press – 5×5 (heavy)',
      'Incline Barbell Press – 4×6',
      'Weighted Dips – 4×8',
      'Cable Fly – Upper & Lower angles – 3×12 each',
      'Standing Military Press (Barbell) – 4×6',
      'Arnold Press (Dumbbells) – 4×10',
      'Dumbbell Lateral Raises – 4×15 (drop sets)',
      'Close-Grip Bench Press – 3×8',
      'Overhead Tricep Extension (Cable) – 3×12',
    ],
  },

  /* ───────── PULL DAY ───────── */
  Pull: {
    Beginner: [
      'Lat Pulldown (Machine) – 3×10',
      'Seated Cable Row – 3×10',
      'Dumbbell Bent-Over Row – 3×10 each arm',
      'Machine Assisted Pull-ups – 3×8',
      'Face Pulls (Cable) – 3×15',
      'Dumbbell Bicep Curls – 3×12',
    ],
    Intermediate: [
      'Pull-ups (Bodyweight) – 4×8',
      'Barbell Bent-Over Row – 4×8',
      'Seated Cable Row (V-bar) – 3×10',
      'Single-Arm Dumbbell Row – 3×10 each',
      'Straight-Arm Cable Pulldown – 3×12',
      'Face Pulls (Cable, Rope) – 3×15',
      'Barbell Curl – 3×10',
      'Hammer Curls (Dumbbells) – 3×10',
    ],
    Advanced: [
      'Weighted Pull-ups – 4×6',
      'Barbell Bent-Over Row (Heavy) – 5×5',
      'T-Bar Row – 4×8',
      'Chest-Supported Dumbbell Row – 4×10',
      'Lat Pulldown (Wide Grip) – 3×10',
      'Straight-Arm Pulldown – 3×12',
      'Face Pulls (Cable) – 4×15',
      'Barbell Curl – 4×8',
      'Incline Dumbbell Curl – 3×10',
      'Cable Hammer Curl (Rope) – 3×12',
    ],
  },

  /* ───────── LEG DAY ───────── */
  Legs: {
    Beginner: [
      'Barbell Back Squat – 3×10 (light weight / bar only)',
      'Leg Press Machine – 3×12',
      'Leg Extension Machine – 3×12',
      'Lying Leg Curl Machine – 3×12',
      'Dumbbell Walking Lunges – 3×10 each leg',
      'Standing Calf Raise Machine – 3×15',
    ],
    Intermediate: [
      'Barbell Back Squat – 4×8 (moderate weight)',
      'Romanian Deadlift (Barbell) – 4×10',
      'Leg Press Machine – 4×10',
      'Bulgarian Split Squat (Dumbbells) – 3×10 each',
      'Leg Extension Machine – 3×12',
      'Seated Leg Curl Machine – 3×12',
      'Standing Calf Raise – 4×12',
      'Seated Calf Raise – 3×15',
    ],
    Advanced: [
      'Barbell Back Squat – 5×5 (heavy)',
      'Front Squat (Barbell) – 4×6',
      'Romanian Deadlift (Barbell) – 4×8',
      'Hack Squat Machine – 4×8',
      'Walking Lunges (Barbell) – 3×10 each',
      'Leg Press Machine (Narrow Stance) – 3×12',
      'Leg Extension – 4×12 (drop set on last)',
      'Nordic Hamstring Curl – 3×8',
      'Standing Calf Raise – 5×12',
      'Seated Calf Raise – 3×15',
    ],
  },

  /* ───────── UPPER BODY ───────── */
  'Upper Body': {
    Beginner: [
      'Flat Bench Press (Barbell) – 3×10',
      'Lat Pulldown (Machine) – 3×10',
      'Seated Dumbbell Shoulder Press – 3×10',
      'Seated Cable Row – 3×12',
      'Machine Chest Fly – 3×12',
      'Dumbbell Bicep Curl – 3×12',
      'Tricep Pushdown (Cable) – 3×12',
    ],
    Intermediate: [
      'Flat Barbell Bench Press – 4×8',
      'Barbell Bent-Over Row – 4×8',
      'Overhead Press (Barbell) – 4×8',
      'Pull-ups – 3×8',
      'Incline Dumbbell Fly – 3×10',
      'Cable Face Pulls – 3×15',
      'EZ-Bar Curl – 3×10',
      'Overhead Tricep Extension (Dumbbell) – 3×10',
    ],
    Advanced: [
      'Flat Barbell Bench Press – 5×5',
      'Weighted Pull-ups – 4×6',
      'Standing Military Press – 4×6',
      'Barbell Row (Pendlay) – 4×6',
      'Incline Dumbbell Press – 4×8',
      'Cable Crossover – 3×12',
      'Lateral Raises superset w/ Rear Delt Fly – 4×12',
      'Barbell Curl superset w/ Skull Crushers – 3×10',
    ],
  },

  /* ───────── FULL BODY ───────── */
  'Full Body': {
    Beginner: [
      'Barbell Back Squat – 3×10',
      'Flat Bench Press (Barbell or Dumbbell) – 3×10',
      'Lat Pulldown (Machine) – 3×10',
      'Leg Press Machine – 3×12',
      'Seated Dumbbell Shoulder Press – 3×10',
      'Cable Face Pulls – 3×15',
      'Plank on Bench – 3×30s',
    ],
    Intermediate: [
      'Barbell Back Squat – 4×8',
      'Flat Barbell Bench Press – 4×8',
      'Barbell Bent-Over Row – 4×8',
      'Romanian Deadlift (Barbell) – 3×10',
      'Overhead Press (Barbell) – 3×8',
      'Dumbbell Lunges – 3×10 each leg',
      'Cable Woodchoppers – 3×12 each side',
      'Barbell Curl – 3×10',
    ],
    Advanced: [
      'Barbell Deadlift – 4×5 (heavy)',
      'Barbell Back Squat – 4×6',
      'Flat Bench Press – 4×6',
      'Weighted Pull-ups – 4×6',
      'Overhead Press (Barbell) – 4×6',
      'Barbell Row – 4×6',
      'Dumbbell Lunges (Heavy) – 3×8 each',
      'Hanging Leg Raises – 3×12',
      'Cable Woodchoppers – 3×12 each side',
    ],
  },

  /* ───────── ARMS & SHOULDERS ───────── */
  'Arms & Shoulders': {
    Beginner: [
      'Seated Dumbbell Shoulder Press – 3×10',
      'Lateral Raises (Dumbbells) – 3×12',
      'Front Raises (Dumbbells) – 3×12',
      'Dumbbell Bicep Curls – 3×12',
      'Hammer Curls (Dumbbells) – 3×10',
      'Tricep Rope Pushdown (Cable) – 3×12',
      'Overhead Tricep Extension (Dumbbell) – 3×10',
    ],
    Intermediate: [
      'Standing Barbell Overhead Press – 4×8',
      'Arnold Press (Dumbbells) – 3×10',
      'Cable Lateral Raises – 3×12',
      'Rear Delt Fly (Machine) – 3×12',
      'Barbell Curl – 4×10',
      'Incline Dumbbell Curl – 3×10',
      'Skull Crushers (EZ-Bar) – 3×10',
      'Dips (Weighted) – 3×10',
      'Cable Overhead Tricep Extension – 3×12',
    ],
    Advanced: [
      'Push Press (Barbell) – 4×6',
      'Seated Behind-the-Neck Press (Smith Machine) – 4×8',
      'Cable Lateral Raise – 4×15 (drop sets)',
      'Face Pulls (Cable) – 4×15',
      'Barbell Curl (Heavy) – 4×8',
      'Preacher Curl Machine – 3×10',
      'Spider Curls (EZ-Bar) – 3×12',
      'Close-Grip Bench Press – 4×8',
      'Tricep Dips (Weighted) – 4×8',
      'Cable Kickbacks – 3×12 each arm',
    ],
  },

  /* ───────── CORE & ABS ───────── */
  'Core & Abs': {
    Beginner: [
      'Cable Crunch – 3×15',
      'Machine Ab Crunch – 3×12',
      'Plank on Bench – 3×30s',
      'Dead Bugs – 3×10 each side',
      'Dumbbell Side Bends – 3×12 each side',
      'Cable Pallof Press – 3×10 each side',
    ],
    Intermediate: [
      'Hanging Knee Raises – 3×12',
      'Cable Crunch – 4×15',
      'Cable Woodchoppers – 3×12 each side',
      'Ab Rollout (Barbell) – 3×10',
      'Plank – 3×45s',
      'Russian Twist (Dumbbell) – 3×15 each side',
      'Decline Sit-ups (Weighted) – 3×12',
    ],
    Advanced: [
      'Hanging Leg Raises (Straight Legs) – 4×12',
      'Weighted Cable Crunch – 4×15',
      'Dragon Flags (on bench) – 3×6',
      'Ab Rollout (Barbell, standing) – 3×8',
      'Cable Woodchoppers (Heavy) – 4×12 each side',
      'Pallof Press with Hold – 3×10 each side',
      'Decline Weighted Sit-ups – 3×12',
      'L-Sit Hold on Dip Bars – 3×15s',
    ],
  },
};
