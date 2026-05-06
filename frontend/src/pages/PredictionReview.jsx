import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Activity, ClipboardCheck, User, MessageSquare, Loader2, CheckCircle } from 'lucide-react';

const PredictionReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState({ confirmed_diagnosis: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        const response = await api.get(`/doctor/prediction/${id}`);
        setPrediction(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPrediction();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/doctor/review/${id}`, review);
      setSuccess(true);
      setTimeout(() => navigate('/doctor/dashboard'), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="pt-24 text-center">Loading case...</div>;
  if (!prediction) return <div className="pt-24 text-center text-red-600">Prediction not found.</div>;

  return (
    <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-gray-900 transition font-medium">
          &larr; Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Case Review #{id}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Patient Info */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <User className="w-5 h-5 mr-2 text-blue-600" /> Patient Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Patient ID</p>
                <p className="font-semibold text-gray-900">#{prediction.patient_id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Date of Submission</p>
                <p className="font-semibold text-gray-900">{new Date(prediction.created_at).toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* AI Prediction */}
          <div className="bg-blue-600 p-8 rounded-2xl text-white shadow-lg">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider mb-1">AI Prediction Result</p>
                <h2 className="text-3xl font-black">{prediction.predicted_disease}</h2>
              </div>
              <div className="bg-blue-500/50 px-3 py-1 rounded-lg text-sm font-bold">
                {(prediction.confidence_score * 100).toFixed(1)}% Confidence
              </div>
            </div>
            
            <div className="space-y-3">
              <p className="text-blue-100 text-sm font-bold uppercase tracking-wider">Alternative Conditions:</p>
              {prediction.top_conditions_json.slice(1).map((cond, i) => (
                <div key={i} className="flex justify-between items-center text-sm bg-blue-700/30 p-2 rounded-lg">
                  <span>{cond.disease}</span>
                  <span className="font-bold">{(cond.probability * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Submitted Symptoms */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-red-600" /> Submitted Symptoms
            </h3>
            <div className="flex flex-wrap gap-2">
              {prediction.symptoms_json.map((sId) => (
                <span key={sId} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  Symptom #{sId}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Review Form */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xl sticky top-24">
            {success ? (
              <div className="text-center py-8 animate-in zoom-in duration-300">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-green-50 rounded-full">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Review Submitted</h3>
                <p className="text-gray-500 text-sm">Returning to dashboard...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-lg font-bold flex items-center">
                  <ClipboardCheck className="w-5 h-5 mr-2 text-green-600" /> Clinical Review
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Confirmed Diagnosis</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="e.g. Type 2 Diabetes"
                      value={review.confirmed_diagnosis}
                      onChange={(e) => setReview({ ...review, confirmed_diagnosis: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Clinical Notes</label>
                    <textarea
                      required
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                      placeholder="Enter observation notes..."
                      value={review.notes}
                      onChange={(e) => setReview({ ...review, notes: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition flex items-center justify-center shadow-lg shadow-green-100"
                >
                  {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm & Complete'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionReview;
