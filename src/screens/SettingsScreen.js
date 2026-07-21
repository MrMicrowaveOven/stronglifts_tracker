import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Alert, Share } from 'react-native';
import { colors, type, spacing, radius } from '../theme';
import { exportPayload, parseImport } from '../logic/backup';

export default function SettingsScreen({ state, onUpdate, onReset }) {
  const [importText, setImportText] = useState('');

  const setUnits = (units) => onUpdate({ ...state, units });

  const setLiftWeight = (key, text) => {
    const val = parseFloat(text);
    const updatedLifts = { ...state.lifts };
    updatedLifts[key] = {
      ...updatedLifts[key],
      weight: { ...updatedLifts[key].weight, [state.units]: Number.isFinite(val) ? val : 0 },
    };
    onUpdate({ ...state, lifts: updatedLifts });
  };

  const setBarWeight = (text) => {
    const val = parseFloat(text);
    onUpdate({ ...state, barWeight: { ...state.barWeight, [state.units]: Number.isFinite(val) ? val : 0 } });
  };

  const handleExport = async () => {
    try {
      await Share.share({ message: exportPayload(state) });
    } catch (e) {
      Alert.alert('Export failed', e.message || 'Something went wrong sharing your backup.');
    }
  };

  const handleImport = () => {
    let data;
    try {
      data = parseImport(importText);
    } catch (e) {
      Alert.alert('Import failed', e.message);
      return;
    }
    Alert.alert(
      'Import this backup?',
      'This replaces your current weights and workout history with the backup. This can\'t be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Import',
          style: 'destructive',
          onPress: () => {
            onUpdate({ ...state, ...data });
            setImportText('');
            Alert.alert('Restored', 'Your backup has been imported.');
          },
        },
      ]
    );
  };

  const confirmReset = () => {
    Alert.alert('Reset all progress?', 'This clears every logged workout and resets weights to starting values. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: onReset },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing(5), paddingBottom: spacing(20) }}>
      <Text style={type.label}>Units</Text>
      <View style={styles.toggleRow}>
        {['lb', 'kg'].map((u) => (
          <TouchableOpacity
            key={u}
            style={[styles.toggleBtn, state.units === u && styles.toggleBtnActive]}
            onPress={() => setUnits(u)}
          >
            <Text style={[styles.toggleText, state.units === u && styles.toggleTextActive]}>{u}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[type.label, { marginTop: spacing(6) }]}>Bar Weight ({state.units})</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(state.barWeight[state.units])}
        onChangeText={setBarWeight}
        placeholderTextColor={colors.chalkFaint}
      />

      <Text style={[type.label, { marginTop: spacing(6) }]}>Current Working Weights</Text>
      {Object.entries(state.lifts).map(([key, lift]) => (
        <View key={key} style={styles.liftRow}>
          <Text style={styles.liftName}>{lift.name}</Text>
          <TextInput
            style={styles.smallInput}
            keyboardType="numeric"
            value={String(lift.weight[state.units])}
            onChangeText={(t) => setLiftWeight(key, t)}
            placeholderTextColor={colors.chalkFaint}
          />
          <Text style={styles.unitLabel}>{state.units}</Text>
        </View>
      ))}

      <Text style={[type.label, { marginTop: spacing(6) }]}>Available Plates ({state.units})</Text>
      <Text style={type.bodyMuted}>
        {state.availablePlates[state.units].join(', ')} {state.units} — edit the array in
        src/storage.js to match your home gym or box.
      </Text>

      <Text style={[type.label, { marginTop: spacing(6) }]}>Backup & Restore</Text>
      <Text style={type.bodyMuted}>
        Export your weights and workout history as text you can save anywhere — Notes, email,
        a file. Worth doing before reinstalling or updating the app.
      </Text>
      <TouchableOpacity style={styles.exportBtn} onPress={handleExport}>
        <Text style={styles.exportBtnText}>Export Data</Text>
      </TouchableOpacity>

      <Text style={[type.caption, { marginTop: spacing(4) }]}>Restore from backup</Text>
      <TextInput
        style={styles.importInput}
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        placeholder="Paste your exported backup text here"
        placeholderTextColor={colors.chalkFaint}
        value={importText}
        onChangeText={setImportText}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity
        style={[styles.importBtn, !importText.trim() && styles.importBtnDisabled]}
        disabled={!importText.trim()}
        onPress={handleImport}
      >
        <Text style={styles.importBtnText}>Import</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetBtn} onPress={confirmReset}>
        <Text style={styles.resetBtnText}>Reset All Progress</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  toggleRow: { flexDirection: 'row', gap: spacing(2), marginTop: spacing(2) },
  toggleBtn: {
    paddingHorizontal: spacing(6),
    paddingVertical: spacing(2.5),
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleBtnActive: { backgroundColor: colors.info, borderColor: colors.info },
  toggleText: { color: colors.chalkMuted, fontWeight: '700' },
  toggleTextActive: { color: colors.chalk },
  input: {
    marginTop: spacing(2),
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing(3),
    color: colors.chalk,
    fontSize: 16,
    fontWeight: '700',
  },
  liftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing(2),
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing(3),
  },
  liftName: { color: colors.chalk, flex: 1, fontWeight: '600' },
  smallInput: {
    width: 70,
    textAlign: 'right',
    color: colors.chalk,
    fontWeight: '800',
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 2,
  },
  unitLabel: { color: colors.chalkMuted, marginLeft: spacing(2), fontSize: 12 },
  exportBtn: {
    marginTop: spacing(3),
    borderRadius: radius.lg,
    paddingVertical: spacing(3.5),
    alignItems: 'center',
    backgroundColor: colors.info,
  },
  exportBtnText: { color: colors.chalk, fontWeight: '800', fontSize: 15 },
  importInput: {
    marginTop: spacing(2),
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing(3),
    color: colors.chalk,
    fontSize: 12,
    fontFamily: 'monospace',
    minHeight: 100,
  },
  importBtn: {
    marginTop: spacing(2),
    borderRadius: radius.lg,
    paddingVertical: spacing(3.5),
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  importBtnDisabled: { opacity: 0.5 },
  importBtnText: { color: colors.chalk, fontWeight: '800', fontSize: 15 },
  resetBtn: {
    marginTop: spacing(8),
    borderRadius: radius.lg,
    paddingVertical: spacing(4),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.fail,
  },
  resetBtnText: { color: colors.fail, fontWeight: '800' },
});
