import React, { useState } from 'react';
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
import * as DocumentPicker from 'expo-document-picker';
import { useNavigation } from '@react-navigation/native';
import ProgressBar from '../../components/ProgressBar';

export default function Etape3Screen() {
  const navigation = useNavigation();
  const [documents, setDocuments] = useState<any[]>([]);

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets) {
        setDocuments([...documents, ...result.assets]);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sélectionner le document');
    }
  };

  const handleNext = () => {
    navigation.navigate('Etape4' as never);
  };

  const requiredDocuments = [
    'Plan architectural',
    'Titre foncier ou attestation de propriété',
    'Note de calcul (si applicable)',
    'Copie CIN du demandeur',
  ];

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
          <Text style={styles.headerSubtitle}>Étape 3 sur 4</Text>
        </View>
        <ProgressBar value={75} style={styles.progress} />
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="cloud-upload-outline" size={24} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Documents requis</Text>
          </View>

          {/* Upload Area */}
          <TouchableOpacity
            style={styles.uploadArea}
            onPress={handlePickDocument}
          >
            <Ionicons name="cloud-upload-outline" size={48} color="#9ca3af" />
            <Text style={styles.uploadText}>Cliquez pour ajouter vos documents</Text>
            <Text style={styles.uploadSubtext}>
              PDF, JPG, PNG (Max 10MB par fichier)
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={handlePickDocument}
            >
              <Text style={styles.browseButtonText}>Parcourir</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Required Documents */}
          <View style={styles.requiredSection}>
            <Text style={styles.requiredTitle}>Documents obligatoires:</Text>
            {requiredDocuments.map((doc, index) => (
              <View key={index} style={styles.requiredItem}>
                <Ionicons name="checkmark-circle-outline" size={20} color="#6b7280" />
                <Text style={styles.requiredText}>{doc}</Text>
              </View>
            ))}
          </View>

          {/* Selected Documents */}
          {documents.length > 0 && (
            <View style={styles.documentsList}>
              <Text style={styles.documentsTitle}>Documents sélectionnés:</Text>
              {documents.map((doc, index) => (
                <View key={index} style={styles.documentItem}>
                  <Ionicons name="document-text" size={20} color="#3b82f6" />
                  <Text style={styles.documentName} numberOfLines={1}>
                    {doc.name}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setDocuments(documents.filter((_, i) => i !== index));
                    }}
                  >
                    <Ionicons name="close-circle" size={20} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>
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
          style={styles.nextButton}
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>Suivant</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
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
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  uploadArea: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginBottom: 24,
  },
  uploadText: {
    fontSize: 16,
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 20,
  },
  browseButton: {
    backgroundColor: '#6b7280',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  browseButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  requiredSection: {
    marginBottom: 24,
  },
  requiredTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  requiredItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  requiredText: {
    fontSize: 14,
    color: '#374151',
  },
  documentsList: {
    marginTop: 8,
  },
  documentsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    gap: 12,
  },
  documentName: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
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
  nextButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    gap: 8,
  },
  nextButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});

