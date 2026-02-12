import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { Calendar, Clock, Trash2, LogOut, Plus, UserCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/appointments`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(response.data);
    } catch (error) {
      toast.error('Randevular yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (appointmentId) => {
    if (!window.confirm('Bu randevuyu iptal etmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API}/appointments/${appointmentId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Randevu iptal edildi');
      fetchAppointments();
    } catch (error) {
      toast.error('Randevu iptal edilemedi');
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  // Separate upcoming and past appointments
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
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">Halı Saha Randevu</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-700">
                <UserCircle className="w-5 h-5" />
                <span className="font-medium">{user.first_name} {user.last_name}</span>
              </div>
              {user.role === 'admin' && (
                <button
                  data-testid="admin-panel-button"
                  onClick={() => navigate('/admin')}
                  className="text-slate-600 hover:text-emerald-600 font-medium hover:bg-emerald-50 rounded-lg px-4 py-2 transition-colors"
                >
                  Admin Panel
                </button>
              )}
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
        {/* Stats & CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Aktif Randevular</p>
                <p className="text-2xl font-bold text-slate-900">{upcomingAppointments.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Geçmiş Randevular</p>
                <p className="text-2xl font-bold text-slate-900">{pastAppointments.length}</p>
              </div>
            </div>
          </div>

          <button
            data-testid="new-booking-button"
            onClick={() => navigate('/booking')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3"
          >
            <Plus className="w-5 h-5" />
            Yeni Randevu Al
          </button>
        </div>

        {/* Gallery Button */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <button
            onClick={() => navigate('/gallery')}
            className="w-full bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-300 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📷</span>
            </div>
            <div className="text-left">
              <p className="text-lg font-bold text-slate-900">Galeri</p>
              <p className="text-sm text-slate-600">Halı saha fotoğraflarını görüntüle ve indir</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/live-camera')}
            className="w-full bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-300 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📹</span>
            </div>
            <div className="text-left">
              <p className="text-lg font-bold text-slate-900">Canlı Kameralar</p>
              <p className="text-sm text-slate-600">4 UNV kamera ile canlı görüntü izle</p>
            </div>
          </button>
        </div>

        {/* Upcoming Appointments */}
        {upcomingAppointments.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Yaklaşan Randevular</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingAppointments.map((apt) => (
                <div
                  key={apt.id}
                  data-testid={`appointment-card-${apt.id}`}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-emerald-600 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-semibold">
                          {format(parseISO(apt.date), 'd MMMM yyyy', { locale: tr })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{apt.time}</span>
                      </div>
                    </div>
                    <button
                      data-testid={`delete-appointment-${apt.id}`}
                      onClick={() => handleDelete(apt.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Past Appointments */}
        {pastAppointments.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Geçmiş Randevular</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="bg-slate-100 rounded-2xl border border-slate-200 p-6 opacity-75"
                >
                  <div className="flex items-center gap-2 text-slate-600 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">
                      {format(parseISO(apt.date), 'd MMMM yyyy', { locale: tr })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{apt.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Yükleniyor...</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Henüz randevunuz yok</h3>
            <p className="text-slate-600 mb-6">İlk randevunuzu alarak başlayın!</p>
            <button
              data-testid="empty-state-booking-button"
              onClick={() => navigate('/booking')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Randevu Al
            </button>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default Dashboard;