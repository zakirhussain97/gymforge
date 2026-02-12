import type { RoutineTemplates } from '../types/workout.ts';

/** Gym-specific cool-down & stretching routines per workout split */
export const cooldowns: RoutineTemplates = {
  Push: [
    'Chest doorway stretch – 30s each side',
    'Overhead tricep stretch – 30s each arm',
    'Shoulder cross-body stretch – 30s each',
    'Foam roller on upper back – 1 min',
  ],
  Pull: [
    'Lat stretch on cable machine – 30s each side',
    'Bicep wall stretch – 30s each arm',
    "Child's pose – 30s",
    'Foam roller on lats & upper back – 1 min',
  ],
  Legs: [
    'Quad stretch (standing or on bench) – 30s each',
    'Hamstring stretch on bench – 30s each',
    'Hip flexor stretch (kneeling) – 30s each',
    'Calf stretch against wall – 30s each',
    'Foam roller on quads & hamstrings – 1 min each',
  ],
  'Upper Body': [
    'Chest stretch on doorway – 30s each side',
    'Lat stretch on cable – 30s each',
    'Shoulder stretches – 30s each',
    'Foam roller on upper back – 1 min',
  ],
  'Full Body': [
    'Full body stretching routine – hold each 30s',
    'Hip flexor & quad stretch – 30s each',
    'Hamstring & calf stretch – 30s each',
    'Chest & shoulder stretch – 30s each',
    'Foam roller on major muscle groups – 2 min total',
  ],
  'Arms & Shoulders': [
    'Overhead tricep stretch – 30s each',
    'Bicep stretch against wall – 30s each',
    'Shoulder cross-body stretch – 30s each',
    'Wrist circles & stretches – 30s',
  ],
  'Core & Abs': [
    'Cobra stretch – 30s',
    "Child's pose – 30s",
    'Lying spinal twist – 30s each side',
    'Cat-cow stretches – 10 slow reps',
  ],
};
