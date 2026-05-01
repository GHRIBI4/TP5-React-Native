import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

// 1. Import the Ionicons library provided by Expo
import { Ionicons } from '@expo/vector-icons'; 

import AccueilScreen from './screens/AccueilScreen';

function TendancesScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Écran des Tendances</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator 
        screenOptions={({ route }) => ({
          headerShown: false,
          
          // 2. Set up the icons dynamically based on the route name
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Accueil') {
              // House icon for Accueil
              iconName = focused ? 'home' : 'home-outline'; 
            } else if (route.name === 'Tendances') {
              // Trending icon for Tendances
              iconName = focused ? 'trending-up' : 'trending-up-outline'; 
            }

            // Return the icon component
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          
          // 3. Style the colors so they look nice
          tabBarActiveTintColor: '#00b4d8', // Active tab is teal/blue
          tabBarInactiveTintColor: '#888',  // Inactive tab is gray
          tabBarLabelStyle: { fontSize: 14, marginBottom: 5 }
        })}
      >
        <Tab.Screen name="Accueil" component={AccueilScreen} />
        <Tab.Screen name="Tendances" component={TendancesScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}