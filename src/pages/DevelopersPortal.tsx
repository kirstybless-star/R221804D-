import React from 'react';
import { 
  Plus, 
  Upload, 
  ChevronRight, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface Application {
  id: string;
  projectName: string;
  location: string;
  status: 'Under Review' | 'Approved' | 'In Progress' | 'Pending' | 'Rejected' | 'Submitted';
  type: string;
  submittedAt: any;
  applicantId?: string;
}

interface DevelopersPortalProps {
  applications: Application[];
  user: any;
  setIsModalOpen: (open: boolean) => void;
}

export const DevelopersPortal = ({ applications, user, setIsModalOpen }: DevelopersPortalProps) => {
  const userApplications = applications.filter(app => app.applicantId === user?.uid);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Approved': return { color: 'bg-teal-100 text-teal-700 border-teal-200', icon: <CheckCircle2 className="w-3 h-3" /> };
      case 'Under Review': return { color: 'bg-orange-100 text-orange-700 border-orange-200', icon: <Clock className="w-3 h-3" /> };
      case 'In Progress': return { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: <Clock className="w-3 h-3" /> };
      case 'Submitted': return { color: 'bg-purple-100 text-purple-700 border-purple-200', icon: <Plus className="w-3 h-3" /> };
      case 'Rejected': return { color: 'bg-red-100 text-red-700 border-red-200', icon: <X className="w-3 h-3" /> };
      default: return { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: <AlertCircle className="w-3 h-3" /> };
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-800">Developers Submission Portal</h2>
          <p className="text-slate-500 mt-4 text-lg leading-relaxed">
            Submit your development permits, track your application progress in real-time, and manage your urban projects with ease.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-teal-900/20 text-lg"
            >
              <Plus className="w-6 h-6" /> New Application
            </button>
            <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold transition-all text-lg">
              Download Guidelines
            </button>
            <Link 
              to="/timeline"
              className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-slate-900/20 text-lg"
            >
              <Clock className="w-6 h-6" /> View Timeline
            </Link>
          </div>
        </div>
        <div className="bg-teal-50 p-8 rounded-3xl border border-teal-100 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-teal-600 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg">
            <FileText className="w-10 h-10" />
          </div>
          <h4 className="text-teal-900 font-bold text-xl">Quick Submission</h4>
          <p className="text-teal-700 text-sm mt-2">Average review time: 14 days</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">Your Active Permits</h3>
          <p className="text-4xl font-bold text-slate-800">{userApplications.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">Pending Review</h3>
          <p className="text-4xl font-bold text-slate-800">
            {userApplications.filter(a => a.status === 'Submitted' || a.status === 'Under Review').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">Approved Projects</h3>
          <p className="text-4xl font-bold text-slate-800">
            {userApplications.filter(a => a.status === 'Approved').length}
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-8">My Applications History</h2>
        {userApplications.length > 0 ? (
          <div className="space-y-4">
            {userApplications.map(app => {
              const config = getStatusConfig(app.status);
              return (
                <div key={app.id} className="flex items-center justify-between p-6 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-all group">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                      <FileText className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">{app.projectName}</h4>
                      <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                        {app.location} • <span className="font-medium text-teal-600">{app.type}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider ${config.color}`}>
                      {config.icon}
                      {app.status}
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <FileText className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <h3 className="text-slate-400 font-bold text-lg">No applications found</h3>
            <p className="text-slate-400 text-sm mt-1">Start by creating a new development permit application.</p>
          </div>
        )}
      </div>
    </div>
  );
};
