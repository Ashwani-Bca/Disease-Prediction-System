import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Users, Search, Mail, Phone, Calendar, UserPlus } from 'lucide-react';

const PatientsList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await api.get('/doctor/patients');
        setPatients(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const filtered = patients.filter(p => 
    p.id.toString().includes(query) || 
    (p.phone && p.phone.includes(query)) ||
    (p.user && p.user.name.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="pt-24 pb-12 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Patients</h1>
          <p className="text-gray-500">Manage and view patient medical records</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/doctor/register-patient')}
            className="flex items-center px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Register New Patient
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by ID or Phone..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-full md:w-64"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-500">Loading patients...</div>
        ) : filtered.length > 0 ? (
          filtered.map((patient) => (
            <div key={patient.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                  {patient.id}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{patient.user?.name || `Patient #${patient.id}`}</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{patient.gender || 'Not Specified'}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>DOB: {patient.date_of_birth || 'N/A'}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{patient.phone || 'No phone provided'}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-4 h-4 mr-2 flex items-center justify-center text-[10px] font-bold bg-red-50 text-red-600 rounded-sm">B</div>
                  <span>Blood Group: {patient.blood_group || 'N/A'}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-50">
                <button 
                  onClick={() => navigate(`/doctor/patient/${patient.id}`)}
                  className="w-full py-2 bg-gray-50 text-gray-600 font-semibold rounded-lg hover:bg-gray-100 transition"
                >
                  View Full Profile
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">No patients found.</div>
        )}
      </div>
    </div>
  );
};

export default PatientsList;
