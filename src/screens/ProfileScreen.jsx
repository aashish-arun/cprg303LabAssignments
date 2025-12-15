import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { colors } from '../theme/colors';

export default function ProfileScreen() {
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState('');

  if (!signedIn) {
    return (
      <View style={styles.screen}>
        <Header />
        <Text style={styles.sectionTitle}>Login</Text>
        <TextInput
          style={styles.input}
          placeholder='Email'
          placeholderTextColor={colors.subtleText}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize='none'
        />
        <TouchableOpacity style={styles.button} onPress={() => setSignedIn(true)}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Header />
      <Text style={styles.sectionTitle}>Signed in as {email}</Text>
      <TouchableOpacity style={styles.button} onPress={() => setSignedIn(false)}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: 20 },
  sectionTitle: { fontSize: 18, color: colors.text, marginBottom: 12, fontWeight: '600' },
  input: { backgroundColor: colors.muted, color: colors.text, padding: 12, borderRadius: 8, marginBottom: 12 },
  button: { backgroundColor: colors.accent, padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: colors.text, fontWeight: '700' },
});