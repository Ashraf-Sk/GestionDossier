import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { getDossierDetail, DossierDetail } from '../services/api';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function DossierDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { id, cin } = route.params as { id: string; cin?: string };
  const [dossier, setDossier] = useState<DossierDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDossier();
  }, [id, cin]);

  const loadDossier = async () => {
    try {
      const data = await getDossierDetail(id, cin);
      setDossier(data);
    } catch (error) {
      console.error('Erreur lors du chargement du dossier:', error);
    } finally {
      setLoading(false);
    }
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

  const getProgression = (): number => {
    if (!dossier) return 0;
    if (dossier.status === 'ACCEPTEE') return 100;
    if (dossier.status === 'EN_COURS') return 65;
    return 0;
  };

  const etapes = [
    { nom: 'Dépôt', statut: 'completé' },
    { nom: 'Vérification', statut: 'completé' },
    { nom: 'Instruction', statut: dossier?.status === 'EN_COURS' ? 'en-cours' : 'completé' },
    { nom: 'Validation', statut: dossier?.status === 'ACCEPTEE' ? 'completé' : 'en-attente' },
  ];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  if (!dossier) {
    return (
      <View style={styles.center}>
        <Text>Dossier introuvable</Text>
      </View>
    );
  }

  const status = getStatusBadge(dossier.status);
  const progression = getProgression();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#111827" />
        <Text style={styles.backText}>Retour à mes dossiers</Text>
      </TouchableOpacity>

      {/* Dossier Header Card */}
      <Card style={styles.headerCard}>
        <LinearGradient
          colors={['#3b82f6', '#2563eb']}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerInfo}>
              <Text style={styles.headerLabel}>Dossier N°</Text>
              <Text style={styles.headerId}>{dossier.id}</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: status.color + '40' },
              ]}
            >
              <Ionicons name={status.icon as any} size={16} color={status.color} />
              <Text style={[styles.statusText, { color: status.color }]}>
                {status.text}
              </Text>
            </View>
          </View>
          <Text style={styles.dossierTitle}>
            {dossier.titre || dossier.typeAuthorization}
          </Text>
          <Text style={styles.dossierType}>{dossier.typeAuthorization}</Text>
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Progression</Text>
              <Text style={styles.progressValue}>{progression}%</Text>
            </View>
            <ProgressBar value={progression} />
          </View>
        </LinearGradient>
      </Card>

      {/* Suivi des étapes */}
      <Card style={styles.etapesCard}>
        <Text style={styles.cardTitle}>Suivi des étapes</Text>
        {etapes.map((etape, index) => {
          const isCompleted = etape.statut === 'completé';
          const isInProgress = etape.statut === 'en-cours';

          return (
            <View key={index} style={styles.etapeItem}>
              <View style={styles.etapeIconContainer}>
                {isCompleted ? (
                  <Ionicons name="checkmark-circle" size={24} color="#10b981" />
                ) : isInProgress ? (
                  <Ionicons name="time" size={24} color="#3b82f6" />
                ) : (
                  <View style={styles.etapeIconPending} />
                )}
                {index < etapes.length - 1 && (
                  <View
                    style={[
                      styles.etapeLine,
                      { backgroundColor: isCompleted ? '#10b981' : '#e5e7eb' },
                    ]}
                  />
                )}
              </View>
              <View style={styles.etapeContent}>
                <Text
                  style={[
                    styles.etapeName,
                    { color: isCompleted ? '#111827' : '#6b7280' },
                  ]}
                >
                  {etape.nom}
                </Text>
                {index === 2 && dossier.date && (
                  <View style={styles.etapeDate}>
                    <Ionicons name="calendar-outline" size={14} color="#6b7280" />
                    <Text style={styles.dateText}>
                      {new Date(dossier.date).toLocaleDateString('fr-FR')}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </Card>

      {/* Informations du projet */}
      <Card style={styles.infoCard}>
        <Text style={styles.cardTitle}>Informations du projet</Text>
        <View style={styles.infoItem}>
          <Ionicons name="location-outline" size={20} color="#6b7280" />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Localisation</Text>
            <Text style={styles.infoValue}>
              {dossier.adresse || dossier.nomCommune || 'Non renseigné'}
            </Text>
          </View>
        </View>
        <View style={styles.infoGrid}>
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxLabel}>Surface</Text>
            <Text style={styles.infoBoxValue}>
              {dossier.surface ? `${dossier.surface} m²` : 'Non renseigné'}
            </Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxLabel}>Étages</Text>
            <Text style={styles.infoBoxValue}>
              {dossier.etages ? `R+${dossier.etages}` : 'Non renseigné'}
            </Text>
          </View>
        </View>
      </Card>

      {/* Documents */}
      <Card style={styles.documentsCard}>
        <Text style={styles.cardTitle}>Documents du dossier</Text>
        {dossier.documents.map((doc, index) => (
          <View key={index} style={styles.documentItem}>
            <View style={styles.documentInfo}>
              <Ionicons name="document-text-outline" size={20} color="#3b82f6" />
              <Text style={styles.documentName}>{doc.NomFichier}</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="download-outline" size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>
        ))}
      </Card>

      {/* Download Button if validated */}
      {dossier.status === 'ACCEPTEE' && (
        <TouchableOpacity style={styles.downloadButton}>
          <Ionicons name="download-outline" size={20} color="#fff" />
          <Text style={styles.downloadButtonText}>Télécharger l'autorisation</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 8,
  },
  backText: {
    fontSize: 16,
    color: '#111827',
  },
  headerCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  headerGradient: {
    padding: 20,
    borderRadius: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerInfo: {
    flex: 1,
  },
  headerLabel: {
    fontSize: 12,
    color: '#e0e7ff',
    marginBottom: 4,
  },
  headerId: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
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
  dossierTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  dossierType: {
    fontSize: 14,
    color: '#e0e7ff',
    marginBottom: 16,
  },
  progressSection: {
    marginTop: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    color: '#e0e7ff',
  },
  progressValue: {
    fontSize: 12,
    color: '#e0e7ff',
    fontWeight: '600',
  },
  etapesCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  etapeItem: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  etapeIconContainer: {
    alignItems: 'center',
    width: 24,
  },
  etapeIconPending: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  etapeLine: {
    width: 2,
    height: 40,
    marginTop: 4,
  },
  etapeContent: {
    flex: 1,
    paddingBottom: 16,
  },
  etapeName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  etapeDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#6b7280',
  },
  infoCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: '#111827',
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  infoBox: {
    flex: 1,
    paddingTop: 12,
  },
  infoBoxLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  infoBoxValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  documentsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  documentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    marginBottom: 8,
  },
  documentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  documentName: {
    fontSize: 14,
    color: '#111827',
  },
  downloadButton: {
    backgroundColor: '#10b981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

