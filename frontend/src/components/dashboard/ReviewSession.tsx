import React from 'react';
import { CheckCircle, AlertTriangle, ArrowLeft, Flag } from 'lucide-react';
import { ReviewData } from '../../types/exam';

interface ReviewSessionProps {
  reviewData: ReviewData;
  onReturn: () => void;
}

const ReviewSession: React.FC<ReviewSessionProps> = ({ reviewData, onReturn }) => {
  return (
    <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom-10 duration-700 pb-20 pt-10">
      <button onClick={onReturn} className="flex items-center text-gray-400 hover:text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-12 transition-all">
        <ArrowLeft size={16} className="mr-3"/> Return to Dashboard
      </button>

      {reviewData.isAutoSubmit && (
        <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-[32px] flex items-center gap-4 text-red-800">
          <AlertTriangle size={32} className="shrink-0"/>
          <div>
            <h4 className="font-black text-lg">Session Auto-Submitted</h4>
            <p className="text-sm font-medium">Your session was forcefully submitted due to anti-cheat rules or time expiration.</p>
          </div>
        </div>
      )}

      <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
         <div className="flex items-center gap-8">
            <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center text-blue-600"><CheckCircle size={40}/></div>
            <div>
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-1">Session Audit</h2>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">Results Saved Automatically</p>
            </div>
         </div>
         <div className="flex gap-16 border-l border-gray-100 pl-16">
            <div className="text-center">
              <p className="text-5xl font-black text-slate-900 tracking-tighter">{reviewData.score}/{reviewData.totalItems}</p>
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-2">Accuracy</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-black text-green-500 tracking-tighter">+{reviewData.spEarned}</p>
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-2">Skill Points</p>
            </div>
         </div>
      </div>

      <div className="space-y-10">
        {reviewData.items.map((item, idx) => (
          <div key={idx} className={`p-10 rounded-[48px] border transition-all ${item.isCorrect ? 'bg-white border-gray-100' : 'bg-white border-red-50 ring-4 ring-red-50'}`}>
             <div className="flex justify-between items-center mb-8">
                <span className={`px-6 py-2 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-sm ${item.isCorrect ? 'bg-green-500 text-white shadow-green-100' : 'bg-red-500 text-white shadow-red-100'}`}>
                  {item.isCorrect ? 'Correct Path' : 'Incorrect Path'}
                </span>
             </div>
             <h3 className="text-xl font-black text-gray-800 mb-8 leading-snug tracking-tight">"{item.stem}"</h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {item.options.map((opt, i) => {
                  const isCorrect = i === item.correctAnswerIndex;
                  const isUserAnswer = i === item.userAnswerIndex;
                  let baseStyle = "bg-gray-50 border-gray-50 text-gray-400 opacity-40";
                  let iconStyle = "bg-gray-200 text-gray-500";
                  
                  if (isCorrect) {
                     baseStyle = "bg-green-50 border-green-400 text-green-900 opacity-100";
                     iconStyle = "bg-green-600 text-white";
                  } else if (isUserAnswer && !item.isCorrect) {
                     baseStyle = "bg-red-50 border-red-300 text-red-900 opacity-100";
                     iconStyle = "bg-red-500 text-white";
                  }

                  return (
                    <div key={i} className={`p-5 rounded-[32px] border-2 text-sm font-black flex items-center gap-5 transition-all ${baseStyle}`}>
                      <span className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs italic ${iconStyle}`}>{String.fromCharCode(65 + i)}</span>
                      {opt}
                    </div>
                  );
                })}
             </div>
             
             <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Flag size={14} className="text-blue-500"/> Logic Breakdown</p>
                <p className="text-sm text-slate-700 leading-relaxed font-bold italic tracking-tight">"{item.explanation}"</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSession;