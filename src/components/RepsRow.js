import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

// One row, one dot per set. Tap sequence per dot: unlogged -> target -> target-1
// -> ... -> 0 -> back to target. Compact by design — no grid, no keyboard.
export default function RepsRow({ targetReps, loggedReps, onChange }) {
  const cycle = (current) => {
    if (current === null || current === undefined) return targetReps;
    if (current === 0) return targetReps;
    return current - 1;
  };

  return (
    <View style={styles.row}>
      {loggedReps.map((reps, idx) => {
        const logged = reps !== null && reps !== undefined;
        const isFull = reps === targetReps;
        return (
          <TouchableOpacity
            key={idx}
            onPress={() => onChange(idx, cycle(reps))}
            style={[
              styles.dot,
              logged && (isFull ? styles.dotSuccess : styles.dotPartial),
            ]}
          >
            <Text style={[styles.dotText, logged && styles.dotTextActive]}>
              {logged ? reps : '–'}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: 20, marginBottom: 10,
    justifyContent: "space-between"
  },
  dot: {
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  dotSuccess: { backgroundColor: colors.success, borderColor: colors.success },
  dotPartial: { backgroundColor: colors.fail, borderColor: colors.fail },
  dotText: { color: colors.chalkFaint, fontWeight: '700', fontSize: 15 },
  dotTextActive: { color: colors.chalk },
});
