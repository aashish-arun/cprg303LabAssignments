import React from 'react';
import { View, Text, Image, StyleSheet } from "react-native";
import { colors } from '../theme/colors';

export default function PlaylistCard({ title, art }) {
  return (
    <View style={styles.card}>
      <Image source={art} style={styles.art} />
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.card, borderRadius: 10, padding: 8 },
  art: { width: '100%', height: 100, borderRadius: 8, marginBottom: 6, resizeMode: 'cover' },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
});