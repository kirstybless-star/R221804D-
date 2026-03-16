import React from 'react';
import { 
  Filter, 
  CheckCircle2, 
  Clock, 
  Settings, 
  Plus, 
  X, 
  AlertCircle,
  ChevronRight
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
}

interface PlannersDashboardProps {
  applications: Application[];
  user: any;
  filterStatus: string;
  setFilterStatus: (status: string) => void;
  filterType: string;
  setFilterType: (type: string) => void;
  startDate: string;
  setStartDate: (date: string) => void;
  endDate: string;
  setEndDate: (date: string) => void;
  handleStatusUpdate: (appId: string, newStatus: string) => void;
}

export const PlannersDashboard = ({ 
  applications, 
  user, 
  filterStatus, 
  setFilterStatus, 
  filterType, 
  setFilterType, 
  startDate, 
  setStartDate, 
  endDate, 
  setEndDate,
  handleStatusUpdate
}: PlannersDashboardProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Approved': return { color: 'bg-teal-100 text-teal-700 border-teal-200', icon: <CheckCircle2 className="w-3 h-3" />, progress: 100 };
      case 'Under Review': return { color: 'bg-orange-100 text-orange-700 border-orange-200', icon: <Clock className="w-3 h-3" />, progress: 40 };
      case 'In Progress': return { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}><Settings className="w-3 h-3" /></motion.div>, progress: 70 };
      case 'Submitted': return { color: 'bg-purple-100 text-purple-700 border-purple-200', icon: <Plus className="w-3 h-3" />, progress: 10 };
      case 'Rejected': return { color: 'bg-red-100 text-red-700 border-red-200', icon: <X className="w-3 h-3" />, progress: 0 };
      default: return { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: <AlertCircle className="w-3 h-3" />, progress: 20 };
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
    const matchesType = filterType === 'All' || app.type === filterType;
    
    let matchesDate = true;
    if (app.submittedAt) {
      const appDate = app.submittedAt.toDate ? app.submittedAt.toDate() : new Date(app.submittedAt);
      if (startDate) {
        matchesDate = matchesDate && appDate >= new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        matchesDate = matchesDate && appDate <= end;
      }
    } else if (startDate || endDate) {
      matchesDate = false;
    }

    return matchesStatus && matchesType && matchesDate;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Planners Administration Portal</h2>
            <p className="text-slate-500 text-sm mt-1">Manage and review all urban development permit applications.</p>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              to="/timeline"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-slate-900/10"
            >
              <Clock className="w-4 h-4" /> View Roadmap
            </Link>
            <div className="flex items-center gap-2 text-slate-400">
              <Filter className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Advanced Filters</span>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Status</label>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Type</label>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
            >
              <option value="All">All Types</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
              <option value="Institutional">Institutional</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Start Date</label>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">End Date</label>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-slate-100">
                <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Project Details</th>
                <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Location</th>
                <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Submission Date</th>
                <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Status & Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((app) => {
                  const config = getStatusConfig(app.status);
                  const date = app.submittedAt ? (app.submittedAt.toDate ? app.submittedAt.toDate() : new Date(app.submittedAt)).toLocaleDateString() : 'N/A';
                  return (
                    <tr key={app.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-6">
                        <p className="font-bold text-slate-800 text-base">{app.projectName}</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{app.type}</p>
                      </td>
                      <td className="py-6 text-sm text-slate-600 font-medium">{app.location}</td>
                      <td className="py-6 text-sm text-slate-500 font-mono">{date}</td>
                      <td className="py-6">
                        <div className="flex flex-col gap-3 min-w-[180px]">
                          <div className="flex items-center justify-between">
                            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider ${config.color}`}>
                              {config.icon}
                              {app.status}
                            </div>
                            
                            {user && (
                              <select 
                                value={app.status}
                                onChange={(e) => handleStatusUpdate(app.id, e.target.value)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity bg-teal-50 text-teal-600 px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer outline-none border border-teal-100"
                              >
                                <option value="Submitted">Set Submitted</option>
                                <option value="Under Review">Set Review</option>
                                <option value="In Progress">Set Progress</option>
                                <option value="Approved">Set Approved</option>
                                <option value="Rejected">Set Rejected</option>
                              </select>
                            )}
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${config.progress}%` }}
                              className={`h-full ${
                                app.status === 'Approved' ? 'bg-teal-500' :
                                app.status === 'Rejected' ? 'bg-red-500' :
                                'bg-teal-400'
                              }`}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="py-20 text-center text-slate-400 italic text-sm">
                    No applications found matching the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
