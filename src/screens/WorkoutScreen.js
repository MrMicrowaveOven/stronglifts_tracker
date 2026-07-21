import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, type, spacing, radius } from '../theme';
import { getWorkoutPlan, isLiftSuccess, applyProgression, nextLetter } from '../logic/program';
import PlateBreakdown from '../components/PlateBreakdown';
import RepsRow from '../components/RepsRow';
import RestTimer from '../components/RestTimer';

export default function WorkoutScreen({ state, onFinish, onCancel }) {
  const plan = getWorkoutPlan(state.nextWorkout, state.lifts, state.units);
  // logs[liftKey] = array of reps (or null) per set
  const [logs, setLogs] = useState(() =>
    Object.fromEntries(plan.map((slot) => [slot.key, Array(slot.sets).fill(null)]))
  );
  const [showTimer, setShowTimer] = useState(false);

  const logSet = (liftKey, setIdx, reps) => {
    setLogs((prev) => {
      const updated = { ...prev, [liftKey]: [...prev[liftKey]] };
      updated[liftKey][setIdx] = reps;
      return updated;
    });
    setShowTimer(true);
  };

  const allLogged = plan.every((slot) => logs[slot.key].every((r) => r !== null));

  const finishWorkout = () => {
    const results = {};
    const updatedLifts = { ...state.lifts };
    const summary = [];

    plan.forEach((slot) => {
      const completedSets = logs[slot.key].map((reps) => ({ reps: reps ?? 0 }));
      const success = isLiftSuccess(completedSets, slot.reps);
      const { lift, status } = applyProgression(state.lifts[slot.key], state.units, success);
      updatedLifts[slot.key] = lift;
      results[slot.key] = { status, reps: logs[slot.key], weightUsed: slot.weight };
      summary.push(`${slot.name}: ${status === 'pr' ? 'up next time' : status === 'deload' ? 'deload -10%' : 'retry same weight'}`);
    });

    const session = {
      date: new Date().toISOString(),
      workout: state.nextWorkout,
      units: state.units,
      results,
    };

    Alert.alert('Workout logged', summary.join('\n'), [
      {
        text: 'Done',
        onPress: () =>
          onFinish({
            lifts: updatedLifts,
            nextWorkout: nextLetter(state.nextWorkout),
            sessions: [...state.sessions, session],
          }),
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing(4), paddingBottom: spacing(10) }}>
        <View style={styles.headerRow}>
          <Text style={type.h1}>Workout {state.nextWorkout}</Text>
          <TouchableOpacity onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>

        {plan.map((slot) => (
          <View key={slot.key} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={type.h2}>{slot.name}</Text>
              <Text style={styles.weightText}>
                {slot.weight} {state.units}
              </Text>
            </View>

            <PlateBreakdown
              targetWeight={slot.weight}
              barWeight={state.barWeight[state.units]}
              availablePlates={state.availablePlates[state.units]}
              units={state.units}
            />

            <View style={{ marginTop: spacing(2) }}>
              <RepsRow
                targetReps={slot.reps}
                loggedReps={logs[slot.key]}
                onChange={(idx, reps) => logSet(slot.key, idx, reps)}
              />
            </View>
          </View>
        ))}

        {showTimer && (
          <View style={{ marginBottom: spacing(3) }}>
            <RestTimer onDismiss={() => setShowTimer(false)} />
          </View>
        )}

        <TouchableOpacity
          style={[styles.finishBtn, !allLogged && styles.finishBtnDisabled]}
          disabled={!allLogged}
          onPress={finishWorkout}
        >
          <Text style={styles.finishBtnText}>{allLogged ? 'Finish Workout' : 'Log all sets to finish'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing(3) },
  cancelText: { color: colors.fail, fontWeight: '700' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing(3),
    marginBottom: spacing(2.5),
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  weightText: { color: colors.pr, fontWeight: '800', fontSize: 16 },
  finishBtn: {
    backgroundColor: colors.success,
    borderRadius: radius.lg,
    paddingVertical: spacing(3.5),
    alignItems: 'center',
    marginTop: spacing(1),
  },
  finishBtnDisabled: { backgroundColor: colors.surfaceRaised },
  finishBtnText: { color: colors.chalk, fontWeight: '800', fontSize: 16 },
});
