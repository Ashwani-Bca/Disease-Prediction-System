import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { 
  User, Mail, Phone, Calendar, Droplets, Save, ArrowLeft, 
  Activity, FileText, CheckCircle2, Loader2, AlertCircle 
} from 'lucide-react';

const PatientProfileDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    date_of_birth: '',
    gender: '',
    blood_group: '',
    phone: ''
  });

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await api.get(`/doctor/patient/${id}`);
        setPatient(response.data);
        setFormData({
          date_of_birth: response.data.date_of_birth || '',
          gender: response.data.gender || '',
          blood_group: response.data.blood_group || '',
          phone: response.data.phone || ''
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load patient profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchPatient();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError(null);
    try {
      const response = await api.put(`/doctor/patient/${id}`, formData);
      setPatient(response.data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setError("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto">
      <button 
        onClick={() => navigate('/doctor/patients')}
        className="flex items-center text-gray-600 hover:text-blue-600 transition mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition" />
        Back to Patients List
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Patient Info Summary */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-4xl mx-auto mb-4">
              {patient?.id}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{patient?.user.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{patient?.user.email}</p>
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
              Patient Profile
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              <Activity className="w-4 h-4 mr-2 text-blue-600" />
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-xl hover:bg-gray-50 text-sm font-medium text-gray-600 transition flex items-center">
                <FileText className="w-4 h-4 mr-3 text-gray-400" />
                View Prediction History
              </button>
              <button className="w-full text-left p-3 rounded-xl hover:bg-gray-50 text-sm font-medium text-gray-600 transition flex items-center">
                <Droplets className="w-4 h-4 mr-3 text-gray-400" />
                Laboratory Reports
              </button>
            </div>
          </div>
        </div>

        {/* Right: Edit Form */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Edit Patient Details</h2>
              {success && (
                <div className="flex items-center text-green-600 text-sm font-bold animate-in fade-in slide-in-from-right-4">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Saved successfully
                </div>
              )}
              {error && (
                <div className="flex items-center text-red-600 text-sm font-bold">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {error}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="date_of_birth"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.date_of_birth}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <User className="w-4 h-4 mr-2 text-gray-400" />
                    Gender
                  </label>
                  <select
                    name="gender"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <Droplets className="w-4 h-4 mr-2 text-gray-400" />
                    Blood Group
                  </label>
                  <select
                    name="blood_group"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.blood_group}
                    onChange={handleChange}
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition flex items-center justify-center disabled:opacity-70"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Save Full Profile
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfileDetail;
