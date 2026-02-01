import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const DestinationCard = ({ city, country, description }) => {
  return (
    <View style={styles.card}>
      {/* Header section with city and country */}
      <View style={styles.header}>
        <Text style={styles.cityText}>{city}</Text>
        <Text style={styles.countryText}>{country}</Text>
      </View>

      {/* Description section */}
      <View style={styles.content}>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>

      {/* Footer section */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>🌍 Explore More</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    // Flexbox - main container uses column direction
    flexDirection: 'column',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android
    elevation: 3,
  },
  header: {
    // Flexbox - header uses row direction
    flexDirection: 'row',
    // Flexbox - space between city and country
    justifyContent: 'space-between',
    // Flexbox - vertically center items
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  cityText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  countryText: {
    fontSize: 14,
    color: '#7f8c8d',
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  content: {
    // Flexbox - center content
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
  },
  footer: {
    // Flexbox - center footer content
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 14,
    color: '#3498db',
    fontWeight: '500',
  },
});

export default DestinationCard;
