import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import NotificationService from '../services/NotificationService';
import { FamilyMember } from '../types';

export const useNotifications = (familyMembers: FamilyMember[]) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [scheduledNotifications, setScheduledNotifications] = useState<any[]>([]);

  useEffect(() => {
    initializeNotifications();
  }, []);

  useEffect(() => {
    if (isInitialized && familyMembers.length > 0) {
      scheduleNotifications();
    }
  }, [isInitialized, familyMembers]);

  const initializeNotifications = async () => {
    try {
      const notificationService = NotificationService.getInstance();
      await notificationService.initialize();
      setIsInitialized(true);
      
      // Load existing scheduled notifications
      const notifications = await notificationService.getScheduledNotifications();
      setScheduledNotifications(notifications);
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
      Alert.alert(
        'Notification Setup',
        'Unable to set up notifications. You can still use the app, but won\'t receive reminders about Woodley visits.',
        [{ text: 'OK' }]
      );
    }
  };

  const scheduleNotifications = () => {
    try {
      const notificationService = NotificationService.getInstance();
      
      // Schedule weekly reminders
      notificationService.scheduleWeeklyReminders(familyMembers);
      
      // Schedule monthly flurry for members who haven't visited in over a month
      notificationService.scheduleMonthlyFlurry(familyMembers);
      
      // Update scheduled notifications list
      updateScheduledNotifications();
    } catch (error) {
      console.error('Failed to schedule notifications:', error);
    }
  };

  const updateScheduledNotifications = async () => {
    try {
      const notificationService = NotificationService.getInstance();
      const notifications = await notificationService.getScheduledNotifications();
      setScheduledNotifications(notifications);
    } catch (error) {
      console.error('Failed to get scheduled notifications:', error);
    }
  };

  const sendTestNotification = () => {
    try {
      const notificationService = NotificationService.getInstance();
      notificationService.sendImmediateNotification({
        title: '🐕 Test Notification',
        message: 'This is a test notification from Woodley Tracker!',
        type: 'weekly',
      });
    } catch (error) {
      console.error('Failed to send test notification:', error);
    }
  };

  const sendVisitReminder = (familyMember: FamilyMember) => {
    try {
      const notificationService = NotificationService.getInstance();
      notificationService.sendVisitReminder(familyMember);
    } catch (error) {
      console.error('Failed to send visit reminder:', error);
    }
  };

  const cancelAllNotifications = () => {
    try {
      const notificationService = NotificationService.getInstance();
      notificationService.cancelAllNotifications();
      setScheduledNotifications([]);
    } catch (error) {
      console.error('Failed to cancel notifications:', error);
    }
  };

  const rescheduleNotifications = () => {
    scheduleNotifications();
  };

  return {
    isInitialized,
    scheduledNotifications,
    sendTestNotification,
    sendVisitReminder,
    cancelAllNotifications,
    rescheduleNotifications,
    updateScheduledNotifications,
  };
};
