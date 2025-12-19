import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import Card from '../components/Card';

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp<any>>();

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

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>
          Bienvenue
        </Text>
        <Text style={styles.slogan}>
          Déposez et suivez vos demandes d'autorisation d'urbanisme en toute simplicité
        </Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Services disponibles</Text>
        
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('NouvelleDemande')}
        >
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.primaryButtonText}>Déposer une nouvelle demande</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Suivi')}
        >
          <Ionicons name="search" size={20} color="#3b82f6" />
          <Text style={styles.secondaryButtonText}>Suivre une demande existante</Text>
        </TouchableOpacity>
      </View>

      {/* Info Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Comment ça marche ?</Text>
        
        <Card style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="document-text" size={32} color="#3b82f6" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>1. Déposez votre demande</Text>
            <Text style={styles.infoText}>
              Remplissez le formulaire en ligne avec les informations de votre projet et les documents requis.
            </Text>
          </View>
        </Card>

        <Card style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="time" size={32} color="#f59e0b" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>2. Recevez votre numéro</Text>
            <Text style={styles.infoText}>
              Après validation, vous recevrez un numéro unique pour suivre votre demande.
            </Text>
          </View>
        </Card>

        <Card style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="checkmark-circle" size={32} color="#10b981" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>3. Suivez l'évolution</Text>
            <Text style={styles.infoText}>
              Utilisez votre CIN et le numéro de demande pour consulter l'état d'avancement en temps réel.
            </Text>
          </View>
        </Card>
      </View>

      {/* Contact Info */}
      <View style={styles.section}>
        <Card style={styles.contactCard}>
          <Ionicons name="help-circle-outline" size={24} color="#3b82f6" />
          <View style={styles.contactContent}>
            <Text style={styles.contactTitle}>Besoin d'aide ?</Text>
            <Text style={styles.contactText}>
              Contactez le service d'urbanisme de votre commune pour toute question.
            </Text>
          </View>
        </Card>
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
    lineHeight: 20,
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
  secondaryButton: {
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
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    gap: 16,
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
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
  contactCard: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#eff6ff',
  },
  contactContent: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  contactText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});
