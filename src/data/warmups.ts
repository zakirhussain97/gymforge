import type { RoutineTemplates } from '../types/workout.ts';

/** Gym-specific warm-up routines per workout split */
export const warmups: RoutineTemplates = {
  Push: [
    '5 min treadmill or stationary bike (light pace)',
    'Arm circles & band pull-aparts – 2×15',
    'Light dumbbell press – 1×15 (warm-up weight)',
    'Rotator cuff warm-up with light band',
  ],
  Pull: [
    '5 min rowing machine (easy pace)',
    'Band pull-aparts – 2×15',
    'Scapular pull-ups (dead hang shrugs) – 2×10',
    'Light lat pulldown – 1×15',
  ],
  Legs: [
    '5 min stationary bike or incline walk',
    'Bodyweight squats – 2×15',
    'Leg swings (front & side) – 10 each leg',
    'Light leg press – 1×15 (warm-up weight)',
  ],
  'Upper Body': [
    '5 min treadmill or rowing machine',
    'Arm circles & band pull-aparts – 2×15',
    'Light bench press – 1×15',
    'Light lat pulldown – 1×15',
  ],
  'Full Body': [
    '5 min treadmill or rowing machine',
    'Bodyweight squats – 2×15',
    'Arm circles & band pull-aparts – 2×15',
    'Light barbell complex (empty bar): 5 squats, 5 presses, 5 rows',
  ],
  'Arms & Shoulders': [
    '5 min treadmill (light pace)',
    'Arm circles – forward & backward – 2×15',
    'Rotator cuff warm-up with light band',
    'Light dumbbell curls + light tricep pushdowns – 1×15 each',
  ],
  'Core & Abs': [
    '5 min treadmill or bike',
    'Cat-cow stretches – 10 reps',
    'Dead bugs (unweighted) – 2×10',
    'Light cable crunches – 1×15',
  ],
};
