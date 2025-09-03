import React, { useEffect } from 'react';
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
import { useNotifications } from '../hooks/useNotifications';

const HomeScreen: React.FC = () => {
  const familyMembers = initialFamilyMembers;
  const { isInitialized, sendVisitReminder } = useNotifications(familyMembers);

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

  const handleSendReminder = (member: FamilyMember) => {
    Alert.alert(
      'Send Reminder',
      `Send a visit reminder to ${member.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send Reminder', 
          onPress: () => {
            sendVisitReminder(member);
            Alert.alert('Reminder Sent!', `A visit reminder has been sent for ${member.name}!`);
          }
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🐕 Woodley Tracker</Text>
        <Text style={styles.subtitle}>Keeping the family connected to our favorite pup!</Text>
        <View style={styles.notificationStatus}>
          <View style={[
            styles.notificationIndicator,
            { backgroundColor: isInitialized ? '#4CAF50' : '#F44336' }
          ]}>
            <Text style={styles.notificationText}>
              {isInitialized ? '🔔 Notifications Active' : '🔕 Notifications Inactive'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Family Status</Text>
        {familyMembers.map((member) => (
          <TouchableOpacity
            key={member.id}
            style={[styles.memberCard, { borderLeftColor: getStatusColor(member) }]}
            onPress={() => handleMarkAsSeen(member)}
          >
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRelationship}>{member.relationship}</Text>
            </View>
            <View style={styles.memberStatus}>
              <Text style={[styles.statusText, { color: getStatusColor(member) }]}>
                {getStatusText(member)}
              </Text>
              {member.isCurrentlyWithWoodley && (
                <View style={styles.greenDot} />
              )}
              {!member.isCurrentlyWithWoodley && getDaysSinceLastSeen(member.lastSeenWoodley) > 7 && (
                <TouchableOpacity
                  style={styles.reminderButton}
                  onPress={() => handleSendReminder(member)}
                >
                  <Text style={styles.reminderButtonText}>Send Reminder</Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.quickActionsTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>📸 Add Visit Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>✨ Add Woodley Quark</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>📝 Log Visit Notes</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.reminderCard}>
        <Text style={styles.reminderTitle}>💝 Reminder</Text>
        <Text style={styles.reminderText}>
          Woodley misses you! Schedule a visit soon to see our favorite pup. 
          He's been waiting patiently for more belly rubs and playtime! 🐾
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
    marginBottom: 10,
  },
  notificationStatus: {
    alignItems: 'center',
  },
  notificationIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  notificationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  statusCard: {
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
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  memberCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  memberRelationship: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  memberStatus: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginTop: 4,
  },
  reminderButton: {
    backgroundColor: '#FF5722',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
  },
  reminderButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  quickActions: {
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
  quickActionsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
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

export default HomeScreen;
