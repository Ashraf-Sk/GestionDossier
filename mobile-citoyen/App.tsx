import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import SuiviScreen from './src/screens/SuiviScreen';
import DossierDetailScreen from './src/screens/DossierDetailScreen';
import NouvelleDemandeScreen from './src/screens/NouvelleDemandeScreen';
import Etape1Screen from './src/screens/NouvelleDemande/Etape1Screen';
import Etape2Screen from './src/screens/NouvelleDemande/Etape2Screen';
import Etape3Screen from './src/screens/NouvelleDemande/Etape3Screen';
import Etape4Screen from './src/screens/NouvelleDemande/Etape4Screen';
import { DemandeProvider } from './src/context/DemandeContext';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Accueil') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Suivi') {
            iconName = focused ? 'search' : 'search-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#6b7280',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
      })}
    >
      <Tab.Screen 
        name="Accueil" 
        component={HomeScreen}
        options={{ tabBarLabel: 'Accueil' }}
      />
      <Tab.Screen 
        name="Suivi" 
        component={SuiviScreen}
        options={{ tabBarLabel: 'Suivi' }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="MainTabs" 
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="DossierDetail" 
        component={DossierDetailScreen}
        options={{ 
          title: 'Détails du dossier',
          headerBackTitle: 'Retour'
        }}
      />
      <Stack.Screen 
        name="NouvelleDemande" 
        component={NouvelleDemandeScreen}
        options={{ 
          title: 'Nouvelle demande',
          headerBackTitle: 'Retour'
        }}
      />
      <Stack.Screen 
        name="Etape1" 
        component={Etape1Screen}
        options={{ 
          title: 'Étape 1 sur 4',
          headerBackTitle: 'Retour'
        }}
      />
      <Stack.Screen 
        name="Etape2" 
        component={Etape2Screen}
        options={{ 
          title: 'Étape 2 sur 4',
          headerBackTitle: 'Retour'
        }}
      />
      <Stack.Screen 
        name="Etape3" 
        component={Etape3Screen}
        options={{ 
          title: 'Étape 3 sur 4',
          headerBackTitle: 'Retour'
        }}
      />
      <Stack.Screen 
        name="Etape4" 
        component={Etape4Screen}
        options={{ 
          title: 'Étape 4 sur 4',
          headerBackTitle: 'Retour'
        }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <DemandeProvider>
        <NavigationContainer>
          <AppNavigator />
          <StatusBar style="auto" />
        </NavigationContainer>
      </DemandeProvider>
    </SafeAreaProvider>
  );
}

