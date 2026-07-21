import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { calculatePlates } from '../logic/plates';

// Just the "what to load" line, no graphic — same math as before, far less space.
export default function PlateBreakdown({ targetWeight, barWeight, availablePlates, units }) {
  const { perSide, achievable, remainder } = calculatePlates(targetWeight, barWeight, availablePlates);

  if (!achievable) {
    return (
      <Text style={styles.warning}>
        Can't hit this exactly — off by {remainder.toFixed(1)} {units}
      </Text>
    );
  }

  if (perSide.length === 0) {
    return <Text style={styles.text}>Empty bar ({barWeight} {units})</Text>;
  }

  return (
    <Text style={styles.text}>
      Per side: {perSide.map((p) => `${p.count}×${p.plate}`).join('  ')}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 12, color: colors.chalkMuted, fontWeight: '600' },
  warning: { fontSize: 12, color: colors.fail, fontWeight: '700' },
});
