import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Shield, Clock, Search, ArrowRight, CheckCircle } from 'lucide-react';

const Landing = () => {
  return (
    <div className="pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-white pt-16 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-50 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-6">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse" />
                Trusted by 10,000+ patients
              </div>
              <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-6xl md:text-7xl leading-[1.1]">
                Your Health, <br />
                <span className="text-blue-600">AI-Powered</span>
              </h1>
              <p className="mt-6 text-xl text-slate-600 leading-relaxed">
                Experience the future of healthcare with MediPredict. Our advanced AI analyzes your symptoms and medical reports to provide instant insights and connect you with clinical expertise.
              </p>
              <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/register" className="btn-primary group">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/login" className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold text-slate-700 bg-white border-2 border-slate-100 hover:bg-slate-50 transition-all duration-300 shadow-sm">
                  View Demo
                </Link>
              </div>
              
              <div className="mt-12 flex items-center space-x-6 text-slate-500">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-sm font-medium">Secure & Private</span>
                </div>
                <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    <span className="text-sm font-medium">94% Accuracy</span>
                  </div>
              </div>
            </div>

            <div className="mt-16 lg:mt-0 lg:col-span-6 relative">
              <div className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden border-8 border-white/50 backdrop-blur-sm bg-white/30">
                <img 
                  className="w-full object-cover" 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070" 
                  alt="Healthcare Professional using AI" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
              </div>
              
              {/* Floating Card UI Element */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-50 rounded-xl">
                    <Activity className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 italic">"Prediction ready"</p>
                    <p className="text-xs text-slate-500">Analysis complete • 0.4s</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Our Features</h2>
            <p className="text-4xl font-black text-slate-900 sm:text-5xl">Everything you need for smarter care</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Search, title: "Symptom Checker", desc: "Analyze symptoms with our clinical-grade AI model.", color: "blue" },
              { icon: Shield, title: "Secure Reports", desc: "Upload reports safely with automated OCR extraction.", color: "green" },
              { icon: Clock, title: "Quick Results", desc: "Get instant probability scores for your conditions.", color: "purple" },
              { icon: Activity, title: "Doctor Review", desc: "Professional validation for every AI assessment.", color: "red" }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300"
              >
                <div className={`p-4 bg-${feature.color}-50 rounded-2xl w-fit mb-6`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
