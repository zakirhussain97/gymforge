import type {
  ExperienceLevel,
  WorkoutConfig,
  WorkoutGoal,
  WorkoutSplit,
} from '../types/workout.ts';
import { exercises } from '../data/exercises.ts';
import { warmups } from '../data/warmups.ts';
import { cooldowns } from '../data/cooldowns.ts';
import { proTips } from '../data/tips.ts';
import { goalModifiers } from '../data/goalModifiers.ts';

/**
 * Validate that all form inputs have been selected.
 * Returns `true` if valid, `false` otherwise.
 */
export function validateInputs(
  goal: string,
  experience: string,
  time: string,
  split: string,
): boolean {
  return Boolean(goal && experience && time && split);
}

/**
 * Build the HTML string for the generated workout routine.
 * The output now varies significantly based on the user's selected goal.
 */
export function generateRoutineHTML(config: WorkoutConfig): string {
  const { goal, experience, time, split } = config;

  const workoutExercises = exercises[split]?.[experience] ?? [
    'Barbell Squat – 3×10',
    'Bench Press – 3×10',
    'Barbell Row – 3×10',
  ];

  const warmupList = warmups[split] ?? warmups['Full Body'];
  const cooldownList = cooldowns[split] ?? cooldowns['Full Body'];
  const tip = proTips[goal as WorkoutGoal] ?? proTips['Stay Active'];
  const modifier = goalModifiers[goal as WorkoutGoal] ?? goalModifiers['Stay Active'];

  const renderList = (items: string[]): string =>
    items.map((item) => `<li class="exercise-item">${item}</li>`).join('');

  // Goal-specific additions for the selected level
  const additions = modifier.additions[experience as ExperienceLevel] ?? [];

  // Goal-specific finisher for the selected level
  const finisher = modifier.finisher?.[experience as ExperienceLevel] ?? [];

  // Training notes
  const notes = modifier.trainingNotes;

  return `
    <div class="output-header">
      <span style="font-size:1.2rem">📋</span>
      <h2>Your Gym Workout Plan — ${split} Day</h2>
      <span class="goal-badge">${modifier.emoji} ${modifier.label}</span>
    </div>
    <div class="output-body">
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-label">Goal</div>
          <div class="stat-value">${goal}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Level</div>
          <div class="stat-value">${experience}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Split</div>
          <div class="stat-value">${split}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Duration</div>
          <div class="stat-value">${time}</div>
        </div>
      </div>

      <!-- Goal-specific training parameters -->
      <div class="goal-params">
        <div class="param-item">
          <span class="param-label">📐 Rep Scheme</span>
          <span class="param-value">${modifier.repScheme[experience as ExperienceLevel]}</span>
        </div>
        <div class="param-item">
          <span class="param-label">⏱️ Rest Period</span>
          <span class="param-value">${modifier.restPeriod}</span>
        </div>
        <div class="param-item">
          <span class="param-label">🎚️ Tempo</span>
          <span class="param-value">${modifier.tempo}</span>
        </div>
      </div>

      <div class="section-block">
        <div class="section-title">
          <span class="section-emoji">🔥</span> Warm-up
        </div>
        <ul class="exercise-list">${renderList(warmupList)}</ul>
      </div>

      <div class="section-block">
        <div class="section-title">
          <span class="section-emoji">🏋️</span> Main Workout (${split})
        </div>
        <ul class="exercise-list">${renderList(workoutExercises)}</ul>
      </div>

      ${additions.length > 0 ? `
      <div class="section-block goal-section">
        <div class="section-title">
          <span class="section-emoji">${modifier.emoji}</span> ${modifier.label} — Techniques
        </div>
        <ul class="exercise-list">${renderList(additions)}</ul>
      </div>
      ` : ''}

      ${finisher.length > 0 ? `
      <div class="section-block finisher-section">
        <div class="section-title">
          <span class="section-emoji">🚀</span> Cardio Finisher
        </div>
        <ul class="exercise-list">${renderList(finisher)}</ul>
      </div>
      ` : ''}

      <div class="section-block">
        <div class="section-title">
          <span class="section-emoji">🧊</span> Cool-down & Stretching
        </div>
        <ul class="exercise-list">${renderList(cooldownList)}</ul>
      </div>

      <!-- Training Notes -->
      <div class="training-notes">
        <div class="notes-title">📝 Training Notes for "${goal}"</div>
        <ul class="notes-list">
          ${notes.map((note) => `<li>${note}</li>`).join('')}
        </ul>
      </div>

      <div class="motivation-badge">${tip}</div>

      <div class="motivation-badge" style="background:linear-gradient(135deg,rgba(255,143,0,0.08),rgba(255,82,48,0.04));border-color:rgba(255,143,0,0.15);color:#ffb800;">
        🚀 You're dedicating ${time} to your "${goal}" goal with a ${split} workout — let's crush it!
      </div>
    </div>
  `;
}

/**
 * Resolve a split option value that may contain HTML entities back to its
 * typed equivalent. For example `"Arms &amp; Shoulders"` → `"Arms & Shoulders"`.
 */
export function decodeSplitValue(raw: string): WorkoutSplit {
  const decoded = raw
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  return decoded as WorkoutSplit;
}
