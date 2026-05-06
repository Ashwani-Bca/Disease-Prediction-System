import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Medi<span className="text-blue-600">Predict</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Empowering patients and doctors with clinical-grade AI predictions. Better insights, better outcomes.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-6">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/patient/checker" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Symptom Checker</Link></li>
              <li><Link to="/patient/upload" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Report Analysis</Link></li>
              <li><Link to="/doctor/dashboard" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Doctor Portal</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Contact</Link></li>
              <li><Link to="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-6">Support</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-sm text-slate-500">
                <Mail className="w-4 h-4 mr-2 text-blue-600" />
                support@medipredict.ai
              </li>
              <li className="flex items-center text-sm text-slate-500">
                <Phone className="w-4 h-4 mr-2 text-blue-600" />
                +1 (555) 000-0000
              </li>
              <li className="flex items-center text-sm text-slate-500">
                <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium text-slate-400">
            © {new Date().getFullYear()} MediPredict AI. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Share2 className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
