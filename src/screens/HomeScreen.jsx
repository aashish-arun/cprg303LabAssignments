import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import ProgressBar from '../components/ProgressBar';
import SongCard from '../components/SongCard';
import PlaylistCard from '../components/PlaylistCard';
import { colors } from '../theme/colors';
import { songsForYou, playlistsYoullLove } from '../data/mockContent';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const navigation = useNavigation();
  const weeklyMessage = 'You have completed 1 challenge this week!';

  const filteredSongs = songsForYou.filter(
    s => s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.artist.toLowerCase().includes(query.toLowerCase())
  );
  const filteredPlaylists = playlistsYoullLove.filter(
    p => p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.screen}>
      <Header />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore</Text>
        <SearchBar value={query} onChange={setQuery} />
      </View>

      <View style={styles.weeklyCard}>
        <Text style={styles.sectionTitle}>Weekly Progress</Text>
        <Text style={styles.subtle}>{weeklyMessage}</Text>
        <ProgressBar progress={67} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Songs for You</Text>
        <FlatList
          data={filteredSongs}
          horizontal
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 12, paddingHorizontal: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => navigation.navigate('MusicPlayer', { songId: item.id })}>
              <SongCard title={item.title} artist={item.artist} art={item.art} />
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Playlists You'll Love</Text>
        <FlatList
          data={filteredPlaylists}
          numColumns={2}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <PlaylistCard title={item.title} art={item.art} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, alignItems: 'center', paddingBottom: 80 },
  section: { width: '90%', maxWidth: 400, marginBottom: 12 },
  sectionTitle: { fontSize: 18, color: colors.text, marginBottom: 8, fontWeight: '600' },
  weeklyCard: { width: '90%', maxWidth: 400, backgroundColor: colors.card, borderRadius: 10, padding: 16, marginVertical: 12, alignSelf: 'center' },
  subtle: { color: colors.subtleText, fontSize: 15, marginBottom: 8 },
});