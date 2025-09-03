import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { WoodleyQuark } from '../types';
import { initialWoodleyQuarks } from '../data/mockData';

const WoodleyQuarksScreen: React.FC = () => {
  const quarks = initialWoodleyQuarks;

  const getCategoryEmoji = (category: string): string => {
    switch (category) {
      case 'personality': return '❤️';
      case 'behavior': return '🎭';
      case 'funny': return '😂';
      case 'cute': return '🥰';
      default: return '✨';
    }
  };

  const getCategoryColor = (category: string): string => {
    switch (category) {
      case 'personality': return '#E8F5E8';
      case 'behavior': return '#E3F2FD';
      case 'funny': return '#FFF3E0';
      case 'cute': return '#FCE4EC';
      default: return '#F3E5F5';
    }
  };

  const getCategoryTextColor = (category: string): string => {
    switch (category) {
      case 'personality': return '#2E7D32';
      case 'behavior': return '#1976D2';
      case 'funny': return '#E65100';
      case 'cute': return '#C2185B';
      default: return '#7B1FA2';
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleAddQuark = () => {
    Alert.alert(
      'Add Woodley Quark',
      'This feature will allow you to add new cute, funny, or quirky things about Woodley!',
      [{ text: 'OK' }]
    );
  };

  const handleQuarkPress = (quark: WoodleyQuark) => {
    Alert.alert(
      quark.title,
      `${quark.description}\n\nAdded by ${quark.addedBy} on ${formatDate(quark.dateAdded)}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>✨ Woodley Quarks</Text>
        <Text style={styles.subtitle}>Cute, funny, and quirky things about our favorite pup!</Text>
      </View>

      {/* Add New Quark Button */}
      <TouchableOpacity style={styles.addQuarkButton} onPress={handleAddQuark}>
        <Text style={styles.addQuarkText}>+ Add New Woodley Quark</Text>
        <Text style={styles.addQuarkSubtext}>Share something cute, funny, or quirky about Woodley</Text>
      </TouchableOpacity>

      {/* Quarks List */}
      <View style={styles.quarksList}>
        {quarks.map((quark) => (
          <TouchableOpacity
            key={quark.id}
            style={[
              styles.quarkCard,
              { backgroundColor: getCategoryColor(quark.category) }
            ]}
            onPress={() => handleQuarkPress(quark)}
          >
            <View style={styles.quarkHeader}>
              <View style={styles.quarkTitleContainer}>
                <Text style={styles.quarkEmoji}>
                  {getCategoryEmoji(quark.category)}
                </Text>
                <Text style={[
                  styles.quarkTitle,
                  { color: getCategoryTextColor(quark.category) }
                ]}>
                  {quark.title}
                </Text>
              </View>
              <View style={[
                styles.categoryTag,
                { backgroundColor: getCategoryTextColor(quark.category) }
              ]}>
                <Text style={styles.categoryTagText}>
                  {quark.category.charAt(0).toUpperCase() + quark.category.slice(1)}
                </Text>
              </View>
            </View>
            
            <Text style={[
              styles.quarkDescription,
              { color: getCategoryTextColor(quark.category) }
            ]}>
              {quark.description}
            </Text>
            
            <View style={styles.quarkFooter}>
              <Text style={[
                styles.quarkAddedBy,
                { color: getCategoryTextColor(quark.category) }
              ]}>
                Added by {quark.addedBy} • {formatDate(quark.dateAdded)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Categories Legend */}
      <View style={styles.legendCard}>
        <Text style={styles.legendTitle}>📋 Categories</Text>
        <View style={styles.legendItems}>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>❤️</Text>
            <Text style={styles.legendText}>Personality - Woodley's character traits</Text>
          </View>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>🎭</Text>
            <Text style={styles.legendText}>Behavior - Things Woodley does</Text>
          </View>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>😂</Text>
            <Text style={styles.legendText}>Funny - Hilarious Woodley moments</Text>
          </View>
          <View style={styles.legendItem}>
            <Text style={styles.legendEmoji}>🥰</Text>
            <Text style={styles.legendText}>Cute - Adorable Woodley things</Text>
          </View>
        </View>
      </View>

      {/* Fun Stats */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>📊 Quark Stats</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{quarks.length}</Text>
            <Text style={styles.statLabel}>Total Quarks</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {quarks.filter(q => q.category === 'funny').length}
            </Text>
            <Text style={styles.statLabel}>Funny Quarks</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {quarks.filter(q => q.category === 'cute').length}
            </Text>
            <Text style={styles.statLabel}>Cute Quarks</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {new Set(quarks.map(q => q.addedBy)).size}
            </Text>
            <Text style={styles.statLabel}>Contributors</Text>
          </View>
        </View>
      </View>

      {/* Reminder */}
      <View style={styles.reminderCard}>
        <Text style={styles.reminderTitle}>💡 Share More Quarks!</Text>
        <Text style={styles.reminderText}>
          The more quarks we collect, the better we understand Woodley's unique personality! 
          Don't forget to add those funny, cute, or quirky moments you notice! 🐾
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    textAlign: 'center',
  },
  addQuarkButton: {
    backgroundColor: '#E3F2FD',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
    borderStyle: 'dashed',
  },
  addQuarkText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 5,
  },
  addQuarkSubtext: {
    fontSize: 14,
    color: '#1976D2',
    textAlign: 'center',
  },
  quarksList: {
    padding: 15,
  },
  quarkCard: {
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quarkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  quarkTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  quarkEmoji: {
    fontSize: 20,
    marginRight: 10,
  },
  quarkTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  quarkDescription: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 10,
  },
  quarkFooter: {
    alignItems: 'flex-end',
  },
  quarkAddedBy: {
    fontSize: 12,
    fontStyle: 'italic',
  },
  legendCard: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  legendTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  legendItems: {
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendEmoji: {
    fontSize: 20,
    marginRight: 10,
    width: 30,
  },
  legendText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  reminderCard: {
    backgroundColor: '#FFF3E0',
    margin: 15,
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  reminderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  reminderText: {
    fontSize: 14,
    color: '#BF360C',
    lineHeight: 20,
  },
});

export default WoodleyQuarksScreen;
