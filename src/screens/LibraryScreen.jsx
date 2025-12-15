import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { colors } from '../theme/colors';

export default function LibraryScreen() {
  return (
    <View style={styles.screen}>
      <Header />
      <Text style={styles.sectionTitle}>Your Library</Text>
      <View style={styles.playlistRow}>
        <Image source={require('../../assets/ChillVibesPlaylist.png')} style={styles.art} />
        <Text style={styles.cardTitle}>Chill Vibes</Text>
      </View>
      <View style={styles.playlistRow}>
        <Image source={require('../../assets/WorkoutMixPlaylist.png')} style={styles.art} />
        <Text style={styles.cardTitle}>Workout Mix</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, alignItems: 'center', padding: 20 },
  sectionTitle: { fontSize: 18, color: colors.text, marginBottom: 12, fontWeight: '600' },
  playlistRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  art: { width: 60, height: 60, borderRadius: 8 },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
});