import React, { useState, useEffect, useContext } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Card, Text, Button, FAB, Appbar } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import api from '../config/api';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

const DashboardScreen = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await api.get('/appointments');
      setAppointments(response.data);
    } catch (error) {
      alert('Randevular yüklenemedi');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleDelete = async (appointmentId) => {
    try {
      await api.delete(`/appointments/${appointmentId}`);
      alert('Randevu iptal edildi');
      fetchAppointments();
    } catch (error) {
      alert('Randevu iptal edilemedi');
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAppointments();
  };

  const now = new Date();
  const upcomingAppointments = appointments.filter(apt => {
    const aptDate = new Date(`${apt.date}T${apt.time}`);
    return aptDate >= now;
  });
  const pastAppointments = appointments.filter(apt => {
    const aptDate = new Date(`${apt.date}T${apt.time}`);
    return aptDate < now;
  });

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Halı Saha Randevu" titleStyle={styles.headerTitle} />
        {user?.role === 'admin' && (
          <Appbar.Action icon="shield-crown" onPress={() => navigation.navigate('Admin')} />
        )}
        <Appbar.Action icon="logout" onPress={logout} />
      </Appbar.Header>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.stats}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Aktif Randevular</Text>
              <Text style={styles.statValue}>{upcomingAppointments.length}</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Geçmiş</Text>
              <Text style={styles.statValue}>{pastAppointments.length}</Text>
            </Card.Content>
          </Card>
        </View>

        <Card style={styles.actionCard} onPress={() => navigation.navigate('Gallery')}>
          <Card.Content style={styles.actionContent}>
            <Text style={styles.actionIcon}>📷</Text>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionText}>Galeri</Text>
              <Text style={styles.actionSubtext}>Halı saha fotoğrafları</Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.actionCard} onPress={() => navigation.navigate('LiveCamera')}>
          <Card.Content style={styles.actionContent}>
            <Text style={styles.actionIcon}>📹</Text>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionText}>Canlı Kameralar</Text>
              <Text style={styles.actionSubtext}>4 UNV kamera izle</Text>
            </View>
          </Card.Content>
        </Card>

        {upcomingAppointments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Yaklaşan Randevular</Text>
            {upcomingAppointments.map((apt) => (
              <Card key={apt.id} style={styles.appointmentCard}>
                <Card.Content>
                  <View style={styles.appointmentHeader}>
                    <View>
                      <Text style={styles.appointmentDate}>
                        📅 {format(parseISO(apt.date), 'd MMMM yyyy', { locale: tr })}
                      </Text>
                      <Text style={styles.appointmentTime}>🕐 {apt.time}</Text>
                    </View>
                    <Button
                      mode="text"
                      onPress={() => handleDelete(apt.id)}
                      textColor="#EF4444"
                      compact
                    >
                      İptal
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}

        {pastAppointments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Geçmiş Randevular</Text>
            {pastAppointments.map((apt) => (
              <Card key={apt.id} style={styles.pastCard}>
                <Card.Content>
                  <Text style={styles.pastDate}>
                    📅 {format(parseISO(apt.date), 'd MMMM yyyy', { locale: tr })}
                  </Text>
                  <Text style={styles.pastTime}>🕐 {apt.time}</Text>
                </Card.Content>
              </Card>
            ))}
          </View>
        )}

        {appointments.length === 0 && !loading && (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>Henüz randevunuz yok</Text>
            <Text style={styles.emptyText}>İlk randevunuzu alarak başlayın!</Text>
          </View>
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('Booking')}
        label="Randevu Al"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    elevation: 4,
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
  appointmentCard: {
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appointmentDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 4,
  },
  appointmentTime: {
    fontSize: 14,
    color: '#64748B',
  },
  pastCard: {
    marginBottom: 12,
    backgroundColor: '#F1F5F9',
    opacity: 0.7,
  },
  pastDate: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  pastTime: {
    fontSize: 14,
    color: '#94A3B8',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#10B981',
  },
  actionCard: {
    marginBottom: 20,
    backgroundColor: '#10B981',
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionIcon: {
    fontSize: 24,
  },
  actionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  actionTextContainer: {
    flex: 1,
  },
  actionSubtext: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
});

export default DashboardScreen;