import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

const PRESETS = [90, 180, 300]; // seconds: 1:30, 3:00, 5:00

export default function RestTimer({ onDismiss }) {
  const [duration, setDuration] = useState(180);
  const [remaining, setRemaining] = useState(180);
  const [running, setRunning] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const pick = (secs) => {
    clearInterval(intervalRef.current);
    setDuration(secs);
    setRemaining(secs);
    setRunning(true);
  };

  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, '0');
  const done = remaining === 0;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={[styles.digits, done && { color: colors.success }]}>
          {mm}:{ss}
        </Text>
        <View style={styles.presetRow}>
          {PRESETS.map((p) => (
            <TouchableOpacity key={p} onPress={() => pick(p)} style={[styles.presetBtn, duration === p && styles.presetBtnActive]}>
              <Text style={[styles.presetText, duration === p && { color: colors.chalk }]}>{p / 60}:00</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => setRunning((r) => !r)}>
            <Text style={styles.iconBtnText}>{running ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={onDismiss}>
            <Text style={styles.iconBtnText}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  digits: { color: colors.chalk, fontWeight: '800', fontSize: 22, width: 58 },
  presetRow: { flexDirection: 'row', gap: 4, flex: 1 },
  presetBtn: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  presetBtnActive: { backgroundColor: colors.info, borderColor: colors.info },
  presetText: { color: colors.chalkMuted, fontWeight: '700', fontSize: 11 },
  actionRow: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconBtnText: { color: colors.chalk, fontWeight: '700', fontSize: 13 },
});
