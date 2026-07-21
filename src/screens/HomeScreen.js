import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, type, spacing, radius } from '../theme';
import { getWorkoutPlan } from '../logic/program';
import PlateBreakdown from '../components/PlateBreakdown';

export default function HomeScreen({ state, onStartWorkout, onSwitchWorkout }) {
  const plan = getWorkoutPlan(state.nextWorkout, state.lifts, state.units);
  const sessionCount = state.sessions.length;
  const otherWorkout = state.nextWorkout === 'A' ? 'B' : 'A';

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing(5), paddingBottom: spacing(20) }}>
      <View style={styles.topRow}>
        <View>
          <Text style={type.label}>Session {sessionCount + 1}</Text>
          <Text style={type.display}>Workout {state.nextWorkout}</Text>
        </View>
        <TouchableOpacity style={styles.switchBtn} onPress={() => onSwitchWorkout(otherWorkout)}>
          <Text style={styles.switchBtnText}>Switch to{'\n'}Workout {otherWorkout}</Text>
        </TouchableOpacity>
      </View>
      <Text style={type.bodyMuted}>
        {state.nextWorkout === 'A' ? 'Squat · Bench · Row' : 'Squat · Overhead Press · Deadlift'}
      </Text>

      <View style={{ marginTop: spacing(6) }}>
        {plan.map((slot) => (
          <View key={slot.key} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={type.h2}>{slot.name}</Text>
              <Text style={styles.weightText}>
                {slot.weight} {state.units}
              </Text>
            </View>
            <Text style={type.caption}>
              {slot.sets} × {slot.reps}
            </Text>
            <PlateBreakdown
              targetWeight={slot.weight}
              barWeight={state.barWeight[state.units]}
              availablePlates={state.availablePlates[state.units]}
              units={state.units}
            />
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={onStartWorkout}>
        <Text style={styles.startBtnText}>Start Workout {state.nextWorkout}</Text>
      </TouchableOpacity>

      <Text style={styles.footnote}>
        Rest 3–5 min between sets. Warm up with the empty bar first. If you fail a set, keep the
        weight the same next time — three fails in a row triggers an automatic 10% deload.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  switchBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing(3),
    paddingVertical: spacing(2),
    marginTop: spacing(1),
  },
  switchBtnText: { color: colors.chalkMuted, fontWeight: '700', fontSize: 12, textAlign: 'center' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginBottom: spacing(3),
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  weightText: { color: colors.pr, fontWeight: '800', fontSize: 18 },
  startBtn: {
    backgroundColor: colors.success,
    borderRadius: radius.lg,
    paddingVertical: spacing(4),
    alignItems: 'center',
    marginTop: spacing(4),
  },
  startBtnText: { color: colors.chalk, fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
  footnote: { color: colors.chalkFaint, fontSize: 12, marginTop: spacing(5), lineHeight: 18 },
});
