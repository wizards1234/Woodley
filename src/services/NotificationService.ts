import { Platform, Alert, PermissionsAndroid } from 'react-native';
import PushNotification from 'react-native-push-notification';
import { FamilyMember } from '../types';

export interface NotificationMessage {
  title: string;
  message: string;
  type: 'weekly' | 'monthly_flurry' | 'visit_reminder';
}

export class NotificationService {
  private static instance: NotificationService;
  private isInitialized = false;

  private constructor() {}

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  public async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Request permissions
      await this.requestPermissions();

      // Configure push notifications
      PushNotification.configure({
        onRegister: function (token) {
          console.log('TOKEN:', token);
        },
        onNotification: function (notification) {
          console.log('NOTIFICATION:', notification);
        },
        onAction: function (notification) {
          console.log('ACTION:', notification.action);
          console.log('NOTIFICATION:', notification);
        },
        onRegistrationError: function(err) {
          console.error(err.message, err);
        },
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },
        popInitialNotification: true,
        requestPermissions: true,
      });

      // Create notification channel for Android
      if (Platform.OS === 'android') {
        PushNotification.createChannel(
          {
            channelId: 'woodley-tracker',
            channelName: 'Woodley Tracker',
            channelDescription: 'Notifications about Woodley visits and reminders',
            playSound: true,
            soundName: 'default',
            importance: 4,
            vibrate: true,
          },
          (created) => console.log(`createChannel returned '${created}'`)
        );
      }

      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
    }
  }

  private async requestPermissions(): Promise<void> {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          {
            title: 'Woodley Tracker Notifications',
            message: 'Woodley Tracker needs notification permissions to remind you about visits',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Notification permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  }

  public scheduleWeeklyReminders(familyMembers: FamilyMember[]): void {
    // Cancel existing weekly notifications
    PushNotification.cancelAllLocalNotifications();

    // Schedule weekly reminder for each family member
    familyMembers.forEach((member, index) => {
      if (!member.isCurrentlyWithWoodley) {
        // Schedule for every Sunday at 10 AM
        PushNotification.localNotificationSchedule({
          channelId: 'woodley-tracker',
          title: '🐕 Woodley Misses You!',
          message: `Hi ${member.name}! Woodley is wondering when you'll visit next. Time to schedule a trip home?`,
          date: this.getNextSunday(),
          repeatType: 'week',
          userInfo: {
            type: 'weekly',
            familyMemberId: member.id,
            familyMemberName: member.name,
          },
        });
      }
    });
  }

  public scheduleMonthlyFlurry(familyMembers: FamilyMember[]): void {
    const membersNeedingReminder = familyMembers.filter(member => {
      if (member.isCurrentlyWithWoodley) return false;
      
      const daysSinceLastSeen = this.getDaysSinceLastSeen(member.lastSeenWoodley);
      return daysSinceLastSeen > 30;
    });

    if (membersNeedingReminder.length === 0) return;

    // Schedule multiple notifications for members who haven't seen Woodley in over a month
    membersNeedingReminder.forEach((member, index) => {
      const messages = [
        `🥺 ${member.name}, Woodley really misses you! It's been over a month since your last visit.`,
        `🐾 Hey ${member.name}! Woodley has been waiting patiently for you. Time for a visit?`,
        `💔 ${member.name}, Woodley's been looking out the window waiting for you. Please come visit soon!`,
        `🎾 ${member.name}, Woodley has a new toy he wants to show you! When can you visit?`,
        `🏠 ${member.name}, the house feels empty without you. Woodley would love to see you!`,
      ];

      // Schedule 3 notifications over the next week
      for (let i = 0; i < 3; i++) {
        const notificationDate = new Date();
        notificationDate.setDate(notificationDate.getDate() + (i * 2) + 1); // Every other day
        notificationDate.setHours(14 + (i * 2), 0, 0, 0); // 2 PM, 4 PM, 6 PM

        PushNotification.localNotificationSchedule({
          channelId: 'woodley-tracker',
          title: '🐕 Urgent: Woodley Needs You!',
          message: messages[i % messages.length],
          date: notificationDate,
          userInfo: {
            type: 'monthly_flurry',
            familyMemberId: member.id,
            familyMemberName: member.name,
          },
        });
      }
    });
  }

  public sendImmediateNotification(message: NotificationMessage): void {
    PushNotification.localNotification({
      channelId: 'woodley-tracker',
      title: message.title,
      message: message.message,
      userInfo: {
        type: message.type,
      },
    });
  }

  public sendVisitReminder(familyMember: FamilyMember): void {
    const daysSince = this.getDaysSinceLastSeen(familyMember.lastSeenWoodley);
    
    let message = '';
    if (daysSince > 30) {
      message = `🥺 ${familyMember.name}, Woodley really misses you! It's been ${Math.floor(daysSince / 30)} months since your last visit.`;
    } else if (daysSince > 14) {
      message = `🐾 ${familyMember.name}, Woodley is starting to miss you! It's been ${Math.floor(daysSince / 7)} weeks since your last visit.`;
    } else if (daysSince > 7) {
      message = `💕 ${familyMember.name}, Woodley would love to see you soon! It's been ${daysSince} days since your last visit.`;
    } else {
      return; // Don't send reminder if seen recently
    }

    this.sendImmediateNotification({
      title: '🐕 Woodley Misses You!',
      message: message,
      type: 'visit_reminder',
    });
  }

  public cancelAllNotifications(): void {
    PushNotification.cancelAllLocalNotifications();
  }

  public getScheduledNotifications(): Promise<any[]> {
    return new Promise((resolve) => {
      PushNotification.getScheduledLocalNotifications((notifications) => {
        resolve(notifications || []);
      });
    });
  }

  private getNextSunday(): Date {
    const now = new Date();
    const nextSunday = new Date(now);
    nextSunday.setDate(now.getDate() + (7 - now.getDay())); // Next Sunday
    nextSunday.setHours(10, 0, 0, 0); // 10 AM
    return nextSunday;
  }

  private getDaysSinceLastSeen(lastSeen: Date | null): number {
    if (!lastSeen) return 999;
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - lastSeen.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}

export default NotificationService;
