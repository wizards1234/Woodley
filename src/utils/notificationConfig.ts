// Notification configuration for Woodley Tracker
export const NOTIFICATION_CONFIG = {
  // Weekly reminder settings
  WEEKLY_REMINDER: {
    day: 0, // Sunday
    hour: 10, // 10 AM
    minute: 0,
    repeatType: 'week' as const,
  },
  
  // Monthly flurry settings
  MONTHLY_FLURRY: {
    interval: 2, // Every 2 days
    count: 3, // 3 notifications total
    startHour: 14, // Start at 2 PM
    hourIncrement: 2, // 2 PM, 4 PM, 6 PM
  },
  
  // Notification messages
  MESSAGES: {
    weekly: [
      '🐕 Woodley misses you! Time to schedule a trip home?',
      '🐾 Hey! Woodley is wondering when you\'ll visit next!',
      '💕 Woodley would love to see you soon!',
      '🏠 The house feels empty without you. Woodley is waiting!',
    ],
    
    monthlyFlurry: [
      '🥺 Woodley really misses you! It\'s been over a month since your last visit.',
      '🐾 Hey! Woodley has been waiting patiently for you. Time for a visit?',
      '💔 Woodley\'s been looking out the window waiting for you. Please come visit soon!',
      '🎾 Woodley has a new toy he wants to show you! When can you visit?',
      '🏠 The house feels empty without you. Woodley would love to see you!',
      '🐕 Woodley needs his favorite human! Please come visit soon!',
    ],
    
    visitReminder: {
      overMonth: '🥺 {name}, Woodley really misses you! It\'s been {time} since your last visit.',
      overTwoWeeks: '🐾 {name}, Woodley is starting to miss you! It\'s been {time} since your last visit.',
      overWeek: '💕 {name}, Woodley would love to see you soon! It\'s been {time} since your last visit.',
    },
  },
  
  // Notification categories
  CATEGORIES: {
    WEEKLY: 'weekly',
    MONTHLY_FLURRY: 'monthly_flurry',
    VISIT_REMINDER: 'visit_reminder',
  },
  
  // Time thresholds
  THRESHOLDS: {
    WEEKLY_REMINDER_DAYS: 7,
    MONTHLY_FLURRY_DAYS: 30,
    VISIT_REMINDER_DAYS: 7,
  },
};

export default NOTIFICATION_CONFIG;
