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
import { useNavigation } from '@react-navigation/native';
import ProgressBar from '../../components/ProgressBar';
import Card from '../../components/Card';

export default function Etape4Screen() {
  const navigation = useNavigation();

  const handleSubmit = () => {
    Alert.alert(
      'Demande soumise',
      'Votre demande sera traitée dans un délai de 48h. Vous recevrez une notification dès que votre dossier sera pris en charge.',
      [
        {
          text: 'OK',
          onPress: () => {
            navigation.navigate('MainTabs' as never);
          },
        },
      ]
    );
  };

  const summaryData = {
    type: 'Non renseigné',
    titre: 'Non renseigné',
    description: 'Non renseigné',
    adresse: 'Non renseigné',
    surface: '0 m²',
    etages: '0',
    documents: '0 fichier(s)',
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#3b82f6', '#2563eb']}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Nouvelle demande</Text>
          <Text style={styles.headerSubtitle}>Étape 4 sur 4</Text>
        </View>
        <ProgressBar value={100} style={styles.progress} />
      </LinearGradient>

      <ScrollView style={styles.content}>
        <Card style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="checkmark-circle" size={24} color="#10b981" />
            <Text style={styles.summaryTitle}>Récapitulatif</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Type de demande:</Text>
            <Text style={styles.summaryValue}>{summaryData.type}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Titre du projet:</Text>
            <Text style={styles.summaryValue}>{summaryData.titre}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Description:</Text>
            <Text style={styles.summaryValue}>{summaryData.description}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Adresse:</Text>
            <Text style={styles.summaryValue}>{summaryData.adresse}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Surface:</Text>
            <Text style={styles.summaryValue}>{summaryData.surface}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Étages:</Text>
            <Text style={styles.summaryValue}>{summaryData.etages}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Documents:</Text>
            <Text style={styles.summaryValue}>{summaryData.documents}</Text>
          </View>

          <View style={styles.infoBanner}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            <Text style={styles.infoText}>
              Votre demande sera traitée dans un délai de 48h. Vous recevrez une
              notification dès que votre dossier sera pris en charge.
            </Text>
          </View>
        </Card>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backFooterButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#6b7280" />
          <Text style={styles.backFooterText}>Retour</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Soumettre</Text>
        </TouchableOpacity>
      </View>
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
  backButton: {
    marginBottom: 12,
  },
  headerContent: {
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0e7ff',
  },
  progress: {
    marginTop: 12,
  },
  content: {
    flex: 1,
  },
  summaryCard: {
    margin: 20,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6b7280',
    flex: 1,
  },
  summaryValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: '#d1fae5',
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#065f46',
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  backFooterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    gap: 8,
  },
  backFooterText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '600',
  },
  submitButton: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
  },
  submitButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});

