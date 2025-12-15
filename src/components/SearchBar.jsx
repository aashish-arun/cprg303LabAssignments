import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function SearchBar({ value, onChange }) {
  return (
    <TextInput
      style={styles.searchInput}
      placeholder="Search songs, artists, or albums..."
      placeholderTextColor={colors.subtleText}
      value={value}
      onChangeText={onChange}
    />
  );
}

const styles = StyleSheet.create({
  searchInput: { padding: 12, borderRadius: 25, backgroundColor: colors.muted, color: colors.text, fontSize: 16 },
});