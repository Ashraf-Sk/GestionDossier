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
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProfilScreen from './src/screens/ProfilScreen';
import LoginScreen from './src/screens/LoginScreen';
import DossierDetailScreen from './src/screens/DossierDetailScreen';
import NouvelleDemandeScreen from './src/screens/NouvelleDemandeScreen';
import Etape1Screen from './src/screens/NouvelleDemande/Etape1Screen';
import Etape2Screen from './src/screens/NouvelleDemande/Etape2Screen';
import Etape3Screen from './src/screens/NouvelleDemande/Etape3Screen';
import Etape4Screen from './src/screens/NouvelleDemande/Etape4Screen';

// Auth Context
import { AuthProvider, useAuth } from './src/context/AuthContext';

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
          } else if (route.name === 'MesDossiers') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Alertes') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Profil') {
            iconName = focused ? 'person' : 'person-outline';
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
        name="MesDossiers" 
        component={SuiviScreen}
        options={{ tabBarLabel: 'Mes Dossiers' }}
      />
      <Tab.Screen 
        name="Alertes" 
        component={NotificationsScreen}
        options={{ 
          tabBarLabel: 'Alertes',
          tabBarBadge: 2, // Vous pouvez le rendre dynamique
        }}
      />
      <Tab.Screen 
        name="Profil" 
        component={ProfilScreen}
        options={{ tabBarLabel: 'Profil' }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    );
  }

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
      <AuthProvider>
        <NavigationContainer>
          <AppNavigator />
          <StatusBar style="auto" />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

