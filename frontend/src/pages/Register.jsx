import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { UserPlus, Mail, Lock, User, Briefcase, Award } from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('patient');
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    password: '',
    // Additional fields for role could be added here if needed during registration
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      console.log('Sending registration request:', { ...formData, role });
      const response = await api.post('/auth/register', { ...formData, role });
      console.log('Registration response:', response.data);
      navigate('/login');
    } catch (err) {
      console.error('Registration error object:', err);
      let msg = 'Registration failed. Please try again.';
      
      if (err.response) {
        // Server responded with a status code outside the 2xx range
        const detail = err.response.data?.detail;
        if (typeof detail === 'string') {
          msg = detail;
        } else if (Array.isArray(detail)) {
          msg = detail.map(d => d.msg).join(', ');
        } else {
          msg = `Server Error: ${err.response.status}`;
        }
      } else if (err.request) {
        // Request was made but no response was received
        msg = 'No response from server. Is the backend running?';
      } else {
        // Something else happened while setting up the request
        msg = err.message;
      }
      
      setError(msg);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="text-center">
          <div className="inline-flex p-3 bg-blue-50 rounded-2xl mb-4">
            <UserPlus className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Create Account</h2>
          <p className="mt-2 text-slate-500 font-medium">Join our AI healthcare network</p>
          
          <div className="mt-6 flex justify-center p-1 bg-slate-50 rounded-xl">
            <button
              onClick={() => setRole('patient')}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                role === 'patient' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Patient
            </button>
            <button
              onClick={() => setRole('doctor')}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                role === 'doctor' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Doctor
            </button>
          </div>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold flex items-center animate-shake">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 mr-2" />
            {error}
          </div>}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  name="name"
                  type="text"
                  required
                  className="input-field pl-12"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  name="email"
                  type="email"
                  required
                  className="input-field pl-12"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  name="password"
                  type="password"
                  required
                  className="input-field pl-12"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="btn-primary w-full py-4 text-lg"
            >
              Register as {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          </div>
        </form>
        <p className="text-center text-sm font-medium text-slate-500">
          Already have an account? <Link to="/login" className="text-blue-600 font-black hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
