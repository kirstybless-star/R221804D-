import React from 'react';
import { 
  Plus, 
  Clock, 
  CheckCircle2, 
  Menu,
  Filter,
  FileText,
  LayoutDashboard,
  Map as MapIcon,
  ChevronRight,
  BarChart3,
  Bell,
  AlertCircle,
  Settings,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar
} from 'recharts';
import { Link, useNavigate } from 'react-router-dom';

interface Application {
  id: string;
  projectName: string;
  location: string;
  status: 'Under Review' | 'Approved' | 'In Progress' | 'Pending' | 'Rejected' | 'Submitted';
  type: string;
  submittedAt: any;
}

interface DashboardProps {
  applications: Application[];
  user: any;
  setIsModalOpen: (open: boolean) => void;
  handleStatusUpdate: (appId: string, newStatus: string) => void;
  setSelectedDoc: (doc: string | null) => void;
  setFilterStatus: (status: string) => void;
  setFilterType: (type: string) => void;
}

const typeData = [
  { name: 'Residential', value: 45, color: '#0D9488' },
  { name: 'Commercial', value: 28, color: '#F97316' },
  { name: 'Industrial', value: 15, color: '#1E40AF' },
  { name: 'Others', value: 12, color: '#059669' },
];

const timelineData = [
  { name: 'Jan', value: 30 },
  { name: 'Feb', value: 35 },
  { name: 'Mar', value: 32 },
  { name: 'Apr', value: 36 },
];

const performanceData = [
  { name: 'Jan', projects: 4, target: 5 },
  { name: 'Feb', projects: 2, target: 4 },
  { name: 'Mar', projects: 6, target: 5 },
  { name: 'Apr', projects: 5, target: 6 },
];

const StatCard = ({ title, value, icon, color, bgColor, onClick }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    onClick={onClick}
    className={`${bgColor} p-6 rounded-2xl shadow-sm border border-black/5 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-md`}
  >
    <div className={`p-3 rounded-full ${color} text-white mb-3`}>
      {icon}
    </div>
    <h3 className="text-4xl font-bold text-slate-800 mb-1">{value}</h3>
    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
  </motion.div>
);

export const Dashboard = ({ 
  applications, 
  user, 
  setIsModalOpen, 
  handleStatusUpdate, 
  setSelectedDoc,
  setFilterStatus,
  setFilterType
}: DashboardProps) => {
  const navigate = useNavigate();

  const stats = {
    new: applications.filter(a => a.status === 'Submitted' || a.status === 'Pending').length,
    review: applications.filter(a => a.status === 'Under Review' || a.status === 'In Progress').length,
    approved: applications.filter(a => a.status === 'Approved').length
  };

  const handleStatClick = (status: string) => {
    setFilterStatus(status);
    navigate('/planners');
  };

  const handleDocClick = (doc: string) => {
    setSelectedDoc(doc);
    navigate('/public-info');
  };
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

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Left Column - Overview & Stats */}
      <div className="col-span-12 lg:col-span-3 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800">Projects Overview</h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-teal-900/10"
            >
              <Plus className="w-4 h-4" /> New App
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <StatCard 
              title="New Applications" 
              value={stats.new} 
              icon={<Plus />} 
              color="bg-orange-500" 
              bgColor="bg-orange-50" 
              onClick={() => handleStatClick('Submitted')}
            />
            <StatCard 
              title="Under Review" 
              value={stats.review} 
              icon={<Clock />} 
              color="bg-blue-500" 
              bgColor="bg-blue-50" 
              onClick={() => handleStatClick('Under Review')}
            />
            <StatCard 
              title="Approved" 
              value={stats.approved} 
              icon={<CheckCircle2 />} 
              color="bg-teal-500" 
              bgColor="bg-teal-50" 
              onClick={() => handleStatClick('Approved')}
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Application Type Statistics</h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {typeData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center Column - Map & Projects */}
      <div className="col-span-12 lg:col-span-6 space-y-6">
        {/* GIS Map Placeholder */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden h-[450px] relative">
          <div className="absolute top-6 left-6 z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800">GIS Map — Harare</h2>
          </div>
          <img 
            src="https://picsum.photos/seed/harare-map/1200/800" 
            alt="Harare GIS Map" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping"></div>
            <div className="w-4 h-4 bg-orange-500 rounded-full absolute"></div>
          </div>
          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button className="bg-white p-3 rounded-xl shadow-lg hover:bg-slate-50 transition-colors border border-slate-200">
              <Plus className="w-5 h-5 text-slate-600" />
            </button>
            <button className="bg-white p-3 rounded-xl shadow-lg hover:bg-slate-50 transition-colors border border-slate-200">
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
          </div>
          {/* Legend */}
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-slate-200 grid grid-cols-2 gap-x-6 gap-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-xs font-bold text-slate-600">Residential</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-xs font-bold text-slate-600">Commercial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <span className="text-xs font-bold text-slate-600">Industrial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-teal-600"></div>
              <span className="text-xs font-bold text-slate-600">Green Area</span>
            </div>
          </div>
        </div>

        {/* Active Projects Table */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <h2 className="text-lg font-bold text-slate-800">Active Development Projects</h2>
            <Link to="/planners" className="flex items-center gap-2 text-teal-600 hover:text-teal-700 transition-colors">
              <span className="text-xs font-bold uppercase tracking-wider">View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-slate-100">
                  <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Project</th>
                  <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Location</th>
                  <th className="pb-4 font-serif italic text-slate-400 text-xs uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {applications.slice(0, 5).map((app) => {
                  const config = getStatusConfig(app.status);
                  return (
                    <tr key={app.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-4">
                        <Link to="/planners" className="block">
                          <p className="font-bold text-slate-800 group-hover:text-teal-600 transition-colors">{app.projectName}</p>
                          <p className="text-xs text-slate-500">{app.type}</p>
                        </Link>
                      </td>
                      <td className="py-4 text-sm text-slate-600 font-medium">{app.location}</td>
                      <td className="py-4">
                        <div className="flex flex-col gap-2 min-w-[140px]">
                          <div className="flex items-center justify-between">
                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider ${config.color}`}>
                              {config.icon}
                              {app.status}
                            </div>
                          </div>
                          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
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
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Column - Timeline & Stakeholders */}
      <div className="col-span-12 lg:col-span-3 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 mb-2">Permit Processing Timeline</h2>
          <p className="text-xs text-slate-500 mb-6">Standard Duration: <span className="text-teal-600 font-bold">3 - 5 Months</span></p>
          
          <div className="space-y-4">
            {[
              { label: 'Submission', time: 'Day 1', active: true },
              { label: 'Acknowledgement', time: 'Week 1', active: true },
              { label: 'Circulations', time: 'Month 1', active: false },
              { label: 'Gazette', time: 'Month 2', active: false },
              { label: 'Council Report', time: 'Month 3', active: false },
              { label: 'Approval', time: 'Month 5', active: false },
            ].map((step, i) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${step.active ? 'bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.6)]' : 'bg-slate-200'}`}></div>
                <div className="flex-1 flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${step.active ? 'text-slate-700' : 'text-slate-400'}`}>{step.label}</span>
                  <span className="text-[10px] font-mono text-slate-400">{step.time}</span>
                </div>
              </div>
            ))}
          </div>

          <Link 
            to="/timeline" 
            className="mt-6 w-full py-3 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center justify-center gap-2 transition-all"
          >
            View Detailed Timeline <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Stakeholder Access</h2>
          <div className="space-y-3">
            {[
              { label: 'Developers Portal', path: '/developers', icon: <FileText className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Planners Dashboard', path: '/planners', icon: <LayoutDashboard className="w-5 h-5" />, color: 'text-teal-600', bg: 'bg-teal-50' },
              { 
                label: 'Public Information', 
                path: '/public-info',
                icon: <MapIcon className="w-5 h-5" />, 
                color: 'text-slate-600', 
                bg: 'bg-slate-50',
                subItems: ['RTCP Act', 'Use Groups Regulations', 'Urban Councils Act']
              },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <Link to={item.path} className={`w-full flex items-center justify-between p-4 rounded-2xl ${item.bg} hover:brightness-95 transition-all group`}>
                  <div className="flex items-center gap-3">
                    <div className={`${item.color}`}>{item.icon}</div>
                    <span className="font-bold text-slate-700">{item.label}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </Link>
                {item.subItems && (
                  <div className="grid grid-cols-1 gap-2 pl-4">
                    {item.subItems.map(sub => (
                      <button 
                        key={sub} 
                        onClick={() => handleDocClick(sub)}
                        className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all group text-left w-full"
                      >
                        <span className="text-xs font-bold text-slate-500">{sub}</span>
                        <FileText className="w-3 h-3 text-slate-300 group-hover:text-teal-500" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row - Performance */}
      <div className="col-span-12">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Project Approval Performance</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} />
                <Legend verticalAlign="top" align="right" iconType="circle" />
                <Bar dataKey="projects" fill="#0D9488" radius={[4, 4, 0, 0]} name="Completed Projects" />
                <Bar dataKey="target" fill="#F97316" radius={[4, 4, 0, 0]} name="Target Goal" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
