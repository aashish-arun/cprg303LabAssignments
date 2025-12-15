import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { colors } from '../theme/colors';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.screen}>
      <Header />
      <Text style={styles.sectionTitle}>Settings</Text>

      <View style={styles.settingRow}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          thumbColor={darkMode ? colors.accent : colors.subtleText}
        />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.label}>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          thumbColor={notifications ? colors.accent : colors.subtleText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: 20 },
  sectionTitle: { fontSize: 18, color: colors.text, marginBottom: 20, fontWeight: '600' },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  label: { color: colors.text, fontSize: 16 },
  subtle: { color: colors.subtleText, fontSize: 14 },
});