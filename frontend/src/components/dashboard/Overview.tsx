import React from 'react';
import { Zap, Target, FileText } from 'lucide-react';
import { ProfileData } from '../../types/exam';

interface OverviewProps {
  profile: ProfileData;
  analytics: any[];
  onStartSession: (mode: 'BLITZ' | 'DOMAIN' | 'MOCK', domain?: string) => void;
}

const Overview: React.FC<OverviewProps> = ({ profile, analytics, onStartSession }) => {
  const totalSP = analytics.reduce((acc, val) => acc + val.spEarned, 0);

  return (
    <div className="animate-in fade-in duration-700 max-w-6xl mx-auto">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Target: DOST-SEI ▾</h1>
          <p className="text-gray-400 text-sm font-medium">Hello, {(profile.fullName || '').split(' ')[0] || 'Scholar'}! Ready to continue your preparation?</p>
        </div>
        <div className="flex gap-4 items-center bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-xl font-black text-xs uppercase tracking-wider">
              <Zap size={16} fill="currentColor"/> {analytics.length} Sessions
           </div>
           <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black overflow-hidden border-2 border-white shadow-md">
              {profile.profilePhoto ? <img src={profile.profilePhoto} className="w-full h-full object-cover" alt="Avatar"/> : profile.fullName?.charAt(0) || 'U'}
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">Total Skill Points</p>
          <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{totalSP} SP</h4>
        </div>
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 md:col-span-2">
          <div className="flex justify-between items-end mb-3">
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Global Rank Progress</p>
            <p className="text-xs font-black text-blue-600">Intermediate Scholar</p>
          </div>
          <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
            <div className="h-full bg-blue-600 w-1/3 rounded-full shadow-lg shadow-blue-200"></div>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-black text-gray-900 mb-6 uppercase tracking-widest">Study Modes</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div onClick={() => onStartSession('BLITZ')} className="bg-blue-600 p-8 rounded-[40px] text-white shadow-2xl shadow-blue-200 cursor-pointer hover:scale-[1.02] active:scale-95 transition-all group">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-10 group-hover:rotate-12 transition-transform"><Zap size={24} fill="white"/></div>
          <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Fast Practice</p>
          <h4 className="text-2xl font-black mb-3 tracking-tight">Daily Blitz</h4>
          <p className="text-xs text-blue-100 leading-relaxed font-medium">Warmup your logic and build your daily streak with quick-fire questions.</p>
        </div>

        <div onClick={() => onStartSession('DOMAIN', 'Science')} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm cursor-pointer hover:border-blue-200 hover:shadow-xl hover:shadow-gray-100 transition-all group">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform"><Target size={24} className="text-blue-600"/></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-300 mb-2">Deep Dive</p>
          <h4 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">Domain Focus</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">Master specific subject components like Science, Math, and Logic.</p>
        </div>

        <div onClick={() => onStartSession('MOCK')} className="bg-slate-900 p-8 rounded-[40px] text-white border-l-[12px] border-blue-500 cursor-pointer hover:shadow-2xl hover:shadow-slate-200 transition-all group">
          <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center mb-10 text-blue-400 group-hover:translate-x-1 transition-transform"><FileText size={24}/></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Full Simulation</p>
          <h4 className="text-2xl font-black mb-3 tracking-tight">Mock Exam</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-medium">Experience a strict timer and real exam layout with active anti-cheat.</p>
        </div>
      </div>
    </div>
  );
};

export default Overview;