import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useNotifications } from '../hooks/useNotifications';
import { initialFamilyMembers } from '../data/mockData';

const NotificationSettingsScreen: React.FC = () => {
  const familyMembers = initialFamilyMembers;
  const {
    isInitialized,
    scheduledNotifications,
    sendTestNotification,
    sendVisitReminder,
    cancelAllNotifications,
    rescheduleNotifications,
  } = useNotifications(familyMembers);

  const handleTestNotification = () => {
    sendTestNotification();
    Alert.alert(
      'Test Notification Sent',
      'Check your notification panel to see the test notification!',
      [{ text: 'OK' }]
    );
  };

  const handleSendReminder = (memberName: string) => {
    const member = familyMembers.find(m => m.name === memberName);
    if (member) {
      sendVisitReminder(member);
      Alert.alert(
        'Reminder Sent',
        `A visit reminder has been sent for ${memberName}!`,
        [{ text: 'OK' }]
      );
    }
  };

  const handleCancelAll = () => {
    Alert.alert(
      'Cancel All Notifications',
      'Are you sure you want to cancel all scheduled notifications?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Cancel All',
          style: 'destructive',
          onPress: () => {
            cancelAllNotifications();
            Alert.alert('Success', 'All notifications have been cancelled.');
          },
        },
      ]
    );
  };

  const handleReschedule = () => {
    rescheduleNotifications();
    Alert.alert(
      'Notifications Rescheduled',
      'All notifications have been rescheduled based on current family member status.',
      [{ text: 'OK' }]
    );
  };

  const getDaysSinceLastSeen = (lastSeen: Date | null): number => {
    if (!lastSeen) return 999;
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - lastSeen.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔔 Notification Settings</Text>
        <Text style={styles.subtitle}>Manage Woodley visit reminders</Text>
      </View>

      {/* Status Card */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Notification Status</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>System Status:</Text>
          <View style={[
            styles.statusIndicator,
            { backgroundColor: isInitialized ? '#4CAF50' : '#F44336' }
          ]}>
            <Text style={styles.statusText}>
              {isInitialized ? 'Active' : 'Inactive'}
            </Text>
          </View>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Scheduled Notifications:</Text>
          <Text style={styles.statusValue}>{scheduledNotifications.length}</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleTestNotification}>
          <Text style={styles.actionButtonText}>📱 Send Test Notification</Text>
          <Text style={styles.actionButtonSubtext}>Test if notifications are working</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleReschedule}>
          <Text style={styles.actionButtonText}>🔄 Reschedule All Notifications</Text>
          <Text style={styles.actionButtonSubtext}>Update notifications based on current status</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.dangerButton]} 
          onPress={handleCancelAll}
        >
          <Text style={[styles.actionButtonText, styles.dangerButtonText]}>
            ❌ Cancel All Notifications
          </Text>
          <Text style={styles.actionButtonSubtext}>Stop all scheduled reminders</Text>
        </TouchableOpacity>
      </View>

      {/* Family Member Reminders */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👨‍👩‍👧‍👦 Send Individual Reminders</Text>
        {familyMembers.map((member) => {
          const daysSince = getDaysSinceLastSeen(member.lastSeenWoodley);
          const needsReminder = !member.isCurrentlyWithWoodley && daysSince > 7;
          
          return (
            <View key={member.id} style={styles.memberCard}>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberRelationship}>{member.relationship}</Text>
                <Text style={[
                  styles.memberStatus,
                  { color: needsReminder ? '#FF5722' : '#4CAF50' }
                ]}>
                  {member.isCurrentlyWithWoodley 
                    ? 'With Woodley now!' 
                    : `Last seen ${daysSince} days ago`
                  }
                </Text>
              </View>
              {needsReminder && (
                <TouchableOpacity
                  style={styles.reminderButton}
                  onPress={() => handleSendReminder(member.name)}
                >
                  <Text style={styles.reminderButtonText}>Send Reminder</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>

      {/* Notification Schedule Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📅 Notification Schedule</Text>
        
        <View style={styles.scheduleCard}>
          <Text style={styles.scheduleTitle}>Weekly Reminders</Text>
          <Text style={styles.scheduleText}>
            Every Sunday at 10:00 AM, family members who haven't seen Woodley recently 
            will receive a gentle reminder to schedule a visit.
          </Text>
        </View>

        <View style={styles.scheduleCard}>
          <Text style={styles.scheduleTitle}>Monthly Flurry</Text>
          <Text style={styles.scheduleText}>
            For family members who haven't seen Woodley in over a month, 
            they'll receive 3 urgent reminders over the course of a week 
            to encourage a visit.
          </Text>
        </View>

        <View style={styles.scheduleCard}>
          <Text style={styles.scheduleTitle}>Visit Reminders</Text>
          <Text style={styles.scheduleText}>
            Individual reminders can be sent manually for family members 
            who haven't visited in a while.
          </Text>
        </View>
      </View>

      {/* Tips */}
      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>💡 Tips</Text>
        <Text style={styles.tipsText}>
          • Notifications work best when the app has permission to send them{'\n'}
          • Weekly reminders are gentle and encouraging{'\n'}
          • Monthly flurry notifications are more urgent for long absences{'\n'}
          • You can always reschedule notifications if family member status changes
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
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusLabel: {
    fontSize: 16,
    color: '#333',
  },
  statusIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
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
  actionButton: {
    backgroundColor: '#E8F5E8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '500',
    marginBottom: 5,
  },
  actionButtonSubtext: {
    fontSize: 14,
    color: '#4CAF50',
  },
  dangerButton: {
    backgroundColor: '#FFEBEE',
  },
  dangerButtonText: {
    color: '#C62828',
  },
  memberCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  memberRelationship: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  memberStatus: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 2,
  },
  reminderButton: {
    backgroundColor: '#FF5722',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  reminderButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  scheduleCard: {
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  scheduleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  scheduleText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  tipsCard: {
    backgroundColor: '#FFF3E0',
    margin: 15,
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    color: '#BF360C',
    lineHeight: 20,
  },
});

export default NotificationSettingsScreen;
