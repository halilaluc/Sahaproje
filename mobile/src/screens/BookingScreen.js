import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Appbar, Text, Button, Card, Chip } from 'react-native-paper';
import { Calendar } from 'react-native-calendars';
import api from '../config/api';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const { width } = Dimensions.get('window');

const BookingScreen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookedTimes, setBookedTimes] = useState([]);
  const [loading, setLoading] = useState(false);

  const timeSlots = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0');
    timeSlots.push(`${hour}:00`);
  }

  useEffect(() => {
    if (selectedDate) {
      fetchAvailability();
    }
  }, [selectedDate]);

  const fetchAvailability = async () => {
    try {
      const response = await api.get(`/appointments/availability/${selectedDate}`);
      setBookedTimes(response.data.booked_times || []);
    } catch (error) {
      console.error('Availability fetch error:', error);
    }
  };

  const handleBooking = async () => {
    if (!selectedTime) {
      alert('Lütfen bir saat seçin');
      return;
    }

    setLoading(true);
    try {
      await api.post('/appointments', {
        date: selectedDate,
        time: selectedTime,
      });
      alert('Randevu başarıyla oluşturuldu!');
      navigation.goBack();
    } catch (error) {
      alert(error.response?.data?.detail || 'Randevu oluşturulamadı');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Yeni Randevu" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <Card style={styles.section}>
          <Card.Content>
            <Text style={styles.sectionTitle}>📅 Tarih Seçin</Text>
            <Calendar
              current={today}
              minDate={today}
              onDayPress={(day) => {
                setSelectedDate(day.dateString);
                setSelectedTime(null);
              }}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  selectedColor: '#10B981',
                },
              }}
              theme={{
                todayTextColor: '#10B981',
                selectedDayBackgroundColor: '#10B981',
                arrowColor: '#10B981',
              }}
            />
          </Card.Content>
        </Card>

        {selectedDate && (
          <Card style={styles.section}>
            <Card.Content>
              <Text style={styles.sectionTitle}>🕐 Saat Seçin</Text>
              <View style={styles.timeGrid}>
                {timeSlots.map((time) => {
                  const isBooked = bookedTimes.includes(time);
                  const isSelected = selectedTime === time;

                  return (
                    <Chip
                      key={time}
                      selected={isSelected}
                      disabled={isBooked}
                      onPress={() => !isBooked && setSelectedTime(time)}
                      style={[
                        styles.timeChip,
                        isBooked && styles.bookedChip,
                        isSelected && styles.selectedChip,
                      ]}
                      textStyle={[
                        styles.timeChipText,
                        isBooked && styles.bookedChipText,
                        isSelected && styles.selectedChipText,
                      ]}
                    >
                      {time}
                    </Chip>
                  );
                })}
              </View>
            </Card.Content>
          </Card>
        )}

        {selectedDate && selectedTime && (
          <Card style={styles.section}>
            <Card.Content>
              <Text style={styles.confirmLabel}>Seçiminiz:</Text>
              <Text style={styles.confirmText}>
                {format(new Date(selectedDate), 'd MMMM yyyy', { locale: tr })} - {selectedTime}
              </Text>
            </Card.Content>
          </Card>
        )}
      </ScrollView>

      {selectedDate && selectedTime && (
        <View style={styles.footer}>
          <Button
            mode="contained"
            onPress={handleBooking}
            loading={loading}
            disabled={loading}
            style={styles.confirmButton}
            labelStyle={styles.confirmButtonText}
          >
            Randevuyu Onayla
          </Button>
        </View>
      )}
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
  section: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 16,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeChip: {
    width: (width - 80) / 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  timeChipText: {
    color: '#0F172A',
  },
  bookedChip: {
    backgroundColor: '#F1F5F9',
    opacity: 0.5,
  },
  bookedChipText: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  selectedChip: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  selectedChipText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  confirmLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  confirmText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  footer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  confirmButton: {
    paddingVertical: 8,
    borderRadius: 25,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookingScreen;