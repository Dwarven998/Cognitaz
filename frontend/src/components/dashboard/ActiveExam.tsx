import React, { useState, useEffect, useRef } from 'react';
import { Zap, Timer, Shield, AlertTriangle, ArrowRight, Flag, Loader2 } from 'lucide-react';
import { ActiveSession } from '../../types/exam';

interface ActiveExamProps {
  session: ActiveSession;
  setSession: React.Dispatch<React.SetStateAction<ActiveSession | null>>;
  onSubmit: (session: ActiveSession, isAutoSubmit: boolean) => void;
  isSubmitting: boolean;
}

const ActiveExam: React.FC<ActiveExamProps> = ({ session, setSession, onSubmit, isSubmitting }) => {
  // Timer setup for Mock / Timed modes
  const [timeLeft, setTimeLeft] = useState(session.mode === 'MOCK' ? session.questions.length * 60 : 0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Anti-Cheat Logic for Mock Exams (AC-3 from SDD)
  useEffect(() => {
    if (session.mode !== 'MOCK') return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setSession(prev => {
          if (!prev) return prev;
          const newStrikes = prev.strikes + 1;
          if (newStrikes >= 2) {
            // Auto Submit & Discard on Strike 2
            const discardedSession = { ...prev, strikes: newStrikes, status: 'DISCARDED' as const };
            onSubmit(discardedSession, true); 
            return discardedSession;
          }
          return { ...prev, strikes: newStrikes };
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [session.mode, onSubmit, setSession]);

  // Timer Tick Logic
  useEffect(() => {
    if (session.mode === 'MOCK' && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (session.mode === 'MOCK' && timeLeft === 0 && session.questions.length > 0) {
      onSubmit(session, true);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [timeLeft, session, onSubmit]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const currentQ = session.questions[session.currentIdx];
  if (!currentQ) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center text-gray-600">
        Loading current question...
      </div>
    );
  }

  const options = [currentQ.optionA, currentQ.optionB, currentQ.optionC, currentQ.optionD];

  return (
    <div className="max-w-4xl mx-auto animate-in zoom-in-95 duration-500 py-10">
      <div className="flex justify-between items-center mb-10">
        {/* Header: Timer or Mode Tag */}
        {session.mode === 'MOCK' ? (
          <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-[32px] border border-gray-100 font-mono text-2xl font-black text-slate-800 shadow-xl">
            <Timer size={24} className={timeLeft < 60 ? "text-red-600 animate-pulse" : "text-blue-600"} /> 
            {formatTime(timeLeft)}
          </div>
        ) : (
          <div className="px-8 py-4 rounded-[32px] font-black text-sm uppercase tracking-widest text-blue-600 bg-blue-50">
            {session.mode.replace('_', ' ')} MODE
          </div>
        )}

        {/* Anti-cheat UI Tracker */}
        {session.mode === 'MOCK' && (
          <div className={`px-8 py-4 rounded-[32px] border font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-xl ${session.strikes > 0 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
            {session.strikes > 0 ? <AlertTriangle size={20}/> : <Shield size={20}/>}
            {session.strikes > 0 ? `Strike ${session.strikes}/2` : "Session Encrypted"}
          </div>
        )}
      </div>

      <div className="bg-white p-10 md:p-16 rounded-[64px] shadow-2xl border border-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 text-gray-100 opacity-50"><Zap size={180}/></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-12">
            <span className="bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest px-5 py-2 rounded-2xl">
              Question {session.currentIdx + 1} of {session.questions.length} • {currentQ.domain}
            </span>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-12 leading-tight tracking-tight">
            "{currentQ.stem}"
          </h2>
          
          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((opt, i) => {
              const isSelected = session.answers[session.currentIdx] === i;
              const isBlitz = session.mode === 'BLITZ';
              const hasAnswered = session.answers[session.currentIdx] !== undefined;
              const isCorrectOption = i === currentQ.correctOptionIndex;
              
              let btnClass = "border-gray-50 bg-white hover:bg-blue-50 hover:border-blue-200 text-gray-700";
              let letterClass = "bg-gray-50 text-gray-400 group-hover:bg-blue-600 group-hover:text-white";

              // Formatting Logic for modes
              if (isSelected && !isBlitz) {
                btnClass = "border-blue-600 bg-blue-600 text-white";
                letterClass = "bg-white/20 text-white";
              } else if (isBlitz && hasAnswered) {
                if (isCorrectOption) {
                  btnClass = "border-green-500 bg-green-50 text-green-900";
                  letterClass = "bg-green-500 text-white";
                } else if (isSelected && !isCorrectOption) {
                  btnClass = "border-red-400 bg-red-50 text-red-900";
                  letterClass = "bg-red-500 text-white";
                } else {
                  btnClass = "opacity-50 border-gray-100 bg-gray-50";
                }
              }

              return (
                <button 
                  key={i} 
                  disabled={isBlitz && hasAnswered}
                  onClick={() => setSession(prev => prev ? { ...prev, answers: { ...prev.answers, [prev.currentIdx]: i } } : prev)}
                  className={`w-full text-left p-6 border-2 rounded-[32px] transition-all font-bold flex gap-6 items-center group ${btnClass}`}
                >
                  <span className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black italic transition-colors ${letterClass}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-lg">{opt}</span>
                </button>
              )
            })}
          </div>

          {/* Instant feedback drawer (only for BLITZ) */}
          {session.mode === 'BLITZ' && session.answers[session.currentIdx] !== undefined && (
            <div className="mt-8 p-6 bg-slate-50 border border-slate-100 rounded-[32px] animate-in slide-in-from-bottom-4">
              <p className="text-sm font-bold text-slate-500 mb-2 flex items-center gap-2"><Flag size={14}/> Explanation</p>
              <p className="text-sm font-bold text-slate-700">"{currentQ.explanation}"</p>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-16 pt-10 border-t border-gray-50 flex justify-between items-center">
            <button 
              disabled={session.mode === 'MOCK'} // Disable returning in Mock Mode
              onClick={() => setSession(prev => prev ? { ...prev, currentIdx: Math.max(0, prev.currentIdx - 1) } : prev)}
              className="font-bold text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-0"
            >
              Previous
            </button>

            {session.currentIdx === session.questions.length - 1 ? (
              <button 
                onClick={() => onSubmit(session, false)}
                disabled={isSubmitting}
                className="bg-green-500 text-white px-12 py-5 rounded-[32px] font-black text-xs uppercase tracking-[0.2em] flex items-center gap-4 hover:bg-green-600 shadow-xl"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20}/> : 'Submit Exam'}
              </button>
            ) : (
              <button 
                onClick={() => setSession(prev => prev ? { ...prev, currentIdx: prev.currentIdx + 1 } : prev)}
                disabled={session.mode === 'MOCK' && session.answers[session.currentIdx] === undefined} 
                className="bg-slate-900 text-white px-12 py-5 rounded-[32px] font-black text-xs uppercase tracking-[0.2em] flex items-center gap-4 hover:bg-slate-800 shadow-xl"
              >
                Next Item <ArrowRight size={20}/>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveExam;