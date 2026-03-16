import React from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  FileCheck, 
  Users, 
  Newspaper, 
  Gavel, 
  CheckCircle2,
  Clock
} from 'lucide-react';

const timelineSteps = [
  {
    id: 'submission',
    title: 'Submission',
    description: 'Initial application submission by developer.',
    icon: <Send className="w-5 h-5" />,
    duration: 'Day 1'
  },
  {
    id: 'acknowledgement',
    title: 'Acknowledgement',
    description: 'Official receipt and verification of documents.',
    icon: <FileCheck className="w-5 h-5" />,
    duration: 'Week 1-2'
  },
  {
    id: 'circulations',
    title: 'Circulations',
    description: 'Internal review by various departments and stakeholders.',
    icon: <Users className="w-5 h-5" />,
    duration: 'Month 1-2'
  },
  {
    id: 'gazette',
    title: 'Gazette Advertisement',
    description: 'Public notice published in the Government Gazette.',
    icon: <Newspaper className="w-5 h-5" />,
    duration: 'Month 2-3'
  },
  {
    id: 'report',
    title: 'Report to Council',
    description: 'Formal report presented to the Council for deliberation.',
    icon: <Gavel className="w-5 h-5" />,
    duration: '1 Month after Gazette'
  },
  {
    id: 'approval',
    title: 'Permit Approval',
    description: 'Final decision and issuance of the development permit.',
    icon: <CheckCircle2 className="w-5 h-5" />,
    duration: 'Month 3-5'
  }
];

export const PermitTimeline = () => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Permit Processing Timeline</h2>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-600" />
            Standard Duration: <span className="text-teal-600 font-bold">3 - 5 Months</span>
          </p>
        </div>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100 hidden sm:block" />

        <div className="space-y-8">
          {timelineSteps.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative flex flex-col sm:flex-row gap-6 group"
            >
              {/* Icon Container */}
              <div className="relative z-10 flex-shrink-0">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-lg ${
                  index === 0 ? 'bg-teal-600 text-white shadow-teal-900/20' : 
                  index === timelineSteps.length - 1 ? 'bg-emerald-500 text-white shadow-emerald-900/20' :
                  'bg-white text-slate-400 border border-slate-100 group-hover:border-teal-200 group-hover:text-teal-600'
                }`}>
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 bg-slate-50/50 p-5 rounded-2xl border border-transparent group-hover:border-slate-200 group-hover:bg-white transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="font-bold text-slate-800 text-lg">{step.title}</h3>
                  <span className="px-3 py-1 bg-white rounded-full border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    {step.duration}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-10 p-6 bg-teal-50 rounded-2xl border border-teal-100">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-teal-600 text-white rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-teal-900">Processing Note</h4>
            <p className="text-sm text-teal-700 mt-1 leading-relaxed">
              The timeline is an estimate based on standard procedures. Complex projects or those requiring additional environmental impact assessments may take longer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
