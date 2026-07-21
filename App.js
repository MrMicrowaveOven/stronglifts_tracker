import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, type } from './src/theme';
import { loadState, saveState, resetState } from './src/storage';
import HomeScreen from './src/screens/HomeScreen';
import WorkoutScreen from './src/screens/WorkoutScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const TABS = [
  { key: 'home', label: 'Today' },
  { key: 'history', label: 'History' },
  { key: 'settings', label: 'Settings' },
];

export default function App() {
  const [state, setState] = useState(null);
  const [tab, setTab] = useState('home');
  const [inWorkout, setInWorkout] = useState(false);

  useEffect(() => {
    loadState().then(setState);
  }, []);

  const persist = useCallback((next) => {
    setState(next);
    saveState(next);
  }, []);

  if (!state) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator color={colors.chalk} />
      </SafeAreaView>
    );
  }

  const handleFinishWorkout = (patch) => {
    persist({ ...state, ...patch });
    setInWorkout(false);
    setTab('history');
  };

  const handleReset = async () => {
    const fresh = await resetState();
    setState(fresh);
  };

  const handleSwitchWorkout = (letter) => {
    persist({ ...state, nextWorkout: letter });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="light" />

      {inWorkout ? (
        <WorkoutScreen state={state} onFinish={handleFinishWorkout} onCancel={() => setInWorkout(false)} />
      ) : (
        <>
          <View style={styles.header}>
            <Text style={styles.brand}>IRON LOG</Text>
            <Text style={type.caption}>Stronglifts 5×5</Text>
          </View>

          <View style={{ flex: 1 }}>
            {tab === 'home' && <HomeScreen state={state} onStartWorkout={() => setInWorkout(true)} onSwitchWorkout={handleSwitchWorkout} />}
            {tab === 'history' && <HistoryScreen state={state} />}
            {tab === 'settings' && <SettingsScreen state={state} onUpdate={persist} onReset={handleReset} />}
          </View>

          <View style={styles.tabBar}>
            {TABS.map((t) => (
              <TouchableOpacity key={t.key} style={styles.tabBtn} onPress={() => setTab(t.key)}>
                <Text style={[styles.tabLabel, tab === t.key && styles.tabLabelActive]}>{t.label}</Text>
                {tab === t.key && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  loading: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: { color: colors.chalk, fontWeight: '900', fontSize: 18, letterSpacing: 2 },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  tabLabel: { color: colors.chalkMuted, fontWeight: '700', fontSize: 13 },
  tabLabelActive: { color: colors.chalk },
  tabIndicator: { marginTop: 6, height: 3, width: 24, borderRadius: 2, backgroundColor: colors.pr },
});
