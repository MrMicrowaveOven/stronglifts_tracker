// Stronglifts 5x5 program rules.
// Workout A: Squat 5x5, Bench Press 5x5, Barbell Row 5x5
// Workout B: Squat 5x5, Overhead Press 5x5, Deadlift 1x5
// Progression: +5lb/2.5kg per successful session (squat/bench/row/ohp), +10lb/5kg (deadlift)
// Deload: after 3 consecutive failures on a lift, cut 10% off that lift's weight

export const WORKOUTS = {
  A: [
    { key: 'squat', sets: 5, reps: 5 },
    { key: 'bench', sets: 5, reps: 5 },
    { key: 'row', sets: 5, reps: 5 },
  ],
  B: [
    { key: 'squat', sets: 5, reps: 5 },
    { key: 'ohp', sets: 5, reps: 5 },
    { key: 'deadlift', sets: 1, reps: 5 },
  ],
};

export function getWorkoutPlan(letter, lifts, units) {
  return WORKOUTS[letter].map((slot) => ({
    ...slot,
    name: lifts[slot.key].name,
    weight: lifts[slot.key].weight[units],
  }));
}

// Round a weight to the nearest sensible plate increment for the unit.
export function roundToPlate(weight, units) {
  const step = units === 'kg' ? 2.5 : 5;
  return Math.round(weight / step) * step;
}

// Given the completed sets for one lift (array of {reps} for each set performed),
// determine whether the lift was a full success (every set hit the target reps).
export function isLiftSuccess(completedSets, targetReps) {
  return completedSets.length > 0 && completedSets.every((s) => s.reps >= targetReps);
}

// Apply progression/deload to a single lift's state after a session.
// Returns the updated lift object (new weight + consecutiveFails) and a status tag
// ('pr' | 'retry' | 'deload') for UI feedback.
export function applyProgression(lift, units, success) {
  if (success) {
    const newWeight = { ...lift.weight, [units]: lift.weight[units] + lift.increment[units] };
    return {
      lift: { ...lift, weight: newWeight, consecutiveFails: 0 },
      status: 'pr',
    };
  }

  const fails = lift.consecutiveFails + 1;
  if (fails >= 3) {
    const deloaded = roundToPlate(lift.weight[units] * 0.9, units);
    const newWeight = { ...lift.weight, [units]: deloaded };
    return {
      lift: { ...lift, weight: newWeight, consecutiveFails: 0 },
      status: 'deload',
    };
  }

  return {
    lift: { ...lift, consecutiveFails: fails },
    status: 'retry',
  };
}

export function nextLetter(letter) {
  return letter === 'A' ? 'B' : 'A';
}
