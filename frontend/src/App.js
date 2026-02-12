import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import '@/App.css';
import LandingPage from '@/pages/LandingPage';
import AuthPage from '@/pages/AuthPage';
import Dashboard from '@/pages/Dashboard';
import BookingPage from '@/pages/BookingPage';
import AdminPanel from '@/pages/AdminPanel';
import GalleryPage from '@/pages/GalleryPage';
import LiveCameraPage from '@/pages/LiveCameraPage';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Yükleniyor...</div>;
  }

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
          <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <AuthPage onLogin={login} />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={logout} /> : <Navigate to="/auth" />} />
          <Route path="/booking" element={user ? <BookingPage user={user} onLogout={logout} /> : <Navigate to="/auth" />} />
          <Route path="/gallery" element={user ? <GalleryPage user={user} onLogout={logout} /> : <Navigate to="/auth" />} />
          <Route path="/live-camera" element={user ? <LiveCameraPage user={user} onLogout={logout} /> : <Navigate to="/auth" />} />
          <Route path="/admin" element={user && user.role === 'admin' ? <AdminPanel user={user} onLogout={logout} /> : <Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;