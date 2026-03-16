import React, { useState, useEffect } from 'react';
import { 
  Plus,
  X,
  Upload,
  ChevronRight,
  FileText,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from './firebase';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, query, onSnapshot, addDoc, serverTimestamp, getDoc, doc, updateDoc, setDoc } from 'firebase/firestore';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { LEGISLATION_DATA } from './constants/legislation';
import { Layout } from './layouts/Layout';
import { Dashboard } from './pages/Dashboard';
import { DevelopersPortal } from './pages/DevelopersPortal';
import { PlannersDashboard } from './pages/PlannersDashboard';
import { PublicInformation } from './pages/PublicInformation';
import { TimelinePage } from './pages/TimelinePage';
import { ErrorBoundary } from './components/ErrorBoundary';

// Error Handling Types
enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  // We don't throw here to avoid crashing the whole app, but we log it as required.
  return errInfo;
};

// Types
interface Application {
  id: string;
  projectName: string;
  location: string;
  status: 'Under Review' | 'Approved' | 'In Progress' | 'Pending' | 'Rejected' | 'Submitted';
  type: string;
  submittedAt: any;
  applicantId?: string;
}

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'developer' | 'planner' | 'admin' | 'public';
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    type: 'Residential',
    documents: null as File | null
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const userDoc = await getDoc(doc(db, 'users', u.uid));
          if (userDoc.exists()) {
            setUserProfile(userDoc.data() as UserProfile);
          } else {
            // Create profile if it doesn't exist
            const newProfile: UserProfile = {
              uid: u.uid,
              email: u.email || '',
              displayName: u.displayName || 'User',
              role: u.email === 'kirstybless@gmail.com' ? 'admin' : 'developer'
            };
            await setDoc(doc(db, 'users', u.uid), newProfile);
            setUserProfile(newProfile);
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${u.uid}`);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'applications'));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const apps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application));
        setApplications(apps.length > 0 ? apps : [
          { id: '1', projectName: 'Skyline Towers', location: 'CBD', status: 'Under Review', type: 'Commercial', submittedAt: null },
          { id: '2', projectName: 'Green Park', location: 'Harehurst', status: 'Approved', type: 'Residential', submittedAt: null },
          { id: '3', projectName: 'Industrial Zone', location: 'Belvedere', status: 'In Progress', type: 'Industrial', submittedAt: null },
          { id: '4', projectName: 'Riverfront Mall', location: 'Enterprise Rd', status: 'Pending', type: 'Commercial', submittedAt: null },
        ]);
        setError(null);
      },
      (err) => {
        const errInfo = handleFirestoreError(err, OperationType.LIST, 'applications');
        setError(errInfo.error);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = () => signOut(auth);

  const handleStatusUpdate = async (appId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'applications', appId), {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `applications/${appId}`);
      alert("Failed to update status. You may not have permission.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert("Please login to submit an application.");
    
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'applications'), {
        projectName: formData.projectName,
        location: formData.location,
        type: formData.type,
        status: 'Submitted',
        applicantId: user.uid,
        submittedAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setIsModalOpen(false);
      setFormData({ projectName: '', location: '', type: 'Residential', documents: null });
      alert("Application submitted successfully!");
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'applications');
      alert("Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Layout user={user} handleLogin={handleLogin} handleLogout={handleLogout}>
          <Routes>
            <Route path="/" element={
              <Dashboard 
                applications={applications} 
                user={user} 
                setIsModalOpen={setIsModalOpen} 
                handleStatusUpdate={handleStatusUpdate}
                setSelectedDoc={setSelectedDoc}
                setFilterStatus={setFilterStatus}
                setFilterType={setFilterType}
              />
            } />
            <Route path="/developers" element={
              <DevelopersPortal 
                applications={applications} 
                user={user} 
                setIsModalOpen={setIsModalOpen} 
              />
            } />
            <Route path="/planners" element={
              <PlannersDashboard 
                applications={applications}
                user={user}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                filterType={filterType}
                setFilterType={setFilterType}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
                handleStatusUpdate={handleStatusUpdate}
              />
            } />
            <Route path="/public-info" element={
              <PublicInformation setSelectedDoc={setSelectedDoc} />
            } />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          {/* ... rest of the component ... */}

        {/* Application Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">New Development Permit</h2>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Application Form — City of Harare</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Project Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Harare Heights"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                      value={formData.projectName}
                      onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Location / District</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Borrowdale, Harare"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Application Type</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all bg-white"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Industrial</option>
                      <option>Institutional</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Supporting Documents (PDF/Images)</label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={(e) => setFormData({...formData, documents: e.target.files?.[0] || null})}
                      />
                      <div className="border-2 border-dashed border-slate-200 group-hover:border-teal-400 rounded-2xl p-8 flex flex-col items-center justify-center transition-all bg-slate-50 group-hover:bg-teal-50/30">
                        <Upload className="w-8 h-8 text-slate-300 group-hover:text-teal-500 mb-2 transition-colors" />
                        <p className="text-sm font-bold text-slate-500 group-hover:text-teal-700">
                          {formData.documents ? formData.documents.name : 'Click or drag to upload'}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Max size: 10MB</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all border border-slate-200"
                    >
                      Cancel
                    </button>
                    <button 
                      disabled={submitting}
                      type="submit"
                      className="flex-[2] bg-teal-600 hover:bg-teal-500 disabled:bg-teal-300 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-teal-900/20 flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Submit Application <ChevronRight className="w-4 h-4" /></>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Document Viewer Modal */}
        <AnimatePresence>
          {selectedDoc && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-100 text-teal-600 rounded-xl">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">
                        {(LEGISLATION_DATA as any)[selectedDoc]?.title || selectedDoc}
                      </h3>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Public Information • Legislative Document</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedDoc(null)}
                    className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                  <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 font-serif text-slate-700 leading-relaxed whitespace-pre-wrap min-h-full">
                    {(LEGISLATION_DATA as any)[selectedDoc]?.content || 'Content not found.'}
                  </div>
                </div>

                <div className="p-4 border-t border-slate-100 flex justify-end bg-white">
                  <button 
                    onClick={() => setSelectedDoc(null)}
                    className="px-6 py-2 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-all"
                  >
                    Close Viewer
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Layout>
    </BrowserRouter>
  </ErrorBoundary>
);
}
