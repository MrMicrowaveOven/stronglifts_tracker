import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, type, spacing, radius } from '../theme';

const STATUS_LABEL = { pr: 'Completed', retry: 'Missed reps', deload: 'Deloaded' };
const STATUS_COLOR = { pr: colors.success, retry: colors.chalkMuted, deload: colors.fail };

export default function HistoryScreen({ state }) {
  const sessions = [...state.sessions].reverse();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing(5), paddingBottom: spacing(20) }}>
      <Text style={type.label}>Current Working Weights</Text>
      <View style={styles.currentGrid}>
        {Object.values(state.lifts).map((lift) => (
          <View key={lift.name} style={styles.currentCard}>
            <Text style={type.caption}>{lift.name}</Text>
            <Text style={styles.currentWeight}>
              {lift.weight[state.units]} {state.units}
            </Text>
            {lift.consecutiveFails > 0 && (
              <Text style={styles.failNote}>{lift.consecutiveFails}/3 fails</Text>
            )}
          </View>
        ))}
      </View>

      <Text style={[type.label, { marginTop: spacing(6) }]}>Session History</Text>
      {sessions.length === 0 && (
        <Text style={[type.bodyMuted, { marginTop: spacing(2) }]}>
          No workouts logged yet. Finish your first session to see it here.
        </Text>
      )}

      {sessions.map((session, i) => (
        <View key={i} style={styles.sessionCard}>
          <View style={styles.sessionHeader}>
            <Text style={type.h2}>Workout {session.workout}</Text>
            <Text style={type.caption}>
              {new Date(session.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
            </Text>
          </View>
          {Object.entries(session.results).map(([key, r]) => (
            <View key={key} style={styles.resultRow}>
              <Text style={styles.resultLift}>{key}</Text>
              <Text style={styles.resultWeight}>
                {r.weightUsed} {session.units}
              </Text>
              <Text style={[styles.resultStatus, { color: STATUS_COLOR[r.status] }]}>
                {STATUS_LABEL[r.status]}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  currentGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing(2), marginTop: spacing(2) },
  currentCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing(3),
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: '30%',
    flexGrow: 1,
  },
  currentWeight: { color: colors.pr, fontWeight: '800', fontSize: 18, marginTop: 4 },
  failNote: { color: colors.fail, fontSize: 11, fontWeight: '700', marginTop: 2 },
  sessionCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(3),
    borderWidth: 1,
    borderColor: colors.border,
  },
  sessionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing(2) },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  resultLift: { color: colors.chalkMuted, fontSize: 13, textTransform: 'capitalize', flex: 1 },
  resultWeight: { color: colors.chalk, fontSize: 13, fontWeight: '700', width: 80, textAlign: 'right' },
  resultStatus: { fontSize: 12, fontWeight: '700', width: 100, textAlign: 'right' },
});
