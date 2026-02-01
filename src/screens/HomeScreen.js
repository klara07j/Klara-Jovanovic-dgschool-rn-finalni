import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import DestinationCard from '../components/DestinationCard';
import countriesData from '../data/countries.json';
import { SafeAreaFrameContext } from 'react-native-safe-area-context';

const HomeScreen = () => {
  // Function to render each destination card
  const renderDestination = ({ item }) => {
    return (
      <DestinationCard
        city={item.city}
        country={item.country}
        description={item.description}
        image={item.image}
      />
    );
  };

  return (
    <SafeAreaFrameContext style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🌍 Global Travel Guide</Text>
        <Text style={styles.subtitle}>Discover amazing destinations</Text>
      </View>

      {/* List of destinations */}
      <FlatList
        data={countriesData}
        renderItem={renderDestination}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaFrameContext>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    // Flexbox - column layout for header
    flexDirection: 'column',
    // Flexbox - center items horizontally
    justifyContent: 'center',
    // Flexbox - center items
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#3498db',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 14,
    color: '#ecf0f1',
    marginTop: 4,
  },
  listContainer: {
    paddingVertical: 8,
  },
});

export default HomeScreen;
