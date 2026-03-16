import React from 'react';
import { 
  Map as MapIcon, 
  FileText, 
  ChevronRight, 
  Search,
  ExternalLink,
  BookOpen,
  Download
} from 'lucide-react';
import { motion } from 'motion/react';
import { LEGISLATION_DATA } from '../constants/legislation';

interface PublicInformationProps {
  setSelectedDoc: (doc: string | null) => void;
}

export const PublicInformation = ({ setSelectedDoc }: PublicInformationProps) => {
  const handleDownload = (docId: string) => {
    const doc = (LEGISLATION_DATA as any)[docId];
    if (!doc) return;

    const element = document.createElement("a");
    const file = new Blob([doc.content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${doc.title}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const documents = [
    { 
      id: 'RTCP Act', 
      title: 'Regional, Town and Country Planning Act', 
      chapter: 'Chapter 29:12',
      description: 'The primary legislation governing urban and rural planning in Zimbabwe.',
      tags: ['Planning', 'Land Use', 'Legislation']
    },
    { 
      id: 'Use Groups Regulations', 
      title: 'Use Groups Regulations, 1994', 
      chapter: 'S.I. 216/1994',
      description: 'Regulations defining the different groups of land and building uses.',
      tags: ['Zoning', 'Regulations', 'Use Groups']
    },
    { 
      id: 'Urban Councils Act', 
      title: 'Urban Councils Act', 
      chapter: 'Chapter 29:15',
      description: 'Legislation providing for the establishment and administration of municipalities and towns.',
      tags: ['Governance', 'Administration', 'Councils']
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-[#1E293B] p-12 rounded-[2.5rem] text-white relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-4xl font-bold">Public Information & Legislative Library</h2>
          <p className="text-slate-400 mt-6 text-xl leading-relaxed">
            Access the legal framework and regulatory documents that guide the urban development and planning of the City of Harare.
          </p>
          <div className="mt-10 flex items-center bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/10 max-w-md">
            <Search className="w-5 h-5 text-slate-400 ml-4" />
            <input 
              type="text" 
              placeholder="Search documents..." 
              className="bg-transparent border-none outline-none px-4 py-3 text-sm w-full placeholder:text-slate-500"
            />
          </div>
        </div>
        <MapIcon className="absolute -right-20 -bottom-20 w-96 h-96 text-white/5 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {documents.map((doc) => (
          <motion.div 
            key={doc.id}
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col h-full group"
          >
            <div className="p-4 bg-slate-50 rounded-2xl w-fit mb-6 group-hover:bg-teal-50 transition-colors">
              <BookOpen className="w-8 h-8 text-slate-400 group-hover:text-teal-600 transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{doc.title}</h3>
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4">{doc.chapter}</p>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-1">
              {doc.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {doc.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setSelectedDoc(doc.id)}
                className="flex-1 py-4 bg-slate-800 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-700 transition-all shadow-lg shadow-slate-900/10"
              >
                View <ExternalLink className="w-4 h-4" />
              </button>
              <button 
                onClick={() => handleDownload(doc.id)}
                className="px-6 py-4 bg-teal-50 text-teal-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-teal-100 transition-all border border-teal-100"
                title="Download Document"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-teal-50 p-10 rounded-[2.5rem] border border-teal-100 flex flex-col md:flex-row items-center gap-10">
        <div className="p-6 bg-white rounded-3xl shadow-sm border border-teal-100">
          <FileText className="w-12 h-12 text-teal-600" />
        </div>
        <div>
          <h4 className="text-teal-900 font-bold text-2xl">Need more information?</h4>
          <p className="text-teal-700 mt-2 text-lg">
            Visit the City of Harare planning office or contact our support team for specific inquiries regarding development permits and zoning.
          </p>
        </div>
        <button className="bg-teal-600 text-white px-8 py-4 rounded-2xl font-bold whitespace-nowrap hover:bg-teal-700 transition-all shadow-xl shadow-teal-900/20 ml-auto">
          Contact Support
        </button>
      </div>
    </div>
  );
};
