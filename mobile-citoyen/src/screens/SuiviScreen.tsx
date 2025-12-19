import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { suivreDossier, DossierDetail } from '../services/api';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function SuiviScreen() {
  const navigation = useNavigation<NavigationProp<any>>();
  const [cin, setCin] = useState('');
  const [numeroDemande, setNumeroDemande] = useState('');
  const [dossier, setDossier] = useState<DossierDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleRecherche = async () => {
    if (!cin.trim() || !numeroDemande.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir votre CIN et le numéro de demande');
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const data = await suivreDossier(cin.trim(), numeroDemande.trim());
      setDossier(data);
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Dossier non trouvé. Vérifiez votre CIN et le numéro de demande.');
      setDossier(null);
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

  const getProgression = (status: string): number => {
    if (status === 'ACCEPTEE') return 100;
    if (status === 'EN_COURS') return 65;
    if (status === 'REJETE') return 0;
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
            <Text style={styles.headerTitle}>Suivi de demande</Text>
            <Text style={styles.headerSubtitle}>Maroc Digital 2025</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Formulaire de recherche */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rechercher votre dossier</Text>
          <Text style={styles.sectionSubtitle}>
            Entrez votre CIN et le numéro de demande pour suivre l'évolution
          </Text>

          <Card style={styles.searchCard}>
            <View style={styles.inputContainer}>
              <Ionicons name="card-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Numéro CIN"
                placeholderTextColor="#9ca3af"
                value={cin}
                onChangeText={setCin}
                autoCapitalize="characters"
                keyboardType="default"
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="document-text-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Numéro de demande"
                placeholderTextColor="#9ca3af"
                value={numeroDemande}
                onChangeText={setNumeroDemande}
                autoCapitalize="characters"
              />
            </View>

            <TouchableOpacity
              style={[styles.searchButton, loading && styles.searchButtonDisabled]}
              onPress={handleRecherche}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons name="search" size={20} color="#fff" />
                  <Text style={styles.searchButtonText}>Rechercher</Text>
                </>
              )}
            </TouchableOpacity>
          </Card>
        </View>

        {/* Résultats */}
        {searched && !loading && (
          <>
            {dossier ? (
              <View style={styles.section}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('DossierDetail', { id: dossier.id, cin: cin.trim() })
                  }
                >
                  <Card style={styles.dossierCard}>
                    <View style={styles.dossierHeader}>
                      <View style={styles.dossierInfo}>
                        <Text style={styles.dossierId}>Dossier N° {dossier.id}</Text>
                        <Text style={styles.dossierTitle}>
                          {dossier.titre || dossier.typeAuthorization}
                        </Text>
                        <Text style={styles.dossierType}>{dossier.typeAuthorization}</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={24} color="#9ca3af" />
                    </View>

                    <View style={styles.dossierFooter}>
                      <View style={styles.dossierDate}>
                        <Ionicons name="calendar-outline" size={16} color="#6b7280" />
                        <Text style={styles.dateText}>
                          {new Date(dossier.date).toLocaleDateString('fr-FR')}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.statusBadge,
                          { backgroundColor: getStatusBadge(dossier.status).color + '20' },
                        ]}
                      >
                        <Ionicons 
                          name={getStatusBadge(dossier.status).icon as any} 
                          size={16} 
                          color={getStatusBadge(dossier.status).color} 
                        />
                        <Text style={[styles.statusText, { color: getStatusBadge(dossier.status).color }]}>
                          {getStatusBadge(dossier.status).text}
                        </Text>
                      </View>
                    </View>

                    <ProgressBar 
                      value={getProgression(dossier.status)} 
                      style={styles.progress} 
                    />
                  </Card>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.center}>
                <Ionicons name="document-outline" size={64} color="#9ca3af" />
                <Text style={styles.emptyText}>Aucun dossier trouvé</Text>
                <Text style={styles.emptySubtext}>
                  Vérifiez que votre CIN et le numéro de demande sont corrects
                </Text>
              </View>
            )}
          </>
        )}

        {/* Instructions */}
        {!searched && (
          <View style={styles.section}>
            <Card style={styles.infoCard}>
              <Ionicons name="information-circle-outline" size={24} color="#3b82f6" />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Comment obtenir votre numéro de demande ?</Text>
                <Text style={styles.infoText}>
                  Après avoir déposé une demande, vous recevrez un numéro unique. 
                  Utilisez ce numéro avec votre CIN pour suivre l'évolution de votre dossier.
                </Text>
              </View>
            </Card>
          </View>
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
    marginBottom: 20,
  },
  searchCard: {
    padding: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 50,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  searchButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  searchButtonDisabled: {
    opacity: 0.6,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dossierCard: {
    marginTop: 8,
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
  center: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});
