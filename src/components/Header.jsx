import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function Header() {
  return (
    <View style={styles.header}>
      <Image source={require('../../assets/sonix_logo_dark.png')} style={styles.logo} />
      <Text style={styles.appTitle}>Sonix</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  logo: { width: 70, height: 70, marginRight: 8 },
  appTitle: { fontSize: 28, color: colors.accent, fontWeight: '700' },
});