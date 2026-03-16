import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Map as MapIcon, 
  Bell, 
  Settings, 
  Search, 
  LogOut,
  Menu
} from 'lucide-react';
import { motion } from 'motion/react';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  handleLogin: () => void;
  handleLogout: () => void;
}

export const Layout = ({ children, user, handleLogin, handleLogout }: LayoutProps) => {
  const location = useLocation();
  const activeTab = location.pathname === '/' ? 'Dashboard' : 
                   location.pathname === '/developers' ? 'Developers Portal' :
                   location.pathname === '/planners' ? 'Planners Dashboard' :
                   location.pathname === '/public-info' ? 'Public Information' : 'Dashboard';

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Developers Portal', path: '/developers', icon: <FileText className="w-4 h-4" /> },
    { label: 'Planners Dashboard', path: '/planners', icon: <Settings className="w-4 h-4" /> },
    { label: 'Public Information', path: '/public-info', icon: <MapIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      {/* Header */}
      <header className="bg-[#1E293B] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-lg">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Coat_of_arms_of_Harare.svg/1200px-Coat_of_arms_of_Harare.svg.png" alt="Harare Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Digital Planning & E-Governance</h1>
              <p className="text-teal-400 text-sm font-medium uppercase tracking-[0.2em]">Urban Planning Administration — Harare</p>
            </div>
          </Link>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-slate-700/50 rounded-full px-4 py-2 border border-slate-600">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm w-48 placeholder:text-slate-500" />
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-slate-700 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full border-2 border-[#1E293B]"></span>
              </button>
              {user ? (
                <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold">{user.displayName}</p>
                    <p className="text-xs text-slate-400">Stakeholder</p>
                  </div>
                  <img src={user.photoURL} alt="User" className="w-10 h-10 rounded-full border-2 border-teal-500" referrerPolicy="no-referrer" />
                  <button onClick={handleLogout} className="p-2 hover:bg-red-500/10 text-red-400 rounded-full transition-colors">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button onClick={handleLogin} className="bg-teal-600 hover:bg-teal-500 px-6 py-2 rounded-full font-semibold transition-all shadow-lg shadow-teal-900/20">
                  Stakeholder Login
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* Navigation Rail */}
        <nav className="bg-[#0F172A] border-t border-slate-700/50">
          <div className="max-w-[1600px] mx-auto px-6 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`px-6 py-4 text-sm font-medium transition-all relative whitespace-nowrap flex items-center gap-2 ${
                  location.pathname === item.path ? 'text-teal-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
                {location.pathname === item.path && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-400" />
                )}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="max-w-[1600px] mx-auto p-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="max-w-[1600px] mx-auto px-6 py-12 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Coat_of_arms_of_Harare.svg/1200px-Coat_of_arms_of_Harare.svg.png" alt="Harare Logo" className="h-8 w-auto opacity-50 grayscale" referrerPolicy="no-referrer" />
            <p className="text-sm text-slate-400 font-medium">© 2026 City of Harare — Urban Planning Administration. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-sm text-slate-400 hover:text-teal-600 transition-colors font-bold uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-sm text-slate-400 hover:text-teal-600 transition-colors font-bold uppercase tracking-widest">Terms of Service</a>
            <a href="#" className="text-sm text-slate-400 hover:text-teal-600 transition-colors font-bold uppercase tracking-widest">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
