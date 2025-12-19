import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { getMesDossiers, Dossier } from '../services/api';
import Card from '../components/Card';
import StatCard from '../components/StatCard';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDossiers();
  }, []);

  const loadDossiers = async () => {
    try {
      const data = await getMesDossiers();
      setDossiers(data);
    } catch (error) {
      console.error('Erreur lors du chargement des dossiers:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: dossiers.length,
    enCours: dossiers.filter(d => d.status === 'EN_COURS').length,
    valides: dossiers.filter(d => d.status === 'ACCEPTEE').length,
  };

  const recentActivity = dossiers
    .sort((a, b) => new Date(b.temps).getTime() - new Date(a.temps).getTime())
    .slice(0, 2);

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
          <TouchableOpacity
            onPress={() => navigation.navigate('Alertes' as never)}
            style={styles.notificationButton}
          >
            <Ionicons name="notifications" size={24} color="#fff" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>
          Bienvenue, {user?.name || user?.email || 'Utilisateur'}
        </Text>
        <Text style={styles.slogan}>
          Gérez vos autorisations d'urbanisme en toute simplicité
        </Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <StatCard
          icon="document-text"
          value={stats.total.toString()}
          label="Dossiers"
          color="#3b82f6"
        />
        <StatCard
          icon="time"
          value={stats.enCours.toString()}
          label="En cours"
          color="#f59e0b"
        />
        <StatCard
          icon="checkmark-circle"
          value={stats.valides.toString()}
          label="Validés"
          color="#10b981"
        />
      </View>

      {/* Recent Validation Notification */}
      {recentActivity.length > 0 && recentActivity[0].status === 'ACCEPTEE' && (
        <Card style={styles.notificationCard}>
          <View style={styles.notificationContent}>
            <Ionicons name="trending-up" size={24} color="#10b981" />
            <View style={styles.notificationText}>
              <Text style={styles.notificationTitle}>Votre dossier</Text>
              <Text style={styles.notificationBold}>{recentActivity[0].id}</Text>
              <Text style={styles.notificationTitle}> a été validé ! 🎉</Text>
            </View>
          </View>
        </Card>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('NouvelleDemande' as never)}
        >
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.primaryButtonText}>Déposer une nouvelle demande</Text>
        </TouchableOpacity>
        <View style={styles.secondaryButtons}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('MesDossiers' as never)}
          >
            <Ionicons name="search" size={20} color="#3b82f6" />
            <Text style={styles.secondaryButtonText}>Suivre mes dossiers</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Profil' as never)}
          >
            <Ionicons name="person" size={20} color="#3b82f6" />
            <Text style={styles.secondaryButtonText}>Mon profil</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activité récente</Text>
        {recentActivity.map((activity) => (
          <Card key={activity.id} style={styles.activityCard}>
            <View style={styles.activityContent}>
              <Ionicons
                name={activity.status === 'ACCEPTEE' ? 'checkmark-circle' : 'document-text'}
                size={24}
                color={activity.status === 'ACCEPTEE' ? '#10b981' : '#3b82f6'}
              />
              <View style={styles.activityText}>
                <Text style={styles.activityTitle}>
                  {activity.status === 'ACCEPTEE' ? 'Dossier validé' : 'Document ajouté'}
                </Text>
                <Text style={styles.activityDescription}>
                  {activity.id} - {activity.typeAutorization}
                </Text>
                <Text style={styles.activityTime}>
                  {new Date(activity.temps).toLocaleDateString('fr-FR')}
                </Text>
              </View>
            </View>
          </Card>
        ))}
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
  notificationButton: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  welcomeSection: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  slogan: {
    fontSize: 14,
    color: '#6b7280',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  notificationCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#f3f4f6',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationText: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    color: '#374151',
  },
  notificationBold: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    gap: 8,
  },
  secondaryButtonText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '600',
  },
  activityCard: {
    marginBottom: 12,
  },
  activityContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityText: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
});

