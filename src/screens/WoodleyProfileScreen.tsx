import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { woodleyProfile } from '../data/mockData';

const WoodleyProfileScreen: React.FC = () => {
  const profile = woodleyProfile;

  const getAge = (): string => {
    const now = new Date();
    const ageInYears = now.getFullYear() - profile.birthday.getFullYear();
    const ageInMonths = now.getMonth() - profile.birthday.getMonth();
    
    if (ageInYears === 0) {
      return `${ageInMonths} months old`;
    } else if (ageInMonths === 0) {
      return `${ageInYears} years old`;
    } else {
      return `${ageInYears} years, ${ageInMonths} months old`;
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header with Woodley's photo and basic info */}
      <View style={styles.header}>
        <View style={styles.photoPlaceholder}>
          <Text style={styles.photoPlaceholderText}>📸</Text>
          <Text style={styles.photoPlaceholderSubtext}>Add Woodley's photo</Text>
        </View>
        <View style={styles.basicInfo}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.breed}>{profile.breed}</Text>
          <Text style={styles.age}>{getAge()}</Text>
          <Text style={styles.weight}>Weight: {profile.weight}</Text>
        </View>
      </View>

      {/* Health Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏥 Health Information</Text>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Last Vet Visit:</Text>
          <Text style={styles.infoValue}>{formatDate(profile.healthInfo.lastVetVisit)}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Vaccinations:</Text>
          <View style={styles.tagContainer}>
            {profile.healthInfo.vaccinations.map((vaccination, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{vaccination}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Allergies:</Text>
          <View style={styles.tagContainer}>
            {profile.healthInfo.allergies.map((allergy, index) => (
              <View key={index} style={[styles.tag, styles.allergyTag]}>
                <Text style={styles.tagText}>{allergy}</Text>
              </View>
            ))}
          </View>
        </View>

        {profile.healthInfo.medications.length > 0 && (
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Current Medications:</Text>
            <View style={styles.tagContainer}>
              {profile.healthInfo.medications.map((medication, index) => (
                <View key={index} style={[styles.tag, styles.medicationTag]}>
                  <Text style={styles.tagText}>{medication}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Personality & Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>❤️ Personality & Preferences</Text>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Favorite Activities:</Text>
          <View style={styles.tagContainer}>
            {profile.personality.favoriteActivities.map((activity, index) => (
              <View key={index} style={[styles.tag, styles.activityTag]}>
                <Text style={styles.tagText}>{activity}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Favorite Foods:</Text>
          <View style={styles.tagContainer}>
            {profile.personality.favoriteFoods.map((food, index) => (
              <View key={index} style={[styles.tag, styles.foodTag]}>
                <Text style={styles.tagText}>{food}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>📸 Add New Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>🏥 Update Health Info</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>📝 Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Fun Fact */}
      <View style={styles.funFactCard}>
        <Text style={styles.funFactTitle}>🐾 Fun Fact</Text>
        <Text style={styles.funFactText}>
          Woodley was born on {formatDate(profile.birthday)} and has been bringing 
          joy to the family ever since! His favorite time of day is when everyone 
          comes home and he can show off his collection of stolen socks! 🧦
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
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  photoPlaceholderText: {
    fontSize: 40,
    marginBottom: 5,
  },
  photoPlaceholderSubtext: {
    fontSize: 12,
    color: '#2E7D32',
    textAlign: 'center',
  },
  basicInfo: {
    alignItems: 'center',
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  breed: {
    fontSize: 18,
    color: '#E8F5E8',
    marginBottom: 5,
  },
  age: {
    fontSize: 16,
    color: '#E8F5E8',
    marginBottom: 5,
  },
  weight: {
    fontSize: 16,
    color: '#E8F5E8',
  },
  section: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  infoCard: {
    marginBottom: 15,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '500',
  },
  allergyTag: {
    backgroundColor: '#FFEBEE',
  },
  allergyTag: {
    backgroundColor: '#FFEBEE',
  },
  medicationTag: {
    backgroundColor: '#F3E5F5',
  },
  activityTag: {
    backgroundColor: '#E8F5E8',
  },
  foodTag: {
    backgroundColor: '#FFF3E0',
  },
  actionButton: {
    backgroundColor: '#E8F5E8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '500',
  },
  funFactCard: {
    backgroundColor: '#FFF3E0',
    margin: 15,
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  funFactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  funFactText: {
    fontSize: 14,
    color: '#BF360C',
    lineHeight: 20,
  },
});

export default WoodleyProfileScreen;
