import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';

interface Notification {
  id: string;
  type: 'validated' | 'document' | 'missing';
  title: string;
  message: string;
  time: string;
  isNew: boolean;
  dossierId?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'validated',
    title: 'Dossier validé',
    message: 'Votre dossier DOS-2025-015 a été validé avec succès !',
    time: 'Il y a 2 heures',
    isNew: true,
    dossierId: 'DOS-2025-015',
  },
  {
    id: '2',
    type: 'document',
    title: 'Document ajouté',
    message: 'Le plan architectural a été ajouté à votre dossier DOS-2025-016',
    time: 'Hier à 14:30',
    isNew: true,
    dossierId: 'DOS-2025-016',
  },
  {
    id: '3',
    type: 'validated',
    title: 'Dossier validé',
    message: 'Votre dossier DOS-2025-012 a été approuvé',
    time: '28 janvier 2025',
    isNew: false,
    dossierId: 'DOS-2025-012',
  },
  {
    id: '4',
    type: 'missing',
    title: 'Document manquant',
    message: 'Veuillez ajouter le titre foncier pour le dossier DOS-2025-016',
    time: '25 janvier 2025',
    isNew: false,
    dossierId: 'DOS-2025-016',
  },
];

export default function NotificationsScreen() {
  const [notifications] = useState<Notification[]>(mockNotifications);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'validated':
        return { name: 'checkmark-circle', color: '#10b981' };
      case 'document':
        return { name: 'document-text', color: '#3b82f6' };
      case 'missing':
        return { name: 'alert-circle', color: '#f59e0b' };
      default:
        return { name: 'notifications', color: '#6b7280' };
    }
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
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <Text style={styles.sectionSubtitle}>
            Restez informé de l'évolution de vos dossiers
          </Text>
        </View>

        {notifications.map((notification) => {
          const icon = getNotificationIcon(notification.type);

          return (
            <Card key={notification.id} style={styles.notificationCard}>
              <View style={styles.notificationContent}>
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: icon.color + '20' },
                  ]}
                >
                  <Ionicons name={icon.name as any} size={24} color={icon.color} />
                </View>
                <View style={styles.notificationText}>
                  <View style={styles.notificationHeader}>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                    {notification.isNew && (
                      <View style={styles.newBadge}>
                        <Text style={styles.newBadgeText}>Nouveau</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.notificationMessage}>{notification.message}</Text>
                  <View style={styles.notificationTime}>
                    <Ionicons name="time-outline" size={14} color="#9ca3af" />
                    <Text style={styles.timeText}>{notification.time}</Text>
                  </View>
                </View>
              </View>
            </Card>
          );
        })}

        <View style={styles.footer}>
          <Text style={styles.footerText}>Toutes les notifications chargées</Text>
        </View>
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
  },
  notificationCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#f3f4f6',
  },
  notificationContent: {
    flexDirection: 'row',
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  newBadge: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
    lineHeight: 20,
  },
  notificationTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#9ca3af',
  },
});

