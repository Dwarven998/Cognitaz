import React from 'react';
import { 
  TrendingUp, 
  Award, 
  Target, 
  Zap, 
  BarChart2, 
  FileText 
} from 'lucide-react';

interface AnalyticsProps {
  analytics: any[];
}

const Analytics: React.FC<AnalyticsProps> = ({ analytics }) => {
  // Aggregate Calculations
  const totalSessions = analytics.length;
  const totalSP = analytics.reduce((acc, curr) => acc + curr.spEarned, 0);
  const totalCorrect = analytics.reduce((acc, curr) => acc + curr.score, 0);
  const totalQuestions = analytics.reduce((acc, curr) => acc + curr.totalItems, 0);
  const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  // Prepare chart data (Chronological order, max 7 for display)
  const chartData = [...analytics]
    .sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime())
    .slice(-7);
  
  // Find max SP to scale the bar chart properly
  const maxSp = Math.max(...chartData.map(d => d.spEarned), 100); 

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 space-y-8">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Performance Analytics</h2>
          <p className="text-slate-500 font-medium text-sm">Track your progress, accuracy, and skill points over time.</p>
        </div>
        {totalSessions > 0 && (
          <div className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
            <TrendingUp size={16} /> Stable Progress
          </div>
        )}
      </header>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* SP Card */}
        <div className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-sm shadow-slate-200/50 flex items-center gap-6 transition-all hover:shadow-md hover:border-blue-100">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 shrink-0">
            <Award size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Skill Points</p>
            <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{totalSP}</h4>
          </div>
        </div>

        {/* Accuracy Card */}
        <div className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-sm shadow-slate-200/50 flex items-center gap-6 transition-all hover:shadow-md hover:border-green-100">
          <div className="relative w-14 h-14 shrink-0">
            {/* SVG Circle Progress */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path className="text-slate-100" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-green-500 transition-all duration-1000 ease-out" strokeDasharray={`${overallAccuracy}, 100`} strokeWidth="4" stroke="currentColor" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Target size={16} className="text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Overall Accuracy</p>
            <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{overallAccuracy}%</h4>
          </div>
        </div>

        {/* Sessions Card */}
        <div className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-sm shadow-slate-200/50 flex items-center gap-6 transition-all hover:shadow-md hover:border-purple-100">
          <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shrink-0">
            <Zap size={24} className="fill-purple-600/20" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Completed Sessions</p>
            <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{totalSessions}</h4>
          </div>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-sm shadow-slate-200/50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">SP Progression</h3>
            <p className="text-sm font-medium text-slate-400 mt-1">Skill points earned in your last 7 sessions</p>
          </div>
          {chartData.length > 0 && (
            <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-xl text-xs font-bold">
              <TrendingUp size={16} /> Latest: +{chartData[chartData.length-1].spEarned} SP
            </div>
          )}
        </div>

        <div className="h-56 flex items-end gap-3 md:gap-6 border-b border-slate-100 pb-2">
          {chartData.length === 0 ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-3">
              <BarChart2 size={32} className="opacity-50" />
              <p className="text-sm font-bold">No data available yet. Start a session!</p>
            </div>
          ) : (
            chartData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group relative h-full justify-end">
                {/* Tooltip */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 bg-slate-800 text-white text-[10px] font-bold py-1.5 px-3 rounded-xl whitespace-nowrap z-10 pointer-events-none">
                  {d.spEarned} SP ({d.score}/{d.totalItems})
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                </div>
                {/* Bar */}
                <div className="w-full max-w-[60px] bg-slate-50 rounded-t-xl relative overflow-hidden flex items-end" style={{ height: '100%' }}>
                  <div
                    className={`w-full rounded-t-xl transition-all duration-1000 ease-out flex flex-col justify-start pt-2 items-center
                      ${i === chartData.length - 1 ? 'bg-blue-500' : 'bg-slate-300 group-hover:bg-blue-400'}`}
                    style={{ height: `${Math.max((d.spEarned / maxSp) * 100, 5)}%` }} // min height 5% for visibility
                  >
                  </div>
                </div>
                {/* Label */}
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  {new Date(d.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* History Table */}
      <h3 className="text-xl font-black text-slate-900 tracking-tight pt-4 px-2">Detailed History</h3>
      <div className="bg-white rounded-[40px] border border-slate-100 overflow-hidden shadow-sm shadow-slate-200/50">
        {analytics.length === 0 ? (
          <div className="p-20 text-center text-slate-400 font-bold">Complete an exam to see your history here.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Session Mode</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Accuracy</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">SP Earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {analytics.map((sess) => {
                   const accuracyPct = sess.totalItems > 0 ? Math.round((sess.score / sess.totalItems) * 100) : 0;
                   return (
                  <tr key={sess.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <p className="text-sm font-bold text-slate-900">{new Date(sess.completedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">{new Date(sess.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest 
                        ${sess.examMode === 'MOCK' ? 'bg-slate-900 text-white' : 
                          sess.examMode === 'BLITZ' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 
                          'bg-purple-50 text-purple-600 border border-purple-100'}`}>
                        {sess.examMode === 'MOCK' ? <FileText size={12}/> : sess.examMode === 'BLITZ' ? <Zap size={12}/> : <Target size={12}/>}
                        {sess.examMode}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                         <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden shrink-0">
                           <div className={`h-full rounded-full ${accuracyPct >= 80 ? 'bg-green-500' : accuracyPct >= 50 ? 'bg-yellow-400' : 'bg-red-400'}`} style={{ width: `${accuracyPct}%` }}></div>
                         </div>
                         <span className="text-sm font-black text-slate-700">{sess.score} <span className="text-slate-400 text-xs font-bold">/ {sess.totalItems}</span></span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <span className="inline-flex items-center justify-end gap-1 text-sm font-black text-green-600 bg-green-50 px-3 py-1 rounded-lg">
                        +{sess.spEarned} <span className="text-[10px] uppercase">SP</span>
                      </span>
                    </td>
                  </tr>
                )})}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;