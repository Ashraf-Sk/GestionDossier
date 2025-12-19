import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { getMesDossiers, Dossier } from '../services/api';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function SuiviScreen() {
  const navigation = useNavigation<NavigationProp<any>>();
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDossiers();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACCEPTEE':
        return { color: '#10b981', icon: 'checkmark-circle', text: 'Validé' };
      case 'EN_COURS':
        return { color: '#3b82f6', icon: 'time', text: 'En cours' };
      case 'REJETE':
        return { color: '#ef4444', icon: 'close-circle', text: 'Rejeté' };
      default:
        return { color: '#6b7280', icon: 'document', text: status };
    }
  };

  const getProgression = (dossier: Dossier): number => {
    if (dossier.progression) return dossier.progression;
    if (dossier.status === 'ACCEPTEE') return 100;
    if (dossier.status === 'EN_COURS') return 65;
    return 0;
  };

  return (
    <View style={styles.container}>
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
            onPress={() => navigation.navigate('Alertes')}
            style={styles.notificationButton}
          >
            <Ionicons name="notifications" size={24} color="#fff" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mes dossiers</Text>
          <Text style={styles.sectionSubtitle}>
            Suivez l'évolution de vos demandes
          </Text>
        </View>

        {loading ? (
          <View style={styles.center}>
            <Text>Chargement...</Text>
          </View>
        ) : dossiers.length === 0 ? (
          <View style={styles.center}>
            <Ionicons name="document-outline" size={64} color="#9ca3af" />
            <Text style={styles.emptyText}>Aucun dossier trouvé</Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => navigation.navigate('NouvelleDemande')}
            >
              <Text style={styles.emptyButtonText}>Créer un nouveau dossier</Text>
            </TouchableOpacity>
          </View>
        ) : (
          dossiers.map((dossier) => {
            const status = getStatusBadge(dossier.status);
            const progression = getProgression(dossier);

            return (
              <TouchableOpacity
                key={dossier.id}
                onPress={() =>
                  navigation.navigate('DossierDetail', { id: dossier.id })
                }
              >
                <Card style={styles.dossierCard}>
                  <View style={styles.dossierHeader}>
                    <View style={styles.dossierInfo}>
                      <Text style={styles.dossierId}>{dossier.id}</Text>
                      <Text style={styles.dossierTitle}>
                        {dossier.titre || dossier.typeAutorization}
                      </Text>
                      <Text style={styles.dossierType}>{dossier.typeAutorization}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
                  </View>

                  <View style={styles.dossierFooter}>
                    <View style={styles.dossierDate}>
                      <Ionicons name="calendar-outline" size={16} color="#6b7280" />
                      <Text style={styles.dateText}>
                        {new Date(dossier.temps).toLocaleDateString('fr-FR')}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: status.color + '20' },
                      ]}
                    >
                      <Ionicons name={status.icon as any} size={16} color={status.color} />
                      <Text style={[styles.statusText, { color: status.color }]}>
                        {status.text}
                      </Text>
                    </View>
                  </View>

                  <ProgressBar value={progression} style={styles.progress} />
                </Card>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </View>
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
  content: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 16,
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dossierCard: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  dossierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dossierInfo: {
    flex: 1,
  },
  dossierId: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  dossierTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  dossierType: {
    fontSize: 14,
    color: '#6b7280',
  },
  dossierFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dossierDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    fontSize: 12,
    color: '#6b7280',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  progress: {
    marginTop: 8,
  },
});

