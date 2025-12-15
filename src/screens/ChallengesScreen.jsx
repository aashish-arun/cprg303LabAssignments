import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { colors } from '../theme/colors';
import { challenges } from '../data/mockContent';

export default function ChallengesScreen() {
  return (
    <View style={styles.screen}>
      <Header />
      <Text style={styles.sectionTitle}>This Week's Challenges</Text>
      {challenges.map((c) => {
        const pct = Math.round((c.current / c.target) * 100);
        return (
          <View key={c.id} style={styles.challengeCard}>
            <Image source={c.art} style={styles.art} />
            <Text style={styles.subtle}>{c.title} ({c.current}/{c.target})</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${pct}%` }]} />
            </View>
            <Text style={styles.badge}>Badge: {c.badge}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: 20 },
  sectionTitle: { fontSize: 18, color: colors.text, marginBottom: 12, fontWeight: '600' },
  challengeCard: { backgroundColor: colors.card, borderRadius: 10, padding: 12, marginBottom: 12 },
  art: { width: 60, height: 60, borderRadius: 8, marginBottom: 8 },
  subtle: { color: colors.subtleText, marginBottom: 8 },
  progressBar: { width: '100%', height: 12, backgroundColor: colors.muted, borderRadius: 6, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.accent },
  badge: { color: colors.text, marginTop: 6, fontWeight: '700' },
});