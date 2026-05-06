import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/axios';
import { Activity, History, Upload, Plus, ChevronRight, TrendingUp, Shield } from 'lucide-react';

const PatientDashboard = () => {
  const [recentPredictions, setRecentPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get('/patient/history');
        setRecentPredictions(response.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6"
      >
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">My Health Dashboard</h1>
          <p className="text-slate-500 mt-1 font-medium flex items-center">
            <Shield className="w-4 h-4 mr-1 text-green-500" />
            Only you can see your medical history
          </p>
        </div>
        <Link
          to="/patient/checker"
          className="btn-primary"
        >
          <Plus className="w-5 h-5 mr-2" /> New Symptom Check
        </Link>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        <motion.div variants={item} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Activity className="w-24 h-24 text-blue-600" />
          </div>
          <div className="p-3 bg-blue-50 rounded-2xl w-fit mb-6">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Total Assessments</h3>
          <p className="text-4xl font-black text-slate-900">{recentPredictions.length}</p>
          <div className="mt-4 flex items-center text-green-600 text-sm font-bold">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>AI Model Updated</span>
          </div>
        </motion.div>

        <motion.div variants={item}>
          <Link to="/patient/history" className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 block group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <History className="w-24 h-24 text-green-600" />
            </div>
            <div className="p-3 bg-green-50 rounded-2xl w-fit mb-6">
              <History className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Medical History</h3>
            <p className="text-slate-900 text-lg font-bold flex items-center group-hover:text-blue-600 transition-colors">
              Review past records <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </p>
          </Link>
        </motion.div>

        <motion.div variants={item}>
          <Link to="/patient/upload" className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 block group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Upload className="w-24 h-24 text-purple-600" />
            </div>
            <div className="p-3 bg-purple-50 rounded-2xl w-fit mb-6">
              <Upload className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Lab Reports</h3>
            <p className="text-slate-900 text-lg font-bold flex items-center group-hover:text-blue-600 transition-colors">
              Upload new data <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </p>
          </Link>
        </motion.div>
      </motion.div>

      {/* Recent Activity Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden"
      >
        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-xl font-black text-slate-900">Recent AI Assessments</h3>
          <Link to="/patient/history" className="text-sm font-bold text-blue-600 hover:text-blue-700">View All</Link>
        </div>
        <div className="divide-y divide-slate-50">
          {loading ? (
            <div className="p-12 text-center">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-slate-500 font-medium tracking-tight">Loading your history...</p>
            </div>
          ) : recentPredictions.length > 0 ? (
            recentPredictions.map((pred, idx) => (
              <motion.div 
                key={pred.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                className="p-8 flex items-center justify-between hover:bg-slate-50/80 transition group cursor-pointer"
              >
                <div className="flex items-center space-x-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg ${
                    pred.confidence_score > 0.7 ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {Math.round(pred.confidence_score * 100)}%
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-lg group-hover:text-blue-600 transition-colors">{pred.predicted_disease}</h4>
                    <p className="text-sm text-slate-500 font-medium">
                      Assessment Date: {new Date(pred.created_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${
                    pred.confidence_score > 0.7 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {pred.confidence_score > 0.7 ? 'High Confidence' : 'Moderate'}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))
          ) : (
            <div className="p-20 text-center">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Activity className="w-10 h-10 text-slate-300" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">No predictions yet</h4>
              <p className="text-slate-500 max-w-xs mx-auto mb-8">Start your first health assessment to see your predictions here.</p>
              <Link to="/patient/checker" className="btn-primary">
                Run First Check
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default PatientDashboard;
