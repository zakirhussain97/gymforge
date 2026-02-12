import './styles/main.css';

import type {
  ExperienceLevel,
  WorkoutDuration,
  WorkoutGoal,
  WorkoutSplit,
} from './types/workout.ts';
import { generateRoutineHTML, validateInputs } from './utils/generator.ts';
import { initRouter } from './router.ts';

/* ──────────────────────────────────────
 * DOM References
 * ────────────────────────────────────── */

const goalSelect = document.getElementById('goal') as HTMLSelectElement;
const experienceSelect = document.getElementById('experience') as HTMLSelectElement;
const timeSelect = document.getElementById('time') as HTMLSelectElement;
const splitSelect = document.getElementById('type') as HTMLSelectElement;
const generateBtn = document.getElementById('generateBtn') as HTMLButtonElement;
const outputDiv = document.getElementById('output') as HTMLDivElement;
const appCard = document.getElementById('app-card') as HTMLDivElement;

/* ──────────────────────────────────────
 * Generate Routine Handler
 * ────────────────────────────────────── */

function handleGenerate(): void {
  const goal = goalSelect.value;
  const experience = experienceSelect.value;
  const time = timeSelect.value;
  const split = splitSelect.value;

  // Validation — shake card if any field is empty
  if (!validateInputs(goal, experience, time, split)) {
    appCard.classList.add('shake');
    setTimeout(() => appCard.classList.remove('shake'), 400);
    return;
  }

  // Show loading spinner
  generateBtn.classList.add('loading');
  generateBtn.disabled = true;

  // Simulate brief loading delay for UX
  setTimeout(() => {
    generateBtn.classList.remove('loading');
    generateBtn.disabled = false;

    // Build and render the routine
    const html = generateRoutineHTML({
      goal: goal as WorkoutGoal,
      experience: experience as ExperienceLevel,
      time: time as WorkoutDuration,
      split: split as WorkoutSplit,
    });

    outputDiv.style.display = 'block';
    outputDiv.innerHTML = html;

    // Smooth scroll to the result
    outputDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 800);
}

/* ──────────────────────────────────────
 * Event Listeners
 * ────────────────────────────────────── */

generateBtn.addEventListener('click', handleGenerate);

/* ──────────────────────────────────────
 * Navbar — Hamburger Toggle
 * ────────────────────────────────────── */

const navHamburger = document.getElementById('navHamburger');
const navLinks = document.getElementById('navLinks');

if (navHamburger && navLinks) {
  navHamburger.addEventListener('click', () => {
    navHamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navHamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// Navbar scroll shadow
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

/* ──────────────────────────────────────
 * Initialize Router
 * ────────────────────────────────────── */

initRouter();
