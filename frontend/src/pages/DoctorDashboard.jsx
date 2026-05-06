import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { ClipboardList, Users, Clock, CheckCircle, ChevronRight, AlertCircle, Shield } from 'lucide-react';

const DoctorDashboard = () => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const response = await api.get('/doctor/predictions');
        setPredictions(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPredictions();
  }, []);

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Doctor Control Center</h1>
          <p className="text-gray-500 font-medium">Full clinical access to patient predictions and records</p>
        </div>
        <div className="flex items-center space-x-3 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
          <Shield className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-bold text-blue-700 uppercase tracking-wider">Clinical Access Mode</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-3 bg-amber-50 rounded-xl w-fit mb-4">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="text-lg font-bold mb-1">Pending Reviews</h3>
          <p className="text-3xl font-extrabold text-gray-900">{predictions.length}</p>
        </div>
        <Link to="/doctor/patients" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-blue-200 transition group">
          <div className="p-3 bg-blue-50 rounded-xl w-fit mb-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-bold mb-1">Total Patients</h3>
          <p className="text-gray-500 text-sm flex items-center group-hover:text-blue-600 transition">
            View all registered patients <ChevronRight className="w-4 h-4 ml-1" />
          </p>
        </Link>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-3 bg-green-50 rounded-xl w-fit mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-bold mb-1">Completed Reviews</h3>
          <p className="text-3xl font-extrabold text-gray-900">0</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-bold">Predictions Pending Review</h3>
          {predictions.length > 0 && (
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded-lg flex items-center">
              <AlertCircle className="w-3 h-3 mr-1" /> High Priority
            </span>
          )}
        </div>
        <div className="divide-y divide-gray-50">
          {loading ? (
            <div className="p-6 text-center text-gray-500">Loading predictions...</div>
          ) : predictions.length > 0 ? (
            predictions.map((pred) => (
              <div key={pred.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                    P{pred.patient_id}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Patient #{pred.patient_id}</h4>
                    <p className="text-sm text-gray-500">
                      AI Predicted: <span className="text-blue-600 font-medium">{pred.predicted_disease}</span> • 
                      {new Date(pred.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Link
                  to={`/doctor/prediction/${pred.id}`}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition"
                >
                  Review Case
                </Link>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-gray-500">
              <p>No predictions pending review at this time.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
