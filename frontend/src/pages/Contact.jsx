import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send, Clock, Globe } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-20">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-6">
            <Globe className="w-4 h-4 mr-2" />
            Global Support Available
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-8 leading-tight">
            How can we <br />
            <span className="text-blue-600">help you today?</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12">
            Have questions about our AI models, clinical integration, or patient privacy? Our team of medical and tech experts is here to assist.
          </p>

          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-50 p-3 rounded-2xl w-fit mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
              <p className="text-sm text-slate-500 font-medium">support@medipredict.ai</p>
              <p className="text-sm text-slate-500 font-medium">info@medipredict.ai</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-green-50 p-3 rounded-2xl w-fit mb-4">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
              <p className="text-sm text-slate-500 font-medium">+1 (555) 000-0000</p>
              <p className="text-sm text-slate-500 font-medium">Mon - Fri, 9am - 6pm</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-purple-50 p-3 rounded-2xl w-fit mb-4">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Office</h3>
              <p className="text-sm text-slate-500 font-medium">123 Health AI Way</p>
              <p className="text-sm text-slate-500 font-medium">San Francisco, CA 94103</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-amber-50 p-3 rounded-2xl w-fit mb-4">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Response Time</h3>
              <p className="text-sm text-slate-500 font-medium">Under 2 hours</p>
              <p className="text-sm text-slate-500 font-medium">For urgent clinical inquiries</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50"
        >
          <div className="flex items-center space-x-3 mb-10">
            <MessageSquare className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black text-slate-900">Send a Message</h2>
          </div>

          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="input-field"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="input-field"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
              <select className="input-field appearance-none">
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Doctor Partnership</option>
                <option>Press & Media</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
              <textarea 
                rows="5"
                placeholder="How can we help you?"
                className="input-field resize-none"
              ></textarea>
            </div>

            <button type="submit" className="btn-primary w-full py-4 text-lg">
              Send Message
              <Send className="w-5 h-5 ml-2" />
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-8 font-medium">
            By clicking send, you agree to our privacy policy regarding data handling.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
