import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { Calendar as CalendarIcon, Clock, ArrowLeft, UserCircle, LogOut } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookingPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookedTimes, setBookedTimes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Generate time slots (00:00 to 23:00)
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
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const response = await axios.get(`${API}/appointments/availability/${dateStr}`);
      setBookedTimes(response.data.booked_times || []);
    } catch (error) {
      console.error('Availability fetch error:', error);
    }
  };

  const handleBooking = async () => {
    if (!selectedTime) {
      toast.error('Lütfen bir saat seçin');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      
      await axios.post(
        `${API}/appointments`,
        {
          date: dateStr,
          time: selectedTime
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      toast.success('Randevu başarıyla oluşturuldu!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Randevu oluşturulamadı');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                data-testid="back-to-dashboard-button"
                onClick={() => navigate('/dashboard')}
                className="text-slate-600 hover:text-emerald-600 font-medium hover:bg-emerald-50 rounded-lg p-2 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-bold text-slate-900">Yeni Randevu</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-700">
                <UserCircle className="w-5 h-5" />
                <span className="font-medium">{user.first_name} {user.last_name}</span>
              </div>
              <button
                data-testid="logout-button"
                onClick={handleLogout}
                className="text-slate-600 hover:text-red-600 font-medium hover:bg-red-50 rounded-lg px-4 py-2 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Çıkış
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Calendar Section */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <CalendarIcon className="w-5 h-5 text-emerald-600" />
                <h2 className="text-xl font-bold text-slate-900">Tarih Seçin</h2>
              </div>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                locale={tr}
                className="rounded-xl"
                classNames={{
                  months: "space-y-4",
                  month: "space-y-4",
                  caption: "flex justify-center pt-1 relative items-center",
                  caption_label: "text-sm font-medium",
                  nav: "space-x-1 flex items-center",
                  nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
                  table: "w-full border-collapse space-y-1",
                  head_row: "flex",
                  head_cell: "text-slate-500 rounded-md w-9 font-normal text-[0.8rem]",
                  row: "flex w-full mt-2",
                  cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-emerald-100 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                  day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-emerald-50 rounded-md",
                  day_selected: "bg-emerald-500 text-white hover:bg-emerald-600 hover:text-white focus:bg-emerald-600 focus:text-white",
                  day_today: "bg-emerald-50 text-emerald-600 font-bold",
                  day_outside: "text-slate-400 opacity-50",
                  day_disabled: "text-slate-400 opacity-50",
                  day_hidden: "invisible",
                }}
              />
              {selectedDate && (
                <div className="mt-4 p-4 bg-emerald-50 rounded-xl">
                  <p className="text-sm text-slate-600">Seçili Tarih:</p>
                  <p className="text-lg font-bold text-emerald-700">
                    {format(selectedDate, 'd MMMM yyyy, EEEE', { locale: tr })}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Time Slots Section */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-emerald-600" />
                <h2 className="text-xl font-bold text-slate-900">Saat Seçin</h2>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-6">
                {timeSlots.map((time) => {
                  const isBooked = bookedTimes.includes(time);
                  const isSelected = selectedTime === time;

                  return (
                    <button
                      key={time}
                      data-testid={`time-slot-${time}`}
                      onClick={() => !isBooked && setSelectedTime(time)}
                      disabled={isBooked}
                      className={`
                        py-3 rounded-xl font-medium transition-all
                        ${
                          isBooked
                            ? 'bg-slate-100 border-2 border-transparent text-slate-400 cursor-not-allowed line-through'
                            : isSelected
                            ? 'bg-emerald-500 border-2 border-emerald-500 text-white shadow-md transform scale-105'
                            : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600'
                        }
                      `}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>

              {/* Confirm Button */}
              <div className="border-t border-slate-200 pt-6">
                {selectedTime && (
                  <div className="mb-4 p-4 bg-slate-50 rounded-xl">
                    <p className="text-sm text-slate-600 mb-1">Seçiminiz:</p>
                    <p className="text-lg font-bold text-slate-900">
                      {format(selectedDate, 'd MMMM yyyy', { locale: tr })} - {selectedTime}
                    </p>
                  </div>
                )}
                <button
                  data-testid="confirm-booking-button"
                  onClick={handleBooking}
                  disabled={!selectedTime || loading}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? 'Randevu Oluşturuluyor...' : 'Randevuyu Onayla'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookingPage;