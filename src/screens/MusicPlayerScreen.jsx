import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';
import { colors } from '../theme/colors';
import { songsForYou } from '../data/mockContent';

export default function MusicPlayerScreen({ route }) {
  const { songId } = route.params;
  const initialIndex = Math.max(0, songsForYou.findIndex(s => s.id === songId));
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState(null);

  const currentSong = songsForYou[currentIndex];

  const loadSong = async () => {
    if (sound) {
      await sound.unloadAsync();
    }
    const { sound: newSound } = await Audio.Sound.createAsync(
      currentSong.audio,
      { shouldPlay: true, volume }
    );
    setSound(newSound);
    setIsPlaying(true);
  };

  useEffect(() => {
    loadSong();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [currentIndex]);

  const togglePlayPause = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    } else {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  const nextSong = () => {
    if (repeat) return;
    const next = (currentIndex + 1) % songsForYou.length;
    setCurrentIndex(next);
  };

  const shuffleSong = () => {
    const randomIndex = Math.floor(Math.random() * songsForYou.length);
    setCurrentIndex(randomIndex);
  };

  const onVolumeChange = async (val) => {
    setVolume(val);
    if (sound) {
      await sound.setVolumeAsync(val);
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Now Playing</Text>
      <Image source={currentSong.art} style={styles.art} />
      <Text style={styles.song}>{currentSong.title}</Text>
      <Text style={styles.artist}>{currentSong.artist}</Text>

      <View style={styles.controls}>
        <Button title={isPlaying ? "Pause" : "Play"} onPress={togglePlayPause} />
        <Button title="Next" onPress={nextSong} />
        <Button title="Shuffle" onPress={shuffleSong} />
        <Button title={repeat ? "Repeat: ON" : "Repeat: OFF"} onPress={() => setRepeat(!repeat)} />
      </View>

      <Text style={styles.label}>Volume</Text>
      <Slider
        style={{ width: 200, height: 40 }}
        minimumValue={0}
        maximumValue={1}
        value={volume}
        onValueChange={onVolumeChange}
        minimumTrackTintColor={colors.accent}
        maximumTrackTintColor={colors.subtleText}
      />
      <Text style={styles.label}>{Math.round(volume * 100)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, color: colors.text, marginBottom: 12 },
  art: { width: 200, height: 200, borderRadius: 12, marginBottom: 12 },
  song: { fontSize: 18, color: colors.accent, fontWeight: '600' },
  artist: { fontSize: 16, color: colors.subtleText, marginBottom: 20 },
  controls: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  label: { color: colors.text, marginTop: 8 },
});
