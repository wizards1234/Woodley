import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet } from 'react-native';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import WoodleyProfileScreen from '../screens/WoodleyProfileScreen';
import FamilyScreen from '../screens/FamilyScreen';
import WoodleyQuarksScreen from '../screens/WoodleyQuarksScreen';
import NotificationSettingsScreen from '../screens/NotificationSettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Simple icon component for now
const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => (
  <View style={[styles.tabIcon, focused && styles.tabIconFocused]}>
    <Text style={[styles.tabIconText, focused && styles.tabIconTextFocused]}>
      {name.charAt(0)}
    </Text>
  </View>
);

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let iconName = '';
          switch (route.name) {
            case 'Home':
              iconName = '🏠';
              break;
            case 'Woodley':
              iconName = '🐕';
              break;
            case 'Family':
              iconName = '👨‍👩‍👧‍👦';
              break;
            case 'Quarks':
              iconName = '✨';
              break;
            case 'Notifications':
              iconName = '🔔';
              break;
            default:
              iconName = '?';
          }
          return <TabIcon name={iconName} focused={focused} />;
        },
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: '#757575',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E0E0E0',
        },
        headerStyle: {
          backgroundColor: '#4CAF50',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ title: 'Woodley Tracker' }}
      />
      <Tab.Screen 
        name="Woodley" 
        component={WoodleyProfileScreen}
        options={{ title: 'Woodley\'s Profile' }}
      />
      <Tab.Screen 
        name="Family" 
        component={FamilyScreen}
        options={{ title: 'Family' }}
      />
      <Tab.Screen 
        name="Quarks" 
        component={WoodleyQuarksScreen}
        options={{ title: 'Woodley Quarks' }}
      />
      <Tab.Screen 
        name="Notifications" 
        component={NotificationSettingsScreen}
        options={{ title: 'Notifications' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconFocused: {
    backgroundColor: '#4CAF50',
  },
  tabIconText: {
    fontSize: 16,
    color: '#757575',
  },
  tabIconTextFocused: {
    color: '#FFFFFF',
  },
});
