import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';

export default function ProfilScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#3b82f6', '#2563eb']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Mon Dossier Urbain</Text>
            <Text style={styles.headerSubtitle}>Maroc Digital 2025</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Profile Card */}
      <View style={styles.profileSection}>
        <LinearGradient
          colors={['#3b82f6', '#2563eb']}
          style={styles.profileCard}
        >
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
          </View>
          <Text style={styles.profileName}>
            {user?.name || 'Mohamed Alami'}
          </Text>
          <Text style={styles.profileRole}>Citoyen</Text>
        </LinearGradient>
      </View>

      {/* Contact Information */}
      <Card style={styles.contactCard}>
        <View style={styles.contactItem}>
          <View style={[styles.contactIcon, { backgroundColor: '#3b82f620' }]}>
            <Ionicons name="mail-outline" size={20} color="#3b82f6" />
          </View>
          <View style={styles.contactText}>
            <Text style={styles.contactLabel}>Email</Text>
            <Text style={styles.contactValue}>
              {user?.email || 'mohamed.alami@example.com'}
            </Text>
          </View>
        </View>

        <View style={styles.contactItem}>
          <View style={[styles.contactIcon, { backgroundColor: '#3b82f620' }]}>
            <Ionicons name="call-outline" size={20} color="#3b82f6" />
          </View>
          <View style={styles.contactText}>
            <Text style={styles.contactLabel}>Téléphone</Text>
            <Text style={styles.contactValue}>+212 6 12 34 56 78</Text>
          </View>
        </View>

        <View style={styles.contactItem}>
          <View style={[styles.contactIcon, { backgroundColor: '#3b82f620' }]}>
            <Ionicons name="location-outline" size={20} color="#3b82f6" />
          </View>
          <View style={styles.contactText}>
            <Text style={styles.contactLabel}>Adresse</Text>
            <Text style={styles.contactValue}>Casablanca, Maroc</Text>
          </View>
        </View>
      </Card>

      {/* Statistics */}
      <Card style={styles.statsCard}>
        <Text style={styles.cardTitle}>Statistiques</Text>
        <View style={styles.statsContainer}>
          <View style={[styles.statBox, { backgroundColor: '#e5e7eb' }]}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Dossiers</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: '#d1fae5' }]}>
            <Text style={[styles.statValue, { color: '#10b981' }]}>2</Text>
            <Text style={styles.statLabel}>Validés</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: '#fed7aa' }]}>
            <Text style={[styles.statValue, { color: '#f59e0b' }]}>1</Text>
            <Text style={styles.statLabel}>En cours</Text>
          </View>
        </View>
      </Card>

      {/* Recent History */}
      <Card style={styles.historyCard}>
        <Text style={styles.cardTitle}>Historique récent</Text>
        <View style={styles.historyItem}>
          <Ionicons name="calendar-outline" size={20} color="#10b981" />
          <View style={styles.historyText}>
            <Text style={styles.historyTitle}>DOS-2025-015 validé</Text>
            <Text style={styles.historyDate}>10 février 2025</Text>
          </View>
        </View>
        <View style={styles.historyItem}>
          <Ionicons name="calendar-outline" size={20} color="#3b82f6" />
          <View style={styles.historyText}>
            <Text style={styles.historyTitle}>DOS-2025-016 déposé</Text>
            <Text style={styles.historyDate}>10 février 2025</Text>
          </View>
        </View>
        <View style={styles.historyItem}>
          <Ionicons name="calendar-outline" size={20} color="#10b981" />
          <View style={styles.historyText}>
            <Text style={styles.historyTitle}>DOS-2025-012 validé</Text>
            <Text style={styles.historyDate}>28 janvier 2025</Text>
          </View>
        </View>
      </Card>

      {/* Settings */}
      <Card style={styles.settingsCard}>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="settings-outline" size={24} color="#6b7280" />
          <Text style={styles.settingText}>Paramètres</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="notifications-outline" size={24} color="#6b7280" />
          <Text style={styles.settingText}>Notifications</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="shield-checkmark-outline" size={24} color="#6b7280" />
          <Text style={styles.settingText}>Confidentialité</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="document-text-outline" size={24} color="#6b7280" />
          <Text style={styles.settingText}>Conditions d'utilisation</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </Card>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color="#fff" />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Version 1.0.0</Text>
        <Text style={styles.footerText}>© 2025 Maroc Digital - Tous droits réservés</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0e7ff',
    marginTop: 4,
  },
  profileSection: {
    padding: 20,
  },
  profileCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 16,
    color: '#e0e7ff',
  },
  contactCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 14,
    color: '#111827',
  },
  statsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  historyCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  historyText: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14,
    color: '#111827',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    color: '#6b7280',
  },
  settingsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
});

