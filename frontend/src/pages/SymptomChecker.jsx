import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import SymptomSelect from '../components/SymptomSelect';
import PredictionResultCard from '../components/PredictionResultCard';
import { Activity, Loader2 } from 'lucide-react';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        const response = await api.get('/symptoms');
        setSymptoms(response.data);
      } catch (err) {
        console.error("Failed to fetch symptoms:", err);
        // Fallback to mock if API fails
        const mockSymptoms = Array.from({ length: 50 }, (_, i) => ({
          id: i,
          name: `Symptom_${i}`,
          description: `Description for symptom ${i}`
        }));
        setSymptoms(mockSymptoms);
      }
    };

    fetchSymptoms();
  }, []);

  const handleToggle = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    try {
      const response = await api.post('/predict', { symptom_ids: selected });
      setResult(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex p-3 bg-blue-50 rounded-2xl mb-4">
          <Activity className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">AI Symptom Checker</h1>
        <p className="text-lg text-gray-600">Select your symptoms below to get an AI-powered prediction of potential conditions.</p>
      </div>

      {!result ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-xl font-bold mb-6">What symptoms are you experiencing?</h3>
          <SymptomSelect 
            symptoms={symptoms} 
            selected={selected} 
            onToggle={handleToggle} 
          />
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={selected.length === 0 || loading}
              className={`px-12 py-4 rounded-xl font-bold text-lg flex items-center shadow-lg transition ${
                selected.length === 0 || loading
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" /> Analyzing...
                </>
              ) : (
                'Run Analysis'
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <PredictionResultCard result={result} />
          <div className="flex justify-center">
            <button
              onClick={() => { setResult(null); setSelected([]); }}
              className="text-blue-600 font-bold hover:underline"
            >
              Start New Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;
