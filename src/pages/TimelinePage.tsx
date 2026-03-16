import React from 'react';
import { PermitTimeline } from '../components/PermitTimeline';
import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const TimelinePage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white rounded-xl transition-all text-slate-400 hover:text-slate-600 border border-transparent hover:border-slate-200"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Processing Roadmap</h1>
          <p className="text-slate-500">Official development permit processing stages</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <PermitTimeline />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Why 3-5 Months?</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            The City of Harare ensures that all development projects adhere to the Regional, Town and Country Planning Act. This involves meticulous review by engineering, health, and environmental departments to ensure sustainable urban growth.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Expedited Review</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Projects of national importance or those meeting specific "Green Building" criteria may qualify for expedited review. Contact the Planning Department for more information on fast-track eligibility.
          </p>
        </div>
      </div>
    </div>
  );
};
