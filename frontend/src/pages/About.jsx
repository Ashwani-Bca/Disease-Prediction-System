import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Brain, Users, Target, Zap } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Predictions Made', value: '500k+' },
    { label: 'Clinical Partners', value: '120+' },
    { label: 'Accuracy Rate', value: '94.2%' },
    { label: 'Countries', value: '15+' },
  ];

  return (
    <div className="pt-32 pb-24">
      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-6">
              Revolutionizing <span className="text-blue-600">Healthcare</span> with Intelligence
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              MediPredict was founded with a single mission: to make clinical-grade health insights accessible to everyone, everywhere. We combine state-of-the-art machine learning with medical expertise to save lives.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className="text-3xl font-black text-blue-600 mb-1">{stat.value}</div>
              <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-900 py-32 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-20 text-center">
            <h2 className="text-4xl font-black mb-4">Our Core Values</h2>
            <p className="text-slate-400 font-medium">The principles that guide our innovation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Uncompromising Privacy", desc: "Your health data is yours alone. We use military-grade encryption to ensure total confidentiality." },
              { icon: Brain, title: "Precision Engineering", desc: "Our models are trained on millions of clinical data points and verified by medical professionals." },
              { icon: Heart, title: "Patient-First Design", desc: "Technology should serve humanity. We design every feature with the patient's well-being in mind." }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white/10 p-4 rounded-2xl w-fit mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">
              A Bridge Between <br />
              <span className="text-blue-600">AI and Clinical Care</span>
            </h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-50 rounded-lg mt-1">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Vision</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">To reduce diagnostic errors globally by 50% within the next decade using assistive AI technologies.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-blue-50 rounded-lg mt-1">
                  <Zap className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Our Strategy</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">Collaborating with top-tier medical universities to refine our neural networks with real-world clinical feedback.</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576089172869-4f5f6f315620?auto=format&fit=crop&q=80&w=2000" 
                alt="AI Laboratory" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-3xl shadow-xl border border-slate-100 hidden lg:block">
              <div className="flex items-center space-x-4">
                <Users className="w-10 h-10 text-blue-600" />
                <div>
                  <p className="text-2xl font-black text-slate-900">24/7</p>
                  <p className="text-sm font-bold text-slate-400 uppercase">Expert Support</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
