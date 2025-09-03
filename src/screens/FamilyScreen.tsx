import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { FamilyMember } from '../types';
import { initialFamilyMembers } from '../data/mockData';

const FamilyScreen: React.FC = () => {
  const familyMembers = initialFamilyMembers;

  const getDaysSinceLastSeen = (lastSeen: Date | null): number => {
    if (!lastSeen) return 999;
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - lastSeen.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (member: FamilyMember): string => {
    if (member.isCurrentlyWithWoodley) return '#4CAF50'; // Green
    const daysSince = getDaysSinceLastSeen(member.lastSeenWoodley);
    if (daysSince <= 7) return '#8BC34A'; // Light green
    if (daysSince <= 30) return '#FF9800'; // Orange
    return '#F44336'; // Red
  };

  const getStatusText = (member: FamilyMember): string => {
    if (member.isCurrentlyWithWoodley) return 'With Woodley now! 🐕';
    const daysSince = getDaysSinceLastSeen(member.lastSeenWoodley);
    if (daysSince === 0) return 'Saw Woodley today!';
    if (daysSince === 1) return 'Saw Woodley yesterday';
    if (daysSince < 7) return `Saw Woodley ${daysSince} days ago`;
    if (daysSince < 30) return `Saw Woodley ${Math.floor(daysSince / 7)} weeks ago`;
    return `Saw Woodley ${Math.floor(daysSince / 30)} months ago`;
  };

  const getUrgencyMessage = (member: FamilyMember): string => {
    if (member.isCurrentlyWithWoodley) return '';
    const daysSince = getDaysSinceLastSeen(member.lastSeenWoodley);
    if (daysSince > 30) return 'Woodley really misses you! 🥺';
    if (daysSince > 14) return 'Woodley is starting to miss you! 😢';
    if (daysSince > 7) return 'Woodley would love to see you soon! 🐾';
    return '';
  };

  const handleMarkAsSeen = (member: FamilyMember) => {
    Alert.alert(
      'Mark as Seen',
      `Mark that ${member.name} saw Woodley today?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Yes!', 
          onPress: () => {
            // TODO: Update the data
            Alert.alert('Success!', `${member.name} has been marked as seeing Woodley today!`);
          }
        },
      ]
    );
  };

  const handleAddFamilyMember = () => {
    Alert.alert(
      'Add Family Member',
      'This feature will allow you to add new family members to track their visits with Woodley!',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👨‍👩‍👧‍👦 Family</Text>
        <Text style={styles.subtitle}>Track when everyone last saw Woodley</Text>
      </View>

      {/* Family Members List */}
      <View style={styles.familyList}>
        {familyMembers.map((member) => (
          <TouchableOpacity
            key={member.id}
            style={[styles.memberCard, { borderLeftColor: getStatusColor(member) }]}
            onPress={() => handleMarkAsSeen(member)}
          >
            <View style={styles.memberHeader}>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberRelationship}>{member.relationship}</Text>
              </View>
              {member.isCurrentlyWithWoodley && (
                <View style={styles.currentlyWithWoodley}>
                  <View style={styles.greenDot} />
                  <Text style={styles.currentlyWithText}>With Woodley</Text>
                </View>
              )}
            </View>
            
            <View style={styles.memberStatus}>
              <Text style={[styles.statusText, { color: getStatusColor(member) }]}>
                {getStatusText(member)}
              </Text>
              {getUrgencyMessage(member) && (
                <Text style={styles.urgencyMessage}>
                  {getUrgencyMessage(member)}
                </Text>
              )}
            </View>

            <View style={styles.memberActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleMarkAsSeen(member)}
              >
                <Text style={styles.actionButtonText}>Mark as Seen Today</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add Family Member */}
      <TouchableOpacity style={styles.addMemberCard} onPress={handleAddFamilyMember}>
        <Text style={styles.addMemberText}>+ Add Family Member</Text>
        <Text style={styles.addMemberSubtext}>Invite more people to track their Woodley visits</Text>
      </TouchableOpacity>

      {/* Family Stats */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>📊 Family Stats</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {familyMembers.filter(m => m.isCurrentlyWithWoodley).length}
            </Text>
            <Text style={styles.statLabel}>With Woodley Now</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {familyMembers.filter(m => !m.isCurrentlyWithWoodley && getDaysSinceLastSeen(m.lastSeenWoodley) <= 7).length}
            </Text>
            <Text style={styles.statLabel}>Saw Woodley This Week</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {familyMembers.filter(m => !m.isCurrentlyWithWoodley && getDaysSinceLastSeen(m.lastSeenWoodley) > 30).length}
            </Text>
            <Text style={styles.statLabel}>Need to Visit Soon</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{familyMembers.length}</Text>
            <Text style={styles.statLabel}>Total Family Members</Text>
          </View>
        </View>
      </View>

      {/* Reminder */}
      <View style={styles.reminderCard}>
        <Text style={styles.reminderTitle}>💝 Family Reminder</Text>
        <Text style={styles.reminderText}>
          Woodley loves when the whole family visits! The more people who come to see him, 
          the happier he gets. Don't forget to schedule family time with our favorite pup! 🐾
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
  familyList: {
    padding: 15,
  },
  memberCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  memberHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  memberRelationship: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  currentlyWithWoodley: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 5,
  },
  currentlyWithText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '500',
  },
  memberStatus: {
    marginBottom: 10,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  urgencyMessage: {
    fontSize: 14,
    color: '#FF5722',
    fontStyle: 'italic',
  },
  memberActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  addMemberCard: {
    backgroundColor: '#E3F2FD',
    margin: 15,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
    borderStyle: 'dashed',
  },
  addMemberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 5,
  },
  addMemberSubtext: {
    fontSize: 14,
    color: '#1976D2',
    textAlign: 'center',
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

export default FamilyScreen;
