import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ProgressBar from '../../components/ProgressBar';
import { useDemande } from '../../context/DemandeContext';

export default function Etape1Screen() {
  const navigation = useNavigation();
  const { demandeData, updateDemandeData } = useDemande();
  const [typeDemande, setTypeDemande] = useState(demandeData.typeAutorization);
  const [titre, setTitre] = useState(demandeData.titre);
  const [description, setDescription] = useState(demandeData.description);
  const [cin, setCin] = useState(demandeData.cin);

  const handleNext = () => {
    if (!cin.trim()) {
      alert('Veuillez saisir votre numéro CIN');
      return;
    }
    if (!typeDemande.trim()) {
      alert('Veuillez sélectionner un type de demande');
      return;
    }
    updateDemandeData({ cin: cin.trim(), typeAutorization: typeDemande, titre, description });
    navigation.navigate('Etape2' as never);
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
          <Text style={styles.headerSubtitle}>Étape 1 sur 4</Text>
        </View>
        <ProgressBar value={25} style={styles.progress} />
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="document-text-outline" size={24} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Informations personnelles</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Numéro CIN *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: AB123456"
              placeholderTextColor="#9ca3af"
              value={cin}
              onChangeText={setCin}
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.sectionHeader}>
            <Ionicons name="document-text-outline" size={24} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Type d'autorisation</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Sélectionnez le type de demande</Text>
            <TouchableOpacity style={styles.selectButton}>
              <Text style={styles.selectText}>
                {typeDemande || 'Choisir...'}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Titre du projet</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Construction villa R+1"
              placeholderTextColor="#9ca3af"
              value={titre}
              onChangeText={setTitre}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description du projet</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Décrivez brièvement votre projet..."
              placeholderTextColor="#9ca3af"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>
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
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: '#111827',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  selectButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectText: {
    fontSize: 16,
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

