import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Contact from './pages/Contact';
import PatientDashboard from './pages/PatientDashboard';
import SymptomChecker from './pages/SymptomChecker';
import MedicalHistory from './pages/MedicalHistory';
import ReportUpload from './pages/ReportUpload';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientsList from './pages/PatientsList';
import RegisterPatient from './pages/RegisterPatient';
import PatientProfileDetail from './pages/PatientProfileDetail';
import PredictionReview from './pages/PredictionReview';

const DashboardRedirect = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  return user.role === 'doctor' 
    ? <Navigate to="/doctor/dashboard" /> 
    : <Navigate to="/patient/dashboard" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 flex flex-col">
          <Navbar />
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/dashboard" element={<DashboardRedirect />} />
              
              {/* Patient Routes */}
              <Route 
                path="/patient/dashboard" 
                element={
                  <ProtectedRoute role="patient">
                    <PatientDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/patient/checker" 
                element={
                  <ProtectedRoute role="patient">
                    <SymptomChecker />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/patient/history" 
                element={
                  <ProtectedRoute role="patient">
                    <MedicalHistory />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/patient/upload" 
                element={
                  <ProtectedRoute role="patient">
                    <ReportUpload />
                  </ProtectedRoute>
                } 
              />

              {/* Doctor Routes */}
              <Route 
                path="/doctor/dashboard" 
                element={
                  <ProtectedRoute role="doctor">
                    <DoctorDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/doctor/patients" 
                element={
                  <ProtectedRoute role="doctor">
                    <PatientsList />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/doctor/register-patient" 
                element={
                  <ProtectedRoute role="doctor">
                    <RegisterPatient />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/doctor/patient/:id" 
                element={
                  <ProtectedRoute role="doctor">
                    <PatientProfileDetail />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/doctor/prediction/:id" 
                element={
                  <ProtectedRoute role="doctor">
                    <PredictionReview />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
