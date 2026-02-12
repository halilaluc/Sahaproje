import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Appbar, Text, Card, Button, Divider } from 'react-native-paper';
import api from '../config/api';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

const AdminScreen = ({ navigation }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAllAppointments();
  }, []);

  const fetchAllAppointments = async () => {
    try {
      const response = await api.get('/appointments/all');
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
      alert('Randevu silindi');
      fetchAllAppointments();
    } catch (error) {
      alert('Randevu silinemedi');
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAllAppointments();
  };

  const groupedAppointments = appointments.reduce((acc, apt) => {
    if (!acc[apt.date]) {
      acc[apt.date] = [];
    }
    acc[apt.date].push(apt);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedAppointments).sort();

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Admin Panel" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.stats}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Toplam Randevu</Text>
              <Text style={styles.statValue}>{appointments.length}</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text style={styles.statLabel}>Farklı Tarih</Text>
              <Text style={styles.statValue}>{sortedDates.length}</Text>
            </Card.Content>
          </Card>
        </View>

        {appointments.length === 0 && !loading ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>Henüz randevu yok</Text>
            <Text style={styles.emptyText}>Kullanıcılar randevu aldığında burada görünecek.</Text>
          </View>
        ) : (
          sortedDates.map((date) => {
            const dateAppointments = groupedAppointments[date].sort((a, b) => a.time.localeCompare(b.time));
            
            return (
              <Card key={date} style={styles.dateCard}>
                <Card.Title
                  title={format(parseISO(date), 'd MMMM yyyy, EEEE', { locale: tr })}
                  subtitle={`${dateAppointments.length} randevu`}
                  titleStyle={styles.dateTitle}
                />
                <Card.Content>
                  {dateAppointments.map((apt, index) => (
                    <View key={apt.id}>
                      {index > 0 && <Divider style={styles.divider} />}
                      <View style={styles.appointmentRow}>
                        <View style={styles.appointmentInfo}>
                          <Text style={styles.appointmentTime}>🕐 {apt.time}</Text>
                          <Text style={styles.appointmentUser}>👤 {apt.user_name}</Text>
                          <Text style={styles.appointmentContact}>📧 {apt.user_email}</Text>
                          <Text style={styles.appointmentContact}>📱 {apt.user_phone}</Text>
                        </View>
                        <Button
                          mode="text"
                          onPress={() => handleDelete(apt.id)}
                          textColor="#EF4444"
                          compact
                        >
                          Sil
                        </Button>
                      </View>
                    </View>
                  ))}
                </Card.Content>
              </Card>
            );
          })
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#0F172A',
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#FFFFFF',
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
  dateCard: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  dateTitle: {
    fontWeight: 'bold',
    color: '#10B981',
  },
  divider: {
    marginVertical: 12,
  },
  appointmentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  appointmentUser: {
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 2,
  },
  appointmentContact: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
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
    textAlign: 'center',
  },
});

export default AdminScreen;