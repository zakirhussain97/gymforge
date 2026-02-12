import type { WorkoutGoal } from '../types/workout.ts';

/* ──────────────────────────────────────────────────────────────────────────
 * Goal Modifier System
 *
 * Each goal has a set of modifiers that change HOW the exercises are
 * performed — different set/rep schemes, rest periods, tempo guidance,
 * and additional finisher sections.
 * ────────────────────────────────────────────────────────────────────────── */

export interface GoalModifier {
  /** Label shown in the plan header, e.g. "Hypertrophy Focus" */
  label: string;
  /** Emoji for the goal badge */
  emoji: string;
  /** Recommended rest between sets */
  restPeriod: string;
  /** Tempo / execution guidance */
  tempo: string;
  /** How sets × reps should be described for this goal */
  repScheme: {
    Beginner: string;
    Intermediate: string;
    Advanced: string;
  };
  /** Goal-specific exercise substitutions / additions appended to main workout */
  additions: {
    Beginner: string[];
    Intermediate: string[];
    Advanced: string[];
  };
  /** Optional cardio / finisher section to add after main workout */
  finisher: {
    Beginner: string[];
    Intermediate: string[];
    Advanced: string[];
  } | null;
  /** Training notes displayed in a callout */
  trainingNotes: string[];
}

export const goalModifiers: Record<WorkoutGoal, GoalModifier> = {

  /* ─── BUILD MUSCLE (Hypertrophy) ─── */
  'Build Muscle': {
    label: 'Hypertrophy Focus',
    emoji: '💪',
    restPeriod: '60–90 seconds between sets',
    tempo: '3-1-2 tempo (3s eccentric, 1s pause, 2s concentric)',
    repScheme: {
      Beginner: '3 sets × 10-12 reps (moderate weight)',
      Intermediate: '4 sets × 8-12 reps (challenging weight)',
      Advanced: '4-5 sets × 6-10 reps (heavy weight, progressive overload)',
    },
    additions: {
      Beginner: [
        'Slow Negatives on last set of each exercise (4-5s down)',
      ],
      Intermediate: [
        'Drop set on final exercise — reduce weight 30%, continue to failure',
        'Pause reps on compound lifts — 2s pause at bottom',
      ],
      Advanced: [
        'Mechanical drop set — reduce weight twice, no rest between',
        'Rest-pause on last compound set — hit failure, rest 15s, go again',
        'Forced negatives with partner on final bench/squat set',
      ],
    },
    finisher: null,
    trainingNotes: [
      '🎯 Aim for progressive overload — add weight or reps each week',
      '⏱️ Rest 60-90s between sets to maximize hypertrophy',
      '🍗 Eat in a caloric surplus with 1.6-2.2g protein per kg bodyweight',
      '🛏️ Sleep 7-9 hours — muscles grow during recovery',
    ],
  },

  /* ─── LOSE FAT (Fat Loss / Conditioning) ─── */
  'Lose Fat': {
    label: 'Fat Burn & Conditioning',
    emoji: '🔥',
    restPeriod: '30–45 seconds between sets (keep heart rate elevated)',
    tempo: '2-0-1 tempo (fast pace, controlled form)',
    repScheme: {
      Beginner: '3 sets × 12-15 reps (lighter weight, shorter rest)',
      Intermediate: '3-4 sets × 12-15 reps (superset pairs where possible)',
      Advanced: '4 sets × 10-15 reps (tri-sets and giant sets)',
    },
    additions: {
      Beginner: [
        'Superset pairs — alternate push/pull exercises with no rest between',
      ],
      Intermediate: [
        'Tri-set: Combine 3 exercises back-to-back, rest only after all 3',
        'AMRAP on final set of each exercise (As Many Reps As Possible)',
      ],
      Advanced: [
        'Giant set: 4 exercises back-to-back × 3 rounds, rest 60s between rounds',
        'Tabata finisher — 20s work / 10s rest × 8 rounds on final exercise',
      ],
    },
    finisher: {
      Beginner: [
        'Incline Walk on Treadmill – 10 min (speed 3.5, incline 8)',
        'Core circuit: Plank 30s → Mountain Climbers 30s → Rest 30s × 2',
      ],
      Intermediate: [
        'Stairmaster or Rowing Machine – 10 min (moderate intensity)',
        'Core superset: Cable Crunch 15 reps + Hanging Knee Raises 12 reps × 3',
        'Jump Rope – 3 min continuous',
      ],
      Advanced: [
        'Assault Bike or Rowing – 12 min HIIT (30s sprint / 30s easy)',
        'Sled Push – 4×20 meters (heavy)',
        'Battle Ropes – 4×30s (alternating waves)',
        'Burpees – 3×10',
      ],
    },
    trainingNotes: [
      '🔥 Keep rest short (30-45s) to maintain an elevated heart rate',
      '🏃 Add 10-15 min of cardio finisher after every session',
      '🥗 Maintain a caloric deficit (300-500 cal below maintenance)',
      '💧 Stay hydrated — drink at least 3L water daily',
    ],
  },

  /* ─── IMPROVE ENDURANCE ─── */
  'Improve Endurance': {
    label: 'Endurance & Stamina',
    emoji: '🏃',
    restPeriod: '20–30 seconds between sets (circuit style)',
    tempo: '1-0-1 tempo (fast, controlled reps)',
    repScheme: {
      Beginner: '2-3 sets × 15-20 reps (light weight, focus on form)',
      Intermediate: '3 sets × 15-20 reps (circuit style — minimal rest)',
      Advanced: '3-4 sets × 15-25 reps (circuit or EMOM style)',
    },
    additions: {
      Beginner: [
        'Circuit style: Do all exercises in order, rest 90s, repeat 2x',
      ],
      Intermediate: [
        'EMOM format: 1 exercise Every Minute On the Minute, rotate through',
        'Add 30s isometric hold on final set of each exercise',
      ],
      Advanced: [
        'EMOM: Alternate between 2 exercises, 12 reps each, for 10 min',
        'Ladder set: 2-4-6-8-10-8-6-4-2 reps with no rest',
        '100 rep challenge: Pick one exercise, complete 100 reps total (any set breakdown)',
      ],
    },
    finisher: {
      Beginner: [
        'Stationary Bike – 15 min (steady state, moderate pace)',
        'Walking Lunges – 3×20 steps (bodyweight)',
      ],
      Intermediate: [
        'Rowing Machine – 2000m for time',
        'Treadmill Intervals – 1 min jog / 30s sprint × 8',
        'Box Step-ups – 3×15 each leg',
      ],
      Advanced: [
        'Assault Bike – 30 cal for time, rest 2 min, repeat 3x',
        'Sprint Intervals on Treadmill – 30s sprint / 30s rest × 10',
        'Farmer\'s Walk – 4×40 meters (heavy dumbbells)',
        'Tire Flips or Sled Drags – 4×30s',
      ],
    },
    trainingNotes: [
      '🏃 Use lighter weights and higher reps (15-20+) to build muscular endurance',
      '⏱️ Keep rest to 20-30 seconds — circuit-style training is ideal',
      '❤️ Monitor heart rate — aim to stay in zone 3-4 (70-85% max HR)',
      '📈 Progressively increase volume (total reps) each week',
    ],
  },

  /* ─── STAY ACTIVE (General Fitness) ─── */
  'Stay Active': {
    label: 'General Fitness & Wellness',
    emoji: '✨',
    restPeriod: '45–60 seconds between sets',
    tempo: '2-1-2 tempo (moderate, controlled pace)',
    repScheme: {
      Beginner: '2-3 sets × 10-12 reps (comfortable weight)',
      Intermediate: '3 sets × 10-12 reps (moderate weight)',
      Advanced: '3-4 sets × 10-12 reps (moderate-heavy weight)',
    },
    additions: {
      Beginner: [
        'Focus on full range of motion and proper breathing',
      ],
      Intermediate: [
        'Add a balance exercise: Single-leg Romanian Deadlift – 3×8 each',
        'Mobility work between sets: hip circles, shoulder pass-throughs',
      ],
      Advanced: [
        'Unilateral work: Replace one bilateral exercise with single-arm/leg variant',
        'Add a functional movement: Turkish Get-up – 2×3 each side',
      ],
    },
    finisher: {
      Beginner: [
        'Leisurely walk on Treadmill – 10 min (incline 3, speed 3.0)',
      ],
      Intermediate: [
        'Light jog or cycling – 10 min',
        'Mobility flow – 5 min (hip openers, shoulder stretches)',
      ],
      Advanced: [
        'Active recovery: Light cycling or rowing – 10 min',
        'Yoga flow – Sun Salutations × 5 rounds',
      ],
    },
    trainingNotes: [
      '✨ Focus on proper form over heavy weight — quality > quantity',
      '🎯 Consistency is king — aim for 3-4 sessions per week',
      '😊 Enjoy the process — pick exercises you actually like!',
      '🧘 Include 5-10 min of stretching/mobility daily',
    ],
  },

  /* ─── INCREASE FLEXIBILITY ─── */
  'Increase Flexibility': {
    label: 'Flexibility & Mobility Focus',
    emoji: '🧘',
    restPeriod: '45–60 seconds between sets (use rest for stretching)',
    tempo: '3-2-3 tempo (slow, full range of motion)',
    repScheme: {
      Beginner: '2-3 sets × 10-12 reps (light weight, FULL range of motion)',
      Intermediate: '3 sets × 10-12 reps (slow tempo, deep stretch at bottom)',
      Advanced: '3-4 sets × 8-12 reps (loaded stretches, paused reps)',
    },
    additions: {
      Beginner: [
        'Between every set: 30s static stretch of the working muscle',
        'Use full range of motion — don\'t cut reps short',
      ],
      Intermediate: [
        'Loaded stretches: Hold the bottom position for 3s on every rep',
        'Intra-set stretching: 30s stretch between sets on every exercise',
        'Add band pull-aparts between all pressing sets – 15 reps',
      ],
      Advanced: [
        'Jefferson curls (light barbell) – 3×8 slow reps',
        'Loaded progressive stretch: Hold bottom for 5s on last 3 reps',
        'PNF stretching between sets: Contract-relax method, 2 rounds per muscle',
        'Deep squat hold with plate – 3×30s',
      ],
    },
    finisher: {
      Beginner: [
        'Full body stretch routine – 10 min (hold each stretch 30-45s)',
        'Foam roller on all major muscle groups – 5 min',
      ],
      Intermediate: [
        'Yoga flow: Downward Dog → Cobra → Pigeon × 3 rounds per side',
        'Foam roller + lacrosse ball work – 8 min',
        'Band-assisted hamstring and hip stretches – 2 min each',
      ],
      Advanced: [
        'PNF stretching protocol: Contract 10s → Relax → Deeper stretch 30s × 3 rounds per muscle',
        'Loaded stretch circuit: Deep goblet squat hold, hang from bar, deep lunge hold – 45s each × 2',
        'Foam roller + lacrosse ball on trigger points – 10 min',
      ],
    },
    trainingNotes: [
      '🧘 Use a slow tempo (3-2-3) to maximize time under stretch',
      '🔄 Stretch the working muscle for 30s between every set',
      '📏 Focus on FULL range of motion — go deeper, not heavier',
      '♨️ Warm muscles stretch better — always stretch after warm-up, never cold',
    ],
  },
};
